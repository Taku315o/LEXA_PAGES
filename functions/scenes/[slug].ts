import { cacheRequestKey, edgeCache, type PagesFunction } from "../_lib/cf.ts";
import { renderDeckNotFound } from "../_lib/deck-page.ts";
import { renderScenePage } from "../_lib/scene-page.ts";
import { findSceneBySlug, SCENE_GUIDES } from "../_lib/scenes-data.ts";
import { parseCookieLocale, resolveCatalogLocale, siteOrigin } from "../_lib/shared-decks.ts";

export const onRequestGet: PagesFunction<{ slug: string }> = async (context) => {
  const url = new URL(context.request.url);
  const rawSlug = context.params.slug || "";
  const scene = findSceneBySlug(rawSlug);
  const cookieLocale = parseCookieLocale(context.request.headers.get("cookie"));

  if (!scene) {
    const html = renderDeckNotFound(resolveCatalogLocale(context.request, null), siteOrigin(context.env));
    return new Response(html, {
      status: 404,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "X-Robots-Tag": "noindex, nofollow",
        "Cache-Control": "public, max-age=30, s-maxage=60",
      },
    });
  }

  const canonicalPath = `/scenes/${scene.slug}`;
  if (url.pathname !== canonicalPath) {
    const target = new URL(url.toString());
    target.pathname = canonicalPath;
    return Response.redirect(target.toString(), 301);
  }

  const cache = edgeCache();
  const cacheKey = cacheRequestKey(url, `scene-v1-${cookieLocale ?? "auto"}`);
  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  const html = renderScenePage(scene, SCENE_GUIDES, {
    siteUrl: siteOrigin(context.env),
    uiLocale: cookieLocale ?? undefined,
  });

  const response = new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "index, follow",
      "Vary": "Cookie",
      "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=3600",
    },
  });

  if (cache) {
    context.waitUntil(cache.put(cacheKey, response.clone()));
  }

  return response;
};
