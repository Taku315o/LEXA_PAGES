import { isPair, renderDictionary } from "../_lib/language-dictionary.ts";
import { renderBrowse, sections } from "../_lib/phrase-browse.ts";
import { renderArticleDetailPage, renderArticlesHubPage } from "../_lib/article-page.ts";
import { getArticleBySlug } from "../_lib/articles-data.ts";
import { cacheRequestKey, edgeCache, type PagesFunction } from "../_lib/cf.ts";
import { WEB_CORPUS_EN_JA } from "../_lib/corpus-generated.ts";
import {
  renderComparePage,
  renderEnJaPhraseHub,
  renderPhraseDetailPage,
  renderPhraseNotFound,
  renderPhraseQuizPage,
  renderPhrasesDirectory,
  renderTopicHubPage,
} from "../_lib/phrase-page.ts";
import { ascProviderToken, siteOrigin } from "../_lib/shared-decks.ts";

const PHRASE_BY_SLUG = new Map(WEB_CORPUS_EN_JA.phrases.map((p) => [p.slug, p]));
const COMPARE_BY_SLUG = new Map(WEB_CORPUS_EN_JA.compares.map((c) => [c.slug, c]));
const TOPIC_BY_SLUG = new Map(WEB_CORPUS_EN_JA.topics.map((t) => [t.slug, t]));

const CACHE_HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "public, max-age=300, s-maxage=86400, stale-while-revalidate=604800",
};

export const onRequestGet: PagesFunction<{ path?: string | string[] }> = async (context) => {
  const url = new URL(context.request.url);
  const cleanPath = url.pathname.replace(/\/+$/, "") || "/phrases";
  if (url.pathname !== cleanPath) {
    url.pathname = cleanPath;
    return Response.redirect(url.toString(), 301);
  }

  const cache = edgeCache();
  const cacheKey = cacheRequestKey(url, `phrases-v5-${context.env.CF_PAGES_COMMIT_SHA || "release"}`);
  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  const origin = siteOrigin(context.env);
  const providerToken = ascProviderToken(context.env);
  const rawSegments = Array.isArray(context.params.path)
    ? context.params.path
    : typeof context.params.path === "string"
      ? [context.params.path]
      : [];
  const segments = rawSegments.filter(Boolean);

  let html: string | null = null;
  if (segments.length === 0) {
    html = renderPhrasesDirectory(origin, providerToken);
  } else if (segments.length <= 2 && isPair(segments[0])) {
    html = renderDictionary(segments[0], segments[1], origin, providerToken);
  } else if (segments[0] === "en-ja") {
    if (segments.length === 1) {
      html = renderEnJaPhraseHub(origin, providerToken);
    } else if (segments.length === 2 && sections.has(segments[1])) {
      html = renderBrowse(segments[1], origin, providerToken);
    } else if (segments.length === 2 && segments[1] === "quiz") {
      html = renderPhraseQuizPage(origin, providerToken);
    } else if (segments.length === 2 && segments[1] === "articles") {
      html = renderArticlesHubPage(origin, providerToken);
    } else if (segments.length === 3 && segments[1] === "articles") {
      const item = getArticleBySlug(segments[2]);
      if (item) html = renderArticleDetailPage(item, origin, providerToken);
    } else if (segments.length === 3 && segments[1] === "compare") {
      const item = COMPARE_BY_SLUG.get(segments[2]);
      if (item) html = renderComparePage(item, origin, providerToken);
    } else if (segments.length === 3 && segments[1] === "topic") {
      const item = TOPIC_BY_SLUG.get(segments[2]);
      if (item) html = renderTopicHubPage(item, origin, providerToken);
    } else if (segments.length === 2) {
      const item = PHRASE_BY_SLUG.get(segments[1]);
      if (item) html = renderPhraseDetailPage(item, origin, providerToken);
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
