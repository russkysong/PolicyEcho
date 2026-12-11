#!/usr/bin/env python3
"""
Cluster PolicyEcho patterns into themes from their embedding vectors.

Primary path uses BERTopic (UMAP + HDBSCAN + c-TF-IDF) on the pre-computed e5
vectors, which yields data-driven topic counts and rich top-term labels. If
BERTopic is unavailable it falls back to KMeans (silhouette-picked k); if even
scikit-learn is missing it writes a placeholder so the static build proceeds.

Outliers are reassigned to their nearest topic so every pattern lands in a theme.

These are COMPUTED groupings — an analysis aid, not sourced forensic claims.

Output: data/themes.json
"""

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
DATA = ROOT / "data"
VECTORS_PATH = DATA / "pattern-vectors.json"
PATTERNS_PATH = DATA / "patterns-export.json"
OUTPUT_PATH = DATA / "themes.json"


def write_placeholder(note: str):
    DATA.mkdir(exist_ok=True)
    OUTPUT_PATH.write_text(
        json.dumps({"method": "none", "k": 0, "clusters": [], "outliers": [], "note": note}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(f"Wrote placeholder {OUTPUT_PATH}: {note}")


def doc_for(pats, pid: str) -> str:
    p = pats.get(pid, {})
    kws = " ".join(p.get("relatedKeywords", []) or [])
    return f"{p.get('topic', '')} {p.get('globalText', '')} {kws}"


def run_bertopic(ids, X, pats):
    import numpy as np
    from bertopic import BERTopic
    from umap import UMAP
    from hdbscan import HDBSCAN
    from sklearn.feature_extraction.text import CountVectorizer

    docs = [doc_for(pats, pid) for pid in ids]
    n = len(docs)

    umap_model = UMAP(
        n_neighbors=min(15, max(5, n // 12)),
        n_components=5,
        min_dist=0.0,
        metric="cosine",
        random_state=42,  # deterministic builds
    )
    hdbscan_model = HDBSCAN(
        min_cluster_size=3,
        metric="euclidean",
        cluster_selection_method="eom",
        prediction_data=True,
    )
    vectorizer = CountVectorizer(stop_words="english", token_pattern=r"(?u)\b\w\w+\b")

    topic_model = BERTopic(
        umap_model=umap_model,
        hdbscan_model=hdbscan_model,
        vectorizer_model=vectorizer,
        calculate_probabilities=False,
        verbose=False,
    )
    topics, _ = topic_model.fit_transform(docs, embeddings=X)

    # Reassign outliers (-1) to the nearest topic by embedding so every pattern
    # lands somewhere, then refresh c-TF-IDF labels for the new assignment.
    if -1 in set(topics):
        topics = topic_model.reduce_outliers(docs, list(topics), strategy="embeddings", embeddings=X)
        topic_model.update_topics(docs, topics=topics, vectorizer_model=vectorizer)

    topics = list(topics)
    clusters = []
    for t in sorted({tp for tp in topics if tp != -1}):
        member_idx = [i for i, tp in enumerate(topics) if tp == t]
        member_ids = [ids[i] for i in member_idx]
        words = [w for w, _ in (topic_model.get_topic(t) or [])][:8]
        centroid = X[member_idx].mean(axis=0)
        nearest = member_idx[int(np.argmin(((X[member_idx] - centroid) ** 2).sum(axis=1)))]
        rep_id = ids[nearest]
        label = pats.get(rep_id, {}).get("topic") or (words[0] if words else f"Theme {t}")
        clusters.append({
            "id": int(t),
            "label": label,
            "representativeId": rep_id,
            "size": len(member_ids),
            "topTerms": words,
            "patternIds": member_ids,
        })

    outliers = [ids[i] for i, tp in enumerate(topics) if tp == -1]
    clusters.sort(key=lambda c: c["size"], reverse=True)
    for new_id, c in enumerate(clusters):
        c["id"] = new_id
    print(f"BERTopic: {len(clusters)} topics, {len(outliers)} outliers from {n} docs.")
    return clusters, outliers, "bertopic"


def run_kmeans(ids, X, pats):
    import numpy as np
    from sklearn.cluster import KMeans
    from sklearn.metrics import silhouette_score
    from sklearn.feature_extraction.text import TfidfVectorizer

    k_max = min(15, max(6, len(ids) // 8))
    best = {"k": None, "score": -1.0, "labels": None, "centers": None}
    for k in range(6, k_max + 1):
        km = KMeans(n_clusters=k, random_state=42, n_init=10).fit(X)
        score = float(silhouette_score(X, km.labels_))
        if score > best["score"]:
            best = {"k": k, "score": score, "labels": km.labels_, "centers": km.cluster_centers_}

    k, labels, centers = best["k"], best["labels"], best["centers"]
    cluster_docs = [" ".join(doc_for(pats, ids[i]) for i in range(len(ids)) if labels[i] == c) for c in range(k)]
    vectorizer = TfidfVectorizer(stop_words="english", max_features=2000, token_pattern=r"(?u)\b\w\w+\b")
    tfidf = vectorizer.fit_transform(cluster_docs)
    terms = vectorizer.get_feature_names_out()

    clusters = []
    for c in range(k):
        member_idx = [i for i in range(len(ids)) if labels[i] == c]
        members = [ids[i] for i in member_idx]
        row = tfidf[c].toarray()[0]
        top_terms = [terms[i] for i in row.argsort()[::-1][:8] if row[i] > 0]
        nearest = min(member_idx, key=lambda i: float(((X[i] - centers[c]) ** 2).sum()))
        rep_id = ids[nearest]
        label = pats.get(rep_id, {}).get("topic") or (top_terms[0] if top_terms else f"Theme {c + 1}")
        clusters.append({
            "id": c, "label": label, "representativeId": rep_id,
            "size": len(members), "topTerms": top_terms, "patternIds": members,
        })
    clusters.sort(key=lambda c: c["size"], reverse=True)
    for new_id, c in enumerate(clusters):
        c["id"] = new_id
    print(f"KMeans: k={k} silhouette={best['score']:.3f}, {len(ids)} docs.")
    return clusters, [], "kmeans+silhouette"


def main():
    if not VECTORS_PATH.exists():
        write_placeholder("pattern-vectors.json missing; run embeddings first.")
        return
    try:
        import numpy as np
    except ImportError as e:
        write_placeholder(f"numpy not installed ({e}).")
        return

    vdata = json.loads(VECTORS_PATH.read_text(encoding="utf-8"))
    vecs = vdata.get("patterns", [])
    if len(vecs) < 6:
        write_placeholder(f"too few vectors ({len(vecs)}) to cluster.")
        return

    ids = [p["id"] for p in vecs]
    X = np.array([p["vector"] for p in vecs], dtype=np.float32)
    pats = {p["id"]: p for p in json.loads(PATTERNS_PATH.read_text(encoding="utf-8"))}

    try:
        import bertopic  # noqa: F401
        clusters, outliers, method = run_bertopic(ids, X, pats)
    except Exception as e:
        print(f"BERTopic unavailable/failed ({e}); falling back to KMeans.", file=sys.stderr)
        try:
            clusters, outliers, method = run_kmeans(ids, X, pats)
        except Exception as e2:
            write_placeholder(f"scikit-learn clustering failed ({e2}).")
            return

    OUTPUT_PATH.write_text(
        json.dumps({
            "method": method,
            "model": vdata.get("model"),
            "k": len(clusters),
            "clusters": clusters,
            "outliers": outliers,
        }, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(f"\nWrote {OUTPUT_PATH}: method={method}, {len(clusters)} themes, {len(outliers)} outliers.")


if __name__ == "__main__":
    main()
