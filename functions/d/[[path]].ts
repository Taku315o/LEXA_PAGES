import { cacheRequestKey, edgeCache, type PagesFunction } from "../_lib/cf.ts";
import {
  deckTemporarilyUnavailableResponse,
  renderDeckNotFound,
  renderDeckPage,
} from "../_lib/deck-page.ts";
import { canonicalDeckPath } from "../_lib/featured-decks.ts";
import {
  ascProviderToken,
  DeckServiceUnavailableError,
  fetchPublicDeck,
  fetchPublicDecks,
  isIndexableDeck,
  isUuid,
  parseCookieLocale,
  resolveCatalogLocale,
  siteOrigin,
} from "../_lib/shared-decks.ts";

export const onRequestGet: PagesFunction<{ path?: string | string[] }> = async (context) => {
  const rawSegments = Array.isArray(context.params.path)
    ? context.params.path
    : typeof context.params.path === "string"
      ? [context.params.path]
      : [];

  const segments = rawSegments.filter(Boolean);
  const url = new URL(context.request.url);
  const cookieLocale = parseCookieLocale(context.request.headers.get("cookie"));

  if (segments.length !== 1 || !isUuid(segments[0])) {
    const fallbackLocale = resolveCatalogLocale(context.request, null);
    const html = renderDeckNotFound(fallbackLocale, siteOrigin(context.env));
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
  if (url.pathname !== `/d/${deckId}`) {
    const target = new URL(url.toString());
    target.pathname = `/d/${deckId}`;
    return Response.redirect(target.toString(), 301);
  }

  const rawPage = Number.parseInt(url.searchParams.get("page") || "1", 10);
  const page = Number.isFinite(rawPage) && rawPage >= 1 ? rawPage : 1;

  const cache = edgeCache();
  const cacheKey = cacheRequestKey(url, `v4-${cookieLocale ?? "auto"}`);
  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  let payload: Awaited<ReturnType<typeof fetchPublicDeck>>;
  try {
    payload = await fetchPublicDeck(deckId, context.env);
  } catch (error) {
    if (!(error instanceof DeckServiceUnavailableError)) throw error;
    return deckTemporarilyUnavailableResponse(
      resolveCatalogLocale(context.request, null),
      siteOrigin(context.env),
    );
  }
  if (!payload) {
    const fallbackLocale = resolveCatalogLocale(context.request, null);
    const html = renderDeckNotFound(fallbackLocale, siteOrigin(context.env));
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
      pageSize: 50,
    },
    context.env,
  );

  const html = renderDeckPage(payload, related.decks, {
    page,
    siteUrl: siteOrigin(context.env),
    uiLocale: cookieLocale ?? undefined,
    canonicalPath: canonicalDeckPath(deckId),
    providerToken: ascProviderToken(context.env),
  });

  const robotsHeader = isIndexableDeck(payload.preview.card_count)
    ? "index, follow"
    : "noindex, follow";

  const response = new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": robotsHeader,
      "Vary": "Cookie",
      "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=3600",
    },
  });

  if (cache && payload.isFullManifest) {
    context.waitUntil(cache.put(cacheKey, response.clone()));
  }

  return response;
};
