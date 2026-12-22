import type { PagesFunction } from "../_lib/cf.ts";
import { WEB_CORPUS_EN_JA } from "../_lib/corpus-generated.ts";
import { lessons } from "../_lib/lessons.ts";
import { siteOrigin } from "../_lib/shared-decks.ts";

const GUIDE_SLUGS = new Set(lessons.filter((l) => l.kind === "guide").map((l) => l.slug));
const COMPARE_SLUGS = new Set(WEB_CORPUS_EN_JA.compares.map((c) => c.slug));
const TOPIC_SLUGS = new Set(WEB_CORPUS_EN_JA.topics.map((t) => t.slug));
const PHRASE_SLUGS = new Set(WEB_CORPUS_EN_JA.phrases.map((p) => p.slug));

export function resolveLearnRedirectPath(pathname: string): string | null {
  const clean = pathname.replace(/\/+$/, "") || "/learn";
  if (clean === "/learn") return "/phrases/en-ja";
  if (clean === "/learn/test") return "/phrases/en-ja/quiz";
  if (!clean.startsWith("/learn/")) return null;
  const slug = clean.slice("/learn/".length);
  if (!slug || slug.includes("/")) return null;

  if (GUIDE_SLUGS.has(slug)) return `/ja/guides/${slug}/`;
  if (COMPARE_SLUGS.has(slug)) return `/phrases/en-ja/compare/${slug}`;
  if (TOPIC_SLUGS.has(slug)) return `/phrases/en-ja/topic/${slug}`;
  if (PHRASE_SLUGS.has(slug)) return `/phrases/en-ja/${slug}`;
  return null;
}

export const onRequestGet: PagesFunction = ({ request, env }) => {
  const url = new URL(request.url);
  const target = resolveLearnRedirectPath(url.pathname);
  if (!target) {
    return new Response("Not found", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }
  const origin = siteOrigin(env);
  return Response.redirect(`${origin}${target}`, 301);
};
