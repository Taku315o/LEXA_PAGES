import type { PagesFunction } from "../../../_lib/cf.ts";
import { WEB_CORPUS_EN_JA } from "../../../_lib/corpus-generated.ts";
import { lessons } from "../../../_lib/lessons.ts";
import { captureWebPostHogEvent } from "../../../_lib/posthog.ts";

const pages = new Set([
  "hub",
  "test",
  "quiz",
  "try",
  ...lessons.map((l) => l.slug),
  ...WEB_CORPUS_EN_JA.phrases.map((p) => p.slug),
  ...WEB_CORPUS_EN_JA.compares.map((c) => c.slug),
  ...WEB_CORPUS_EN_JA.topics.map((t) => t.slug),
  ...WEB_CORPUS_EN_JA.scenes.map((s) => s.slug),
]);

const events = new Set([
  "lesson_viewed",
  "scene_requested",
  "clip_looped",
  "speed_toggled",
  "word_tapped",
  "translation_revealed",
  "quiz_started",
  "quiz_completed",
  "deck_clicked",
  "practice_answered",
  "csv_requested",
  "bookmark_added",
  "audio_requested",
  "handoff_opened",
]);

export const onRequestPost: PagesFunction<{ event: string; slug: string }> = (context) => {
  const { request, params } = context;
  const { event, slug } = params;
  if (
    request.headers.get("origin") !== new URL(request.url).origin ||
    !events.has(event) ||
    !pages.has(slug)
  ) {
    return new Response(null, { status: 400 });
  }
  console.log(JSON.stringify({ event, slug }));
  context.waitUntil?.(
    captureWebPostHogEvent(context, "web_learn_interaction", {
      interaction: event,
      slug,
    }),
  );
  return new Response(null, { status: 204 });
};
