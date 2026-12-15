import type { PagesFunction } from "../../../_lib/cf.ts";
import { lessons } from "../../../_lib/lessons.ts";

const pages = new Set(["hub", "test", ...lessons.map(l => l.slug)]);
const events = new Set(["lesson_viewed", "scene_requested", "translation_revealed",
  "quiz_started", "quiz_completed", "deck_clicked", "practice_answered", "csv_requested",
  "bookmark_added", "audio_requested"]);

export const onRequestPost: PagesFunction<{event:string;slug:string}> = ({request,params}) => {
  const {event,slug} = params;
  if (request.headers.get("origin") !== new URL(request.url).origin ||
      !events.has(event) || !pages.has(slug)) return new Response(null,{status:400});
  console.log(JSON.stringify({event,slug}));
  return new Response(null,{status:204});
};
