import { catalogRobots, catalogUnavailable } from "../_lib/catalog-policy.ts";
import { renderCatalogPage } from "../_lib/catalog-page.ts";
import { cacheRequestKey, edgeCache, type PagesFunction } from "../_lib/cf.ts";
import { renderDeckNotFound } from "../_lib/deck-page.ts";
import {
  ascProviderToken,
  fetchPublicDecks,
  parseCookieLocale,
  parseLanguagePair,
  siteOrigin,
} from "../_lib/shared-decks.ts";

export const onRequestGet: PagesFunction<{ pair: string }> = async (context) => {
  const url = new URL(context.request.url);
  const pair = parseLanguagePair(context.params.pair || "");

  if (!pair) {
    const fallbackLocale = parseCookieLocale(context.request.headers.get("cookie")) ?? "ja";
    const html = renderDeckNotFound(fallbackLocale, siteOrigin(context.env));
    return new Response(html, {
      status: 404,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  const canonicalPath = `/decks/${pair.learning}-${pair.native}`;
  if (url.pathname !== canonicalPath) {
    const target = new URL(url.toString());
    target.pathname = canonicalPath;
    return Response.redirect(target.toString(), 301);
  }

  const query = url.searchParams.get("q")?.trim() || null;
  const cursor = url.searchParams.get("cursor")?.trim() || null;
  const uiLocale: "ja" | "en" =
    parseCookieLocale(context.request.headers.get("cookie")) ?? (pair.native === "ja" ? "ja" : "en");

  const cache = !query && !cursor ? edgeCache() : null;
  const cacheKey = cacheRequestKey(url, `v3-${uiLocale}`);
  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  const { decks, next_cursor, unavailable } = await fetchPublicDecks(
    {
      learning: pair.learning,
      native: pair.native,
      query,
      cursor,
      pageSize: 24,
    },
    context.env,
  );

  if (unavailable) return catalogUnavailable();
  const html = renderCatalogPage({
    decks,
    nextCursor: next_cursor,
    learning: pair.learning,
    native: pair.native,
    query,
    uiLocale,
    siteUrl: siteOrigin(context.env),
    providerToken: ascProviderToken(context.env),
  });

  const response = new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": catalogRobots(decks, query),
      "Vary": "Cookie",
      "Cache-Control": query
        ? "public, max-age=30"
        : "public, max-age=60, s-maxage=300, stale-while-revalidate=3600",
    },
  });

  if (cache) {
    context.waitUntil(cache.put(cacheKey, response.clone()));
  }

  return response;
};
