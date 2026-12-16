import { catalogUnavailable } from "./_lib/catalog-policy.ts";
import { cacheRequestKey, edgeCache, type PagesFunction } from "./_lib/cf.ts";
import { lessons } from "./_lib/lessons.ts";
import { canonicalDeckPath } from "./_lib/featured-decks.ts";
import { escapeHtml } from "./_lib/html.ts";
import { SCENE_GUIDES } from "./_lib/scenes-data.ts";
import {
  type DeckSummary,
  fetchAllPublicDecks,
  isIndexableDeck,
  POPULAR_LANGUAGE_PAIRS,
  SITE_URL,
  siteOrigin,
} from "./_lib/shared-decks.ts";

export function buildSitemapXml(decks: DeckSummary[], baseUrl = SITE_URL): string {
  const origin = baseUrl.replace(/\/+$/, "");
  const entries: { loc: string; lastmod?: string; changefreq: string; priority: string }[] = [
    { loc: `${origin}/`, changefreq: "monthly", priority: "1.0" },
    { loc: `${origin}/decks`, changefreq: "daily", priority: "0.9" },
    { loc: `${origin}/scenes`, changefreq: "weekly", priority: "0.9" },
  ];

  for (const path of ["/learn", "/learn/test", ...lessons.map(l => "/learn/" + l.slug)]) {
    entries.push({ loc: origin + path, changefreq: "monthly", priority: "0.7" });
  }

  for (const locale of ["ja", "en"]) {
    entries.push({ loc: `${origin}/${locale}/`, changefreq: "monthly", priority: "0.9" });
    for (const route of ["terms", "privacy", "support"]) {
      entries.push({ loc: `${origin}/${locale}/${route}/`, changefreq: "yearly", priority: "0.5" });
    }
  }

  for (const pair of POPULAR_LANGUAGE_PAIRS) {
    if (!decks.some(deck => deck.languages.learning === pair.learning &&
      deck.languages.native === pair.native && isIndexableDeck(deck.card_count))) continue;
    entries.push({
      loc: `${origin}/decks/${pair.learning}-${pair.native}`,
      changefreq: "daily",
      priority: "0.8",
    });
  }

  for (const scene of SCENE_GUIDES) {
    entries.push({
      loc: `${origin}/scenes/${scene.slug}`,
      lastmod: scene.publishedDate,
      changefreq: "monthly",
      priority: "0.8",
    });
  }

  for (const deck of decks) {
    if (!isIndexableDeck(deck.card_count)) continue;
    entries.push({
      loc: `${origin}${canonicalDeckPath(deck.deck_id)}`,
      lastmod: deck.updated_at ? new Date(deck.updated_at).toISOString().slice(0, 10) : undefined,
      changefreq: "weekly",
      priority: "0.8",
    });
  }

  const body = entries
    .map((entry) => {
      const lastmod = entry.lastmod ? `<lastmod>${escapeHtml(entry.lastmod)}</lastmod>` : "";
      return `  <url><loc>${escapeHtml(entry.loc)}</loc>${lastmod}<changefreq>${entry.changefreq}</changefreq><priority>${entry.priority}</priority></url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

export const onRequestGet: PagesFunction = async (context) => {
  const url = new URL(context.request.url);
  const cache = edgeCache();
  const cacheKey = cacheRequestKey(url, "v2");
  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  const decks = await fetchAllPublicDecks(context.env).catch(() => null);
  if (!decks) return catalogUnavailable();
  const xml = buildSitemapXml(decks, siteOrigin(context.env));

  const response = new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=7200",
    },
  });

  if (cache) {
    context.waitUntil(cache.put(cacheKey, response.clone()));
  }

  return response;
};
