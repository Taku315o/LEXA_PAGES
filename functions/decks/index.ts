import { renderCatalogPage } from "../_lib/catalog-page.ts";
import { cacheRequestKey, edgeCache, type PagesFunction } from "../_lib/cf.ts";
import { fetchPublicDecks, isSupportedLanguage, siteOrigin } from "../_lib/shared-decks.ts";

function pickCatalogLocale(request: Request, native: string | null): "ja" | "en" {
  if (native === "ja") return "ja";
  if (native === "en") return "en";
  const accept = (request.headers.get("accept-language") || "ja").toLowerCase();
  return accept.includes("en") && !accept.startsWith("ja") ? "en" : "ja";
}

export const onRequestGet: PagesFunction = async (context) => {
  const url = new URL(context.request.url);
  const query = url.searchParams.get("q")?.trim() || null;
  const cursor = url.searchParams.get("cursor")?.trim() || null;
  const rawLearning = url.searchParams.get("learning")?.trim().toLowerCase() || null;
  const rawNative = url.searchParams.get("native")?.trim().toLowerCase() || null;
  const learning = rawLearning && isSupportedLanguage(rawLearning) ? rawLearning : null;
  const native = rawNative && isSupportedLanguage(rawNative) ? rawNative : null;

  if (!query && !cursor && learning && native && learning !== native) {
    return Response.redirect(`${url.origin}/decks/${learning}-${native}`, 301);
  }

  const uiLocale = pickCatalogLocale(context.request, native);
  const cache = !query && !cursor ? edgeCache() : null;
  const cacheKey = cacheRequestKey(url, `v1-${uiLocale}`);
  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  const { decks, next_cursor } = await fetchPublicDecks(
    { learning, native, query, cursor, pageSize: 24 },
    context.env,
  );

  const html = renderCatalogPage({
    decks,
    nextCursor: next_cursor,
    learning,
    native,
    query,
    uiLocale,
    siteUrl: siteOrigin(context.env),
  });

  const robotsHeader = query ? "noindex, follow" : "index, follow";
  const response = new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": robotsHeader,
      "Vary": "Accept-Language",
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
