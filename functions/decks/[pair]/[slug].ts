import { cacheRequestKey, edgeCache, type PagesFunction } from "../../_lib/cf.ts";
import {
  deckTemporarilyUnavailableResponse,
  renderDeckNotFound,
  renderDeckPage,
} from "../../_lib/deck-page.ts";
import { canonicalDeckPath, findFeaturedByPairSlug } from "../../_lib/featured-decks.ts";
import {
  ascProviderToken,
  DeckServiceUnavailableError,
  fetchPublicDeck,
  fetchPublicDecks,
  isIndexableDeck,
  parseCookieLocale,
  parseLanguagePair,
  resolveCatalogLocale,
  siteOrigin,
} from "../../_lib/shared-decks.ts";

export const onRequestGet: PagesFunction<{ pair: string; slug: string }> = async (context) => {
  const url = new URL(context.request.url);
  const pair = parseLanguagePair(context.params.pair || "");
  const rawSlug = context.params.slug || "";
  const featured = pair ? findFeaturedByPairSlug(pair.learning, pair.native, rawSlug) : null;
  const cookieLocale = parseCookieLocale(context.request.headers.get("cookie"));

  if (!pair || !featured) {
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

  const canonicalPath = canonicalDeckPath(featured.deckId);
  if (url.pathname !== canonicalPath) {
    const target = new URL(url.toString());
    target.pathname = canonicalPath;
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
    payload = await fetchPublicDeck(featured.deckId, context.env);
  } catch (error) {
    if (!(error instanceof DeckServiceUnavailableError)) throw error;
    return deckTemporarilyUnavailableResponse(
      resolveCatalogLocale(context.request, null),
      siteOrigin(context.env),
    );
  }
  if (!payload) {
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
    canonicalPath,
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
