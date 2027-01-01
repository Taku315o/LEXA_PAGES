import { dictionaryPaths } from "./_lib/language-dictionary.ts";
import { sections } from "./_lib/phrase-browse.ts";
import { LAB_ARTICLES_EN_JA } from "./_lib/articles-data.ts";
import { catalogUnavailable } from "./_lib/catalog-policy.ts";
import { cacheRequestKey, edgeCache, type PagesFunction } from "./_lib/cf.ts";
import { WEB_CORPUS_EN_JA } from "./_lib/corpus-generated.ts";
import { canonicalDeckPath } from "./_lib/featured-decks.ts";
import { escapeHtml } from "./_lib/html.ts";
import { lessons } from "./_lib/lessons.ts";
import {
  type DeckSummary,
  fetchAllPublicDecks,
  isIndexableDeck,
  POPULAR_LANGUAGE_PAIRS,
  SITE_URL,
  siteOrigin,
} from "./_lib/shared-decks.ts";

const GUIDE_SLUGS = lessons.filter((l) => l.kind === "guide").map((l) => l.slug);

export function buildSitemapXml(decks: DeckSummary[], baseUrl = SITE_URL): string {
  const origin = baseUrl.replace(/\/+$/, "");
  const seen = new Set<string>();
  const entries: { loc: string; lastmod?: string; changefreq: string; priority: string }[] = [];

  const push = (loc: string, changefreq: string, priority: string, lastmod?: string) => {
    if (seen.has(loc)) return;
    seen.add(loc);
    entries.push({ loc, changefreq, priority, lastmod });
  };

  push(`${origin}/`, "monthly", "1.0");
  push(`${origin}/decks`, "daily", "0.9");
  push(`${origin}/phrases`, "weekly", "0.8");
  push(`${origin}/phrases/en-ja`, "weekly", "0.9");
  for (const path of dictionaryPaths()) push(origin + path, "weekly", "0.8");
  for (const key of sections.keys()) push(`${origin}/phrases/en-ja/${key}`, "weekly", "0.8");
  push(`${origin}/phrases/en-ja/articles`, "weekly", "0.9");
  push(`${origin}/phrases/en-ja/quiz`, "monthly", "0.8");
  push(`${origin}/scenes/en-ja`, "weekly", "0.8");

  for (const locale of ["ja", "en"]) {
    push(`${origin}/${locale}/`, "monthly", "0.9");
    push(`${origin}/${locale}/try/`, "monthly", "0.8");
    push(`${origin}/${locale}/guides/`, "monthly", "0.8");
    for (const slug of GUIDE_SLUGS) {
      push(`${origin}/${locale}/guides/${slug}/`, "monthly", "0.7");
    }
    for (const route of ["terms", "privacy", "support"]) {
      push(`${origin}/${locale}/${route}/`, "yearly", "0.5");
    }
  }

  for (const t of WEB_CORPUS_EN_JA.topics) {
    push(`${origin}/phrases/en-ja/topic/${t.slug}`, "weekly", "0.8");
  }
  for (const c of WEB_CORPUS_EN_JA.compares) {
    push(`${origin}/phrases/en-ja/compare/${c.slug}`, "monthly", "0.8");
  }
  for (const p of WEB_CORPUS_EN_JA.phrases) {
    push(
      `${origin}/phrases/en-ja/${p.slug}`,
      "monthly",
      p.clips.length >= 2 ? "0.8" : "0.7",
      WEB_CORPUS_EN_JA.generatedAt,
    );
  }
  for (const s of WEB_CORPUS_EN_JA.scenes) {
    push(`${origin}/scenes/en-ja/${s.slug}`, "monthly", "0.7", WEB_CORPUS_EN_JA.generatedAt);
  }
  for (const a of LAB_ARTICLES_EN_JA) {
    push(`${origin}/phrases/en-ja/articles/${a.slug}`, "monthly", "0.8", a.updatedAt);
  }

  for (const pair of POPULAR_LANGUAGE_PAIRS) {
    if (
      !decks.some(
        (deck) =>
          deck.languages.learning === pair.learning &&
          deck.languages.native === pair.native &&
          isIndexableDeck(deck.card_count),
      )
    ) {
      continue;
    }
    push(`${origin}/decks/${pair.learning}-${pair.native}`, "daily", "0.8");
  }

  for (const deck of decks) {
    if (!isIndexableDeck(deck.card_count)) continue;
    push(
      `${origin}${canonicalDeckPath(deck.deck_id)}`,
      "weekly",
      "0.8",
      deck.updated_at ? new Date(deck.updated_at).toISOString().slice(0, 10) : undefined,
    );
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
  const cacheKey = cacheRequestKey(url, `v6-${context.env.CF_PAGES_COMMIT_SHA || "release"}`);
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
