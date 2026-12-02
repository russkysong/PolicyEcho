# Setup Questionnaire

## Project Identity
- Name: PolicyEcho
- Subject: Global governance → Korean law echo tracker
- Audience: Researchers, journalists, policymakers, curious citizens
- Tone: Forensic, evidence-first, alarming but factual

## Design Dials
- Variance: 6 (controlled asymmetry, not artsy chaos)
- Motion: 5 (scroll-reveal + hover states, no physics)
- Density: 4 (data-rich but breathable)

## Tech Stack
- Framework: Next.js 15 (App Router, static export)
- Styling: Tailwind CSS v4 + custom CSS variables
- Fonts: Inter (body), JetBrains Mono (data)
- Animation: CSS transitions + IntersectionObserver (no libraries)
- Icons: Lucide React (legacy)
- Deploy: Cloudflare Pages via wrangler

## Quality Gates
- Build: zero errors, zero warnings
- Accessibility: WCAG AA contrast, keyboard nav, skip link, aria-live
- Performance: LCP < 2.5s, CLS < 0.1
- SEO: sitemap.xml, robots.txt, OG image, structured meta

## Content Pipeline
- Stage 01: Discovery (manual curation + RSS monitoring)
- Stage 02: Analysis (4 methodologies, pre-computed)
- Stage 03: Publication (static build + deploy)
