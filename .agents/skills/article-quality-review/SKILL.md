---
name: article-quality-review
description: Run all 10 mandatory pre-publication quality gates and technical SEO audits on LEXA English Lab articles before opening a PR.
---

# Article Quality Review

Run this skill before committing any new or updated article in `functions/_lib/articles-data.ts`.

## 10 Mandatory Publication Gates
1. Unique `slug` and unique `primaryIntentQuery` (no cannibalization).
2. Direct `leadAnswer` (40–260 chars) answering the search intent up front.
3. Contains at least one analytical/structural block (`grammar_contrast`, `comparison_matrix`, `pattern_showcase`, `data_breakdown`, or `interactive_quiz`).
4. Clean natural Japanese & English prose (no `TODO`/`TBD`/placeholder markers, balanced quotes).
5. Valid 6-axis `UsageProfile` on every featured expression/item.
6. Explicit `sources` (>= 1); `corpus_research` articles include a disk-verified `corpus_methodology` block.
7. Every embedded clip has an 11-char YouTube `videoId`, non-stopped `clipId`, and `lineEnd > lineStart`.
8. Strict `senseId` match between explanation and attached clip(s).
9. Valid bidirectional links (`relatedPhraseSlugs` >= 2 in `WEB_CORPUS_EN_JA`, valid `deckId`, valid topics/articles).
10. Strict separation of `"verified_video"` vs. `"crafted_dialogue"` (never claim video evidence on an unclipped example).

## Required Verification Commands
```bash
rtk proxy node scripts/verify-articles-quality.mjs
rtk proxy node scripts/audit-seo-health.mjs
rtk proxy node --experimental-strip-types --test functions/_lib/*.test.ts scripts/*.test.mjs
rtk proxy pnpm exec tsc --noEmit && rtk proxy pnpm exec tsc -p functions
NEXT_PUBLIC_SITE_URL=https://lexa-learn.com rtk proxy pnpm build
```
Fix every reported error before opening or merging a PR.
