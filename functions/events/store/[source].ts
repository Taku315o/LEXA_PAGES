import type { PagesFunction } from "../../_lib/cf.ts";

const ALLOWED_SOURCES = new Set([
  "ja",
  "en",
  "root",
  "try",
  "guides",
  "phrases",
  "scenes",
  "catalog",
  "deck",
  "learn",
]);

export const onRequestPost: PagesFunction<{source: string}> = ({request, params}) => {
  if (request.headers.get("origin") !== new URL(request.url).origin ||
      !ALLOWED_SOURCES.has(params.source)) {
    return new Response(null, {status: 400});
  }
  console.log(JSON.stringify({ event: "app_store_click", source: params.source }));
  return new Response(null, {status: 204});
};
