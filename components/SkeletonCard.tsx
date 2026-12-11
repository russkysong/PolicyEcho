/**
 * Design-critique P1 loading skeletons — pulse (not shimmer) bones for Tracker/Gallery.
 * Prefer CSS classes from globals.css (.skel, .skel--pulse, .skel-evidence-card, …).
 */

type BoneProps = {
  /** When false, omit .skel--pulse (for below-fold / excess bones). Default true. */
  animate?: boolean;
  className?: string;
};

function cx(...parts: Array<string | false | undefined | null>) {
  return parts.filter(Boolean).join(' ');
}

function Bone({
  animate = true,
  className,
}: BoneProps) {
  return (
    <span
      aria-hidden="true"
      className={cx('skel', animate && 'skel--pulse', className)}
    />
  );
}

/** Evidence / PatternCard-shaped bone (Tracker database grid). */
export function EvidenceCardSkeleton({ animate = true }: { animate?: boolean }) {
  return (
    <div className="skel-evidence-card" aria-hidden="true">
      <div className="flex items-start justify-between gap-3">
        <Bone animate={animate} className="skel-line skel-line--lg skel-w80" />
        <Bone animate={animate} className="skel-chip shrink-0" />
      </div>
      <div className="flex items-center gap-2">
        <Bone animate={animate} className="skel-chip" />
        <Bone animate={animate} className="skel-chip" />
      </div>
      <Bone animate={animate} className="skel-block skel-w100" />
      <Bone animate={animate} className="skel-line skel-line--sm skel-w60" />
    </div>
  );
}

/** PatternChip-shaped bone (Gallery grids) — min-h 88px. */
export function GalleryChipSkeleton({ animate = true }: { animate?: boolean }) {
  return (
    <div className="skel-chip-card" aria-hidden="true">
      <div className="flex items-start justify-between gap-2">
        <Bone animate={animate} className="skel-chip" />
        <Bone animate={animate} className="skel-line skel-line--sm skel-w40" />
      </div>
      <Bone animate={animate} className="skel-line skel-line--lg skel-w90" />
      <Bone animate={animate} className="skel-line skel-line--sm skel-w60" />
    </div>
  );
}

/** List-row bone for digest-style surfaces. */
export function DigestRowSkeleton({ animate = true }: { animate?: boolean }) {
  return (
    <div className="skel-digest-row" aria-hidden="true">
      <Bone animate={animate} className="skel h-8 w-8 rounded-lg shrink-0" />
      <div className="flex-1 min-w-0 space-y-2">
        <Bone animate={animate} className="skel-line skel-w60" />
        <Bone animate={animate} className="skel-line skel-line--sm skel-w40" />
      </div>
      <Bone animate={animate} className="skel-chip shrink-0" />
    </div>
  );
}

/** Featured / gradient-border card bone (Tracker overview). */
export function FeaturedCardSkeleton({ animate = true }: { animate?: boolean }) {
  return (
    <div
      className="gradient-border p-5 space-y-3 min-h-[11rem]"
      aria-hidden="true"
    >
      <Bone animate={animate} className="skel-line skel-line--lg skel-w60" />
      <Bone animate={animate} className="skel-block skel-w100" />
      <Bone animate={animate} className="skel-block skel-w100" />
    </div>
  );
}

/** Stat-card bone matching .stat-card geometry. */
export function StatCardSkeleton({ animate = true }: { animate?: boolean }) {
  return (
    <div className="skel-stat-card" aria-hidden="true">
      <Bone animate={animate} className="skel-line skel-line--sm skel-w40" />
      <Bone animate={animate} className="skel-line skel-line--lg skel-w60" />
      <Bone animate={animate} className="skel-line skel-line--sm skel-w80" />
    </div>
  );
}

type ListProps = {
  count?: number;
  /** First N bones get pulse; remainder static. Cap animated to ~8–12. */
  animateCount?: number;
  className?: string;
};

/** Stack of evidence-card bones for Tracker database loading. */
export function EvidenceCardSkeletonGrid({
  count = 6,
  animateCount = 8,
  className,
}: ListProps) {
  return (
    <div
      className={cx('grid grid-cols-1 lg:grid-cols-2 gap-3', className)}
      aria-busy="true"
      aria-label="Loading"
    >
      {Array.from({ length: count }).map((_, i) => (
        <EvidenceCardSkeleton key={i} animate={i < animateCount} />
      ))}
    </div>
  );
}

/** Gallery chip grid bones. */
export function GalleryChipSkeletonGrid({
  count = 12,
  animateCount = 10,
  className,
}: ListProps) {
  return (
    <div
      className={cx('grid sm:grid-cols-2 lg:grid-cols-3 gap-2', className)}
      aria-busy="true"
      aria-label="Loading"
    >
      {Array.from({ length: count }).map((_, i) => (
        <GalleryChipSkeleton key={i} animate={i < animateCount} />
      ))}
    </div>
  );
}

/** Digest list of row bones. */
export function DigestListSkeleton({
  count = 6,
  animateCount = 8,
  className,
}: ListProps) {
  return (
    <div className={cx('surface overflow-hidden', className)} aria-busy="true" aria-label="Loading">
      {Array.from({ length: count }).map((_, i) => (
        <DigestRowSkeleton key={i} animate={i < animateCount} />
      ))}
    </div>
  );
}

type ShellProps = {
  /** Number of evidence cards in the main stack. */
  count?: number;
  animateCount?: number;
  label?: string;
  className?: string;
};

/**
 * App-shell loading surface for Tracker tab Suspense fallbacks:
 * keep page chrome; main surface = stack of evidence-card bones.
 */
export function AppShellSkeleton({
  count = 6,
  animateCount = 8,
  label,
  className,
}: ShellProps) {
  return (
    <div
      className={cx('skel-shell space-y-3', className)}
      aria-busy="true"
      aria-label={label || 'Loading'}
    >
      <EvidenceCardSkeletonGrid count={count} animateCount={animateCount} />
      {label ? (
        <span className="sr-only">{label}</span>
      ) : null}
    </div>
  );
}

/** @deprecated Prefer EvidenceCardSkeleton — kept for any lingering imports. */
export function SkeletonCard() {
  return <EvidenceCardSkeleton animate />;
}

/** @deprecated Prefer DigestRowSkeleton. */
export function SkeletonRow() {
  return <DigestRowSkeleton animate />;
}
