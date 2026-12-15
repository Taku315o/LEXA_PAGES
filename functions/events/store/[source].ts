import type { PagesFunction } from "../../_lib/cf.ts";

export const onRequestPost: PagesFunction<{source: string}> = ({request, params}) => {
  if (request.headers.get("origin") !== new URL(request.url).origin ||
      !["ja", "en", "catalog", "deck", "learn"].includes(params.source)) {
    return new Response(null, {status: 400});
  }
  console.log(JSON.stringify({ event: "app_store_click", source: params.source }));
  return new Response(null, {status: 204});
};
