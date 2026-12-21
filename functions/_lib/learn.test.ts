import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { onRequestGet as onLearnGet } from "../learn/[[path]].ts";
import { onRequestGet as onPhrasesGet } from "../phrases/[[path]].ts";
import { buildSitemapXml } from "../sitemap.xml.ts";
import { lessons } from "./lessons.ts";

function callHandler(handler: typeof onLearnGet, path: string, params: Record<string, string | string[]> = {}) {
  return handler({
    request: new Request(`https://lexa-learn.com${path}`),
    params,
    env: {},
    waitUntil() {},
    async next() {
      throw new Error("unexpected next()");
    },
  });
}

test("every legacy /learn URL returns 301 to a live 200 canonical destination", async () => {
  const xml = buildSitemapXml([]);
  const legacyPaths = ["/learn", "/learn/test", ...lessons.map((l) => `/learn/${l.slug}`)];
  assert.equal(new Set(legacyPaths).size, lessons.length + 2);

  for (const path of legacyPaths) {
    const res = await callHandler(onLearnGet, path);
    assert.equal(res.status, 301, path);
    const location = res.headers.get("location");
    assert.ok(location?.startsWith("https://lexa-learn.com/"), `${path} -> ${location}`);
    const targetPath = new URL(location!).pathname;
    assert.ok(!targetPath.startsWith("/learn"), `${path} must not redirect inside /learn: ${targetPath}`);
    assert.ok(xml.includes(`<loc>https://lexa-learn.com${targetPath}</loc>`), `target missing from sitemap: ${targetPath}`);

    if (targetPath.startsWith("/ja/guides/")) {
      const exported = new URL(`../../out${targetPath}index.html`, import.meta.url);
      assert.ok(existsSync(exported), `missing exported guide HTML: ${exported.pathname}`);
    } else {
      const segments = targetPath.split("/").filter(Boolean).slice(1);
      const phraseRes = await callHandler(onPhrasesGet, targetPath, { path: segments });
      assert.equal(phraseRes.status, 200, `${path} -> ${targetPath} should return 200`);
    }
  }

  const missing = await callHandler(onLearnGet, "/learn/no-such-lesson");
  assert.equal(missing.status, 404);
  assert.equal(missing.headers.get("X-Robots-Tag"), "noindex, nofollow");
});

test("lesson events allow new interaction events and reject unknown paths/origins", async () => {
  const { onRequestPost } = await import("../events/learn/[event]/[slug].ts");
  for (const [event, slug, origin, status] of [
    ["lesson_viewed", "come-on", "https://lexa-learn.com", 204],
    ["clip_looped", "pretty-much", "https://lexa-learn.com", 204],
    ["speed_toggled", "make-sense", "https://lexa-learn.com", 204],
    ["word_tapped", "hub", "https://lexa-learn.com", 204],
    ["handoff_opened", "try", "https://lexa-learn.com", 204],
    ["lesson_viewed", "private", "https://lexa-learn.com", 400],
    ["unknown_event", "come-on", "https://lexa-learn.com", 400],
    ["lesson_viewed", "come-on", "https://other.example", 400],
  ] as const) {
    const request = new Request(`https://lexa-learn.com/events/learn/${event}/${slug}`, {
      method: "POST",
      headers: { origin },
    });
    const res = await onRequestPost({
      request,
      params: { event, slug },
      env: {},
      waitUntil() {},
      async next() {
        throw new Error("unexpected next()");
      },
    });
    assert.equal(res.status, status, `${event}/${slug}/${origin}`);
  }
});
