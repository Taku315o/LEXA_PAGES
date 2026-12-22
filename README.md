# LEXA Pages

Static landing pages, interactive Web trial, bilingual guides, and Cloudflare Pages Functions powering LEXA's video phrase dictionary, full scene transcripts, and public deck catalog.

## Development

```bash
pnpm install
pnpm dev
```

## Cloudflare Pages

- Build command: `pnpm build`
- Output directory: `out`

Optional environment variables:

- `NEXT_PUBLIC_SITE_URL` (default: `https://lexa-learn.com`)
- `NEXT_PUBLIC_APP_STORE_URL` (default: `https://apps.apple.com/app/id6772115459`)
- `NEXT_PUBLIC_ASC_PROVIDER_TOKEN` (defaults to `128819273`; used by both static Next.js exports and Cloudflare Pages Functions runtime `context.env`)
- `NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN`

## Information Architecture

- `/` — Static `x-default` language gateway (no automatic redirect) linking `/ja/`, `/en/`, `/phrases/en-ja`, `/en/try/`, and `/decks`.
- `/{locale}/` (`ja`, `en`) — Official LEXA product landing page (Apple-minimal matte design).
- `/{locale}/try/` — 30-second interactive browser trial (3 phrase-looping clips, tappable contextual subtitles, and a pre-scroll unlock quiz simulation).
- `/{locale}/guides/` & `/{locale}/guides/{slug}/` — iPhone setup tutorials and video/FSRS study method guides (bilingual `ja`/`en`).
- `/phrases` & `/phrases/en-ja` — Multi-scene video phrase dictionary hub with search, genre/level filters, and a saved review tray.
- `/phrases/en-ja/{slug}` — Individual expression page featuring multi-scene YouTube IFrame API A-B looping (`0.75x`/`1.0x`, subtitle mode toggle, word-tap contextual meaning sheet), comprehension check, JSON-LD (`DefinedTerm`, `LearningResource`, `VideoObject`), and App Store campaign handoff.
- `/phrases/en-ja/compare/{slug}` — Confusable expression comparisons with playable examples.
- `/phrases/en-ja/topic/{slug}` — Situational and genre-based phrase hubs.
- `/phrases/en-ja/quiz` — 15-question diagnostic quiz linking missed phrases back to video explanations.
- `/scenes/en-ja` & `/scenes/en-ja/{clip-slug}` — Curated full video scenes with clickable line-by-line looping transcripts.
- `/decks`, `/decks/{pair}`, `/decks/{pair}/{slug}` — Everyone's Decks catalog and SEO slugs for official featured decks (preserving `/d/<uuid>` for Universal Links and in-app paste).
- `/s/*` & `/invite` — Non-indexed, `no-referrer` app handoff flows.

## Legacy `/learn` 301 Redirect Map

All legacy `/learn*` routes permanently redirect (`301`):

- `/learn` -> `/phrases/en-ja`
- `/learn/test` -> `/phrases/en-ja/quiz`
- `/learn/<guide-slug>` -> `/ja/guides/<guide-slug>/`
- `/learn/<compare-slug>` -> `/phrases/en-ja/compare/<compare-slug>`
- `/learn/<topic-slug>` -> `/phrases/en-ja/topic/<topic-slug>`
- `/learn/<phrase-or-video-slug>` -> `/phrases/en-ja/<phrase-or-video-slug>`

## Refreshing the Video Phrase Corpus

Run with Node 22.18+ when the sibling `LEXA` checkout has updated production video approvals:

```bash
node --experimental-strip-types scripts/build-web-corpus.mjs
```

Pass `--lexa-video-dir <path>` to override the default sibling path (`../LEXA/content/video`). The generator strictly excludes stopped clips (`publication/stops.json`) and `madeForKids` clips, enforces a multi-clip quality gate for new expressions, preserves every legacy editorial lesson slug, and writes `functions/_lib/corpus-generated.ts`.

## App Store Attribution & Privacy-Safe Events

All App Store CTAs attach Apple campaign parameters (`ct=<campaign>&mt=8`, plus `pt` when `NEXT_PUBLIC_ASC_PROVIDER_TOKEN` is configured). Outbound clicks log coarse source labels under `/events/store/{source}`, and learning interactions log allowlisted events and slugs under `/events/learn/{event}/{slug}`. Client calls respect DNT and GPC and send no cookies, referrers, or user identifiers.

## Verification

```bash
NEXT_PUBLIC_SITE_URL=https://lexa-learn.com pnpm build
pnpm exec tsc --noEmit
pnpm exec tsc -p functions
node --experimental-strip-types --test functions/_lib/*.test.ts scripts/*.test.mjs
```
