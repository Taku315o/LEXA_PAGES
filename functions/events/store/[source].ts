import type { PagesFunction } from "../../_lib/cf.ts";
import { captureWebPostHogEvent } from "../../_lib/posthog.ts";

const ALLOWED_SOURCES = new Set([
  "ja",
  "en",
  "root",
  "try",
  "guides",
  "phrases",
  "articles",
  "scenes",
  "catalog",
  "deck",
  "learn",
]);

export const onRequestPost: PagesFunction<{ source: string }> = (context) => {
  const { request, params } = context;
  if (
    request.headers.get("origin") !== new URL(request.url).origin ||
    !ALLOWED_SOURCES.has(params.source)
  ) {
    return new Response(null, { status: 400 });
  }
  console.log(JSON.stringify({ event: "app_store_click", source: params.source }));
  context.waitUntil?.(
    captureWebPostHogEvent(context, "web_store_clicked", { source: params.source }),
  );
  return new Response(null, { status: 204 });
};
