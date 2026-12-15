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
