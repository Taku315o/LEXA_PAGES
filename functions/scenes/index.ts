import { cacheRequestKey, edgeCache, type PagesFunction } from "../_lib/cf.ts";
import { renderScenesIndexPage } from "../_lib/scene-page.ts";
import { SCENE_GUIDES } from "../_lib/scenes-data.ts";
import { resolveCatalogLocale, siteOrigin } from "../_lib/shared-decks.ts";

export const onRequestGet: PagesFunction = async (context) => {
  const url = new URL(context.request.url);
  const uiLocale = resolveCatalogLocale(context.request, null);

  const cache = edgeCache();
  const cacheKey = cacheRequestKey(url, `scenes-v1-${uiLocale}`);
  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  const html = renderScenesIndexPage(SCENE_GUIDES, {
    uiLocale,
    siteUrl: siteOrigin(context.env),
  });

  const response = new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "index, follow",
      "Vary": "Accept-Language, Cookie",
      "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=3600",
    },
  });

  if (cache) {
    context.waitUntil(cache.put(cacheKey, response.clone()));
  }

  return response;
};
