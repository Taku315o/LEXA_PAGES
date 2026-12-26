import { LAB_ARTICLES_EN_JA } from "../../../_lib/articles-data.ts";
import type { PagesFunction } from "../../../_lib/cf.ts";
import {
  captureWebPostHogEvent,
  sanitizeWebProps,
  type WebPostHogEventName,
} from "../../../_lib/posthog.ts";

const ARTICLE_EVENTS = new Map<string, WebPostHogEventName>([
  ["article_viewed", "web_article_viewed"],
  ["article_video_played", "web_article_video_played"],
  ["article_phrase_saved", "web_article_phrase_saved"],
  ["article_quiz_started", "web_article_quiz_started"],
  ["article_quiz_completed", "web_article_quiz_completed"],
  ["article_deck_opened", "web_article_deck_opened"],
  ["article_store_clicked", "web_store_clicked"],
]);

const VALID_SLUGS = new Set([
  "articles-hub",
  ...LAB_ARTICLES_EN_JA.map((a) => a.slug),
]);

const ALLOWED_BODY_KEYS = new Set([
  "article_category",
  "article_type",
  "language_pair",
  "phrase_id",
  "source",
  "ct",
  "utm_source",
  "utm_campaign",
]);

export const onRequestPost: PagesFunction<{ event: string; slug: string }> = async (context) => {
  const { request, params } = context;
  const webEvent = ARTICLE_EVENTS.get(params.event);
  if (
    request.headers.get("origin") !== new URL(request.url).origin ||
    !webEvent ||
    !VALID_SLUGS.has(params.slug)
  ) {
    return new Response(null, { status: 400 });
  }

  let extra: Record<string, unknown> = {};
  const contentType = request.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    try {
      const parsed = (await request.json()) as Record<string, unknown>;
      if (parsed && typeof parsed === "object") {
        for (const [k, v] of Object.entries(parsed)) {
          if (ALLOWED_BODY_KEYS.has(k)) extra[k] = v;
        }
      }
    } catch {
      // Ignore malformed optional body.
    }
  }

  const props = sanitizeWebProps({
    ...extra,
    article_id: params.slug,
    source: extra.source ?? "articles",
  });

  console.log(JSON.stringify({ event: webEvent, slug: params.slug }));
  context.waitUntil?.(captureWebPostHogEvent(context, webEvent, props));
  return new Response(null, { status: 204 });
};
