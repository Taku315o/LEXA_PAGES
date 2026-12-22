import { cacheRequestKey, edgeCache, type PagesFunction } from "../_lib/cf.ts";
import { WEB_CORPUS_EN_JA } from "../_lib/corpus-generated.ts";
import { renderPhraseNotFound } from "../_lib/phrase-page.ts";
import { renderSceneDetailPage, renderScenesHub } from "../_lib/scene-view.ts";
import { ascProviderToken, siteOrigin } from "../_lib/shared-decks.ts";

const SCENE_BY_SLUG = new Map(WEB_CORPUS_EN_JA.scenes.map((s) => [s.slug, s]));

const CACHE_HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "public, max-age=300, s-maxage=86400, stale-while-revalidate=604800",
};

export const onRequestGet: PagesFunction<{ path?: string | string[] }> = async (context) => {
  const url = new URL(context.request.url);
  const cleanPath = url.pathname.replace(/\/+$/, "") || "/scenes";
  const origin = siteOrigin(context.env);

  if (cleanPath === "/scenes") {
    return Response.redirect(`${origin}/scenes/en-ja`, 301);
  }
  if (url.pathname !== cleanPath) {
    url.pathname = cleanPath;
    return Response.redirect(url.toString(), 301);
  }

  const cache = edgeCache();
  const cacheKey = cacheRequestKey(url, "scenes-v1");
  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  const rawSegments = Array.isArray(context.params.path)
    ? context.params.path
    : typeof context.params.path === "string"
      ? [context.params.path]
      : [];
  const segments = rawSegments.filter(Boolean);

  const providerToken = ascProviderToken(context.env);
  let html: string | null = null;
  if (segments[0] === "en-ja") {
    if (segments.length === 1) {
      html = renderScenesHub(origin, providerToken);
    } else if (segments.length === 2) {
      const scene = SCENE_BY_SLUG.get(segments[1]);
      if (scene) html = renderSceneDetailPage(scene, origin, providerToken);
    }
  }

  if (!html) {
    return new Response(renderPhraseNotFound(origin, providerToken), {
      status: 404,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  const response = new Response(html, { status: 200, headers: CACHE_HEADERS });
  if (cache) context.waitUntil(cache.put(cacheKey, response.clone()));
  return response;
};
