import { cacheRequestKey, edgeCache, type PagesFunction } from "../_lib/cf.ts";
import { renderDeckNotFound, renderDeckPage } from "../_lib/deck-page.ts";
import {
  fetchPublicDeck,
  fetchPublicDecks,
  isIndexableDeck,
  isUuid,
  siteOrigin,
} from "../_lib/shared-decks.ts";

function inferUiLocale(request: Request): "ja" | "en" {
  const accept = (request.headers.get("accept-language") || "ja").toLowerCase();
  return accept.includes("en") && !accept.startsWith("ja") ? "en" : "ja";
}

export const onRequestGet: PagesFunction<{ path?: string | string[] }> = async (context) => {
  const rawSegments = Array.isArray(context.params.path)
    ? context.params.path
    : typeof context.params.path === "string"
      ? [context.params.path]
      : [];

  const segments = rawSegments.filter(Boolean);
  const url = new URL(context.request.url);

  if (segments.length !== 1 || !isUuid(segments[0])) {
    const html = renderDeckNotFound(inferUiLocale(context.request), siteOrigin(context.env));
    return new Response(html, {
      status: 404,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "X-Robots-Tag": "noindex, nofollow",
        "Cache-Control": "public, max-age=30, s-maxage=60",
      },
    });
  }

  const deckId = segments[0].toLowerCase();
  // Normalize uppercase UUID or trailing slash to the canonical URL.
  if (url.pathname !== `/d/${deckId}`) {
    const target = new URL(url.toString());
    target.pathname = `/d/${deckId}`;
    return Response.redirect(target.toString(), 301);
  }

  const rawPage = Number.parseInt(url.searchParams.get("page") || "1", 10);
  const page = Number.isFinite(rawPage) && rawPage >= 1 ? rawPage : 1;

  const cache = edgeCache();
  const cacheKey = cacheRequestKey(url, "v1");
  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  const payload = await fetchPublicDeck(deckId, context.env);
  if (!payload) {
    const html = renderDeckNotFound(inferUiLocale(context.request), siteOrigin(context.env));
    return new Response(html, {
      status: 404,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "X-Robots-Tag": "noindex, nofollow",
        "Cache-Control": "public, max-age=30, s-maxage=60",
      },
    });
  }

  const related = await fetchPublicDecks(
    {
      learning: payload.preview.languages.learning,
      native: payload.preview.languages.native,
      pageSize: 7,
    },
    context.env,
  );

  const html = renderDeckPage(payload, related.decks, {
    page,
    siteUrl: siteOrigin(context.env),
  });

  const robotsHeader = isIndexableDeck(payload.preview.card_count)
    ? "index, follow"
    : "noindex, follow";

  const response = new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": robotsHeader,
      "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=3600",
    },
  });

  if (cache && payload.isFullManifest) {
    context.waitUntil(cache.put(cacheKey, response.clone()));
  }

  return response;
};
