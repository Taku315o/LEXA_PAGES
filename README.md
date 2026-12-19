# LEXA Pages

Static landing pages and Cloudflare Pages Functions for LEXA's public deck catalog.

## Development

```bash
pnpm install
pnpm dev
```

## Cloudflare Pages

- Build command: `pnpm build`
- Output directory: `out`

Optional environment variables:

- `NEXT_PUBLIC_APP_STORE_URL`
- `NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN`

## Search indexing

The home pages at `/`, `/ja/`, and `/en/` each have a self-referencing canonical URL.
The root is the `x-default` page and links to both language versions without an automatic redirect.
Cloudflare Pages Functions serve `/sitemap.xml` and use the descriptive URL for featured decks.
The app's `/d/<uuid>` share links remain available and declare the featured URL as canonical where applicable.

Keep `NEXT_PUBLIC_SITE_URL` (the static build) and `SITE_URL` (the Pages Functions binding)
on the same origin if overriding the default of `https://lexa-learn.com`.

Run the SEO checks against the default production origin with Node.js 22.18 or newer:

```bash
NEXT_PUBLIC_SITE_URL=https://lexa-learn.com pnpm build
node --test functions/_lib/*.test.ts
```

Catalogs without a deck of at least 10 cards remain accessible with
`noindex, follow`. Empty language pairs are omitted from the sitemap.
If listing fails, catalogs and the sitemap return an uncached 503.
The first 50 matching deck summaries supply related links.

## App Store click measurement

Filter Pages Functions logs for `app_store_click` and group by source
(`ja`, `en`, `catalog`, `deck`, `learn`). Check log retention and sampling before
using totals. These events measure outbound click attempts, not unique
people or installs. The script omits cookies, referrer and query data.
The App Store destination works independently of event delivery.

## English lesson practice

The /learn hub stores up to six recent lesson slugs and user bookmarks in
local storage. Quiz answers stay in the page. CSV downloads contain the
current phrase or missed items, ready for manual import into an English
deck with Japanese answers. The deck CTA opens a related public deck.

Pages Functions log allowlisted events and public lesson slugs under
/events/learn. Use lesson_viewed and practice_answered to compare engagement
by lesson, and quiz_started and quiz_completed to compare attempt counts
for the same time window. Click and request events do not establish actual
playback, downloads, imports, app launches or installs. No user identifier
is added, and client event calls skip browsers signaling DNT or GPC.

## Refreshing English video lessons

Use Node 22.18+ from the site root. Run `node scripts/catalog.mjs` to
inspect a candidate list from official public decks. The list contains
references and vocabulary, excluding full captions and download URLs.
Keep working copies outside the web root. Review the clip, usage, example,
translation and question before adding a record to `scripts/reviewed.json`.
Pin the public deck ID, start and end seconds, and meaning in the source
tuple. Run `node scripts/compile.mjs` and review the generated diff.
Missing decks, changed references and incomplete downloads stop generation.
If a clip is withdrawn, remove its reviewed entry and regenerate.
Builds use the committed snapshot. They do not publish new candidates.
Run `pnpm build`, `pnpm exec tsc -p functions` and
`node --test scripts/catalog.test.mjs functions/_lib/*.test.ts` before release.
