import { ImageResponse, loadGoogleFont } from "workers-og";
import { buildArticleOgMarkup, ogFallbackUrl, resolveArticleForOg } from "../../../_lib/article-og.ts";
import { cacheRequestKey, edgeCache, type PagesFunction } from "../../../_lib/cf.ts";
import { siteOrigin } from "../../../_lib/shared-decks.ts";

const CACHE_CONTROL = "public, max-age=86400, s-maxage=604800, immutable";

function fallbackRedirect(origin: string): Response {
  return Response.redirect(ogFallbackUrl(origin), 302);
}

export const onRequestGet: PagesFunction<{ pair: string; slug: string }> = async (context) => {
  const url = new URL(context.request.url);
  const origin = siteOrigin(context.env);
  const article = resolveArticleForOg(context.params.pair || "", context.params.slug || "");
  if (!article) {
    return fallbackRedirect(origin);
  }

  const cache = edgeCache();
  const cacheKey = cacheRequestKey(url, `og-art-v1-${article.updatedAt}`);
  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  const { html, textForFont } = buildArticleOgMarkup(article);

  try {
    const fontData = await loadGoogleFont({
      family: "Noto Sans JP",
      weight: 700,
      text: textForFont,
    });

    const response = new ImageResponse(html, {
      width: 1200,
      height: 630,
      fonts: [{ name: "Noto Sans JP", data: fontData, weight: 700, style: "normal" }],
      headers: { "Cache-Control": CACHE_CONTROL },
    });
    if (cache) context.waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  } catch {
    return fallbackRedirect(origin);
  }
};
