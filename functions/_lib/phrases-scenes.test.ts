import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { onRequestGet as onPhrasesGet } from "../phrases/[[path]].ts";
import { onRequestGet as onScenesGet } from "../scenes/[[path]].ts";
import { buildSitemapXml } from "../sitemap.xml.ts";
import { WEB_CORPUS_EN_JA } from "./corpus-generated.ts";
import { FEATURED_DECKS } from "./featured-decks.ts";
import { appStoreCampaignUrl } from "./shared-decks.ts";

function call(
  handler: typeof onPhrasesGet,
  path: string,
  segments: string[] = [],
) {
  return handler({
    request: new Request(`https://lexa-learn.com${path}`),
    params: segments.length ? { path: segments } : {},
    env: {},
    waitUntil() {},
    async next() {
      throw new Error("unexpected next()");
    },
  });
}

test("appStoreCampaignUrl attaches default pt=128819273, ct, and mt=8 and supports overrides", () => {
  assert.equal(
    appStoreCampaignUrl("web_phrase_en_ja"),
    "https://apps.apple.com/app/id6772115459?pt=128819273&ct=web_phrase_en_ja&mt=8",
  );
  assert.equal(
    appStoreCampaignUrl("web_lp_ja", "https://apps.apple.com/app/id6772115459", "999999"),
    "https://apps.apple.com/app/id6772115459?pt=999999&ct=web_lp_ja&mt=8",
  );
  assert.equal(
    appStoreCampaignUrl("web_lp_ja", "https://apps.apple.com/app/id6772115459", ""),
    "https://apps.apple.com/app/id6772115459?ct=web_lp_ja&mt=8",
  );
});

test("exported static HTML pages include pt=128819273 and ct= on App Store links", () => {
  for (const rel of [
    "../../out/ja/index.html",
    "../../out/en/index.html",
    "../../out/ja/try/index.html",
    "../../out/ja/guides/youtube-captions-iphone/index.html",
  ]) {
    const html = readFileSync(new URL(rel, import.meta.url), "utf8");
    assert.ok(html.includes("pt=128819273"), `missing pt=128819273 in ${rel}`);
    assert.ok(html.includes("ct="), `missing ct= in ${rel}`);
  }
});

test("featured decks include everyday-english-phrases and all 9 official en-ja slugs", () => {
  assert.ok(FEATURED_DECKS.length >= 9);
  assert.equal(FEATURED_DECKS[0].slug, "everyday-english-phrases");
  assert.equal(new Set(FEATURED_DECKS.map((d) => d.slug)).size, FEATURED_DECKS.length);
  assert.equal(new Set(FEATURED_DECKS.map((d) => d.deckId)).size, FEATURED_DECKS.length);
});

test("phrase directory, hub, quiz, compares, topics, and phrase pages render valid SEO HTML with facade player", async () => {
  const dirRes = await call(onPhrasesGet, "/phrases", []);
  assert.equal(dirRes.status, 200);
  assert.match(await dirRes.text(), /<h1[^>]*>動画フレーズ辞書<\/h1>/);

  const hubRes = await call(onPhrasesGet, "/phrases/en-ja", ["en-ja"]);
  assert.equal(hubRes.status, 200);
  const hubHtml = await hubRes.text();
  assert.equal(hubHtml.match(/<h1/g)?.length, 1);
  assert.ok(hubHtml.includes('id="phrase-search"'));
  assert.ok(hubHtml.includes('pt=128819273'));
  assert.ok(hubHtml.includes('ct=web_phrase_hub'));

  const quizRes = await call(onPhrasesGet, "/phrases/en-ja/quiz", ["en-ja", "quiz"]);
  assert.equal(quizRes.status, 200);
  assert.ok((await quizRes.text()).includes('id="quiz-cards-data"'));

  // Spot-check all compares, all topics, and a broad sample + all legacy phrases.
  for (const c of WEB_CORPUS_EN_JA.compares) {
    const res = await call(onPhrasesGet, `/phrases/en-ja/compare/${c.slug}`, ["en-ja", "compare", c.slug]);
    assert.equal(res.status, 200, c.slug);
    const html = await res.text();
    assert.equal(html.match(/<h1/g)?.length, 1, c.slug);
    assert.ok(!html.includes("<iframe"), `no raw iframe on ${c.slug}`);
    assert.ok(html.includes(`rel="canonical" href="https://lexa-learn.com/phrases/en-ja/compare/${c.slug}"`));
  }

  for (const t of WEB_CORPUS_EN_JA.topics) {
    const res = await call(onPhrasesGet, `/phrases/en-ja/topic/${t.slug}`, ["en-ja", "topic", t.slug]);
    assert.equal(res.status, 200, t.slug);
    const html = await res.text();
    assert.equal(html.match(/<h1/g)?.length, 1, t.slug);
    assert.ok(html.includes(`rel="canonical" href="https://lexa-learn.com/phrases/en-ja/topic/${t.slug}"`));
  }

  const phraseSample = WEB_CORPUS_EN_JA.phrases.filter((p, i) => i < 70 || i % 25 === 0);
  assert.ok(WEB_CORPUS_EN_JA.phrases.length >= 500);
  for (const p of phraseSample) {
    const res = await call(onPhrasesGet, `/phrases/en-ja/${p.slug}`, ["en-ja", p.slug]);
    assert.equal(res.status, 200, p.slug);
    const html = await res.text();
    assert.equal(html.match(/<h1/g)?.length, 1, p.slug);
    assert.ok(html.includes(`rel="canonical" href="https://lexa-learn.com/phrases/en-ja/${p.slug}"`), p.slug);
    assert.ok(html.includes('"@type":"DefinedTerm"'), p.slug);
    assert.ok(html.includes('"@type":"LearningResource"'), p.slug);
    assert.ok(!html.includes("<iframe"), `no raw iframe on ${p.slug}`);
    assert.ok(!html.includes("undefined"), `undefined text leaked on ${p.slug}`);
    assert.ok(html.includes("pt=128819273"), p.slug);
    assert.ok(html.includes("ct=web_phrase_en_ja"), p.slug);
  }
});

test("scenes hub and detail pages render clickable looping transcripts with facade player", async () => {
  const redir = await call(onScenesGet, "/scenes", []);
  assert.equal(redir.status, 301);
  assert.equal(redir.headers.get("location"), "https://lexa-learn.com/scenes/en-ja");

  const hubRes = await call(onScenesGet, "/scenes/en-ja", ["en-ja"]);
  assert.equal(hubRes.status, 200);
  assert.ok(WEB_CORPUS_EN_JA.scenes.length >= 70);

  for (const s of WEB_CORPUS_EN_JA.scenes.slice(0, 15)) {
    const res = await call(onScenesGet, `/scenes/en-ja/${s.slug}`, ["en-ja", s.slug]);
    assert.equal(res.status, 200, s.slug);
    const html = await res.text();
    assert.equal(html.match(/<h1/g)?.length, 1, s.slug);
    assert.ok(html.includes('"@type":"VideoObject"'), s.slug);
    assert.ok(html.includes("data-line-idx=\"0\""), s.slug);
    assert.ok(!html.includes("<iframe"), `no raw iframe on ${s.slug}`);
    assert.ok(html.includes("pt=128819273"), s.slug);
    assert.ok(html.includes("ct=web_scene_en_ja"), s.slug);
  }
});

test("sitemap excludes legacy /learn URLs, has zero duplicates, and includes new canonical pages", () => {
  const xml = buildSitemapXml([]);
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.equal(new Set(locs).size, locs.length, "sitemap must not contain duplicate <loc> entries");
  assert.ok(
    !locs.some((u) => {
      const p = new URL(u).pathname;
      return p === "/learn" || p.startsWith("/learn/");
    }),
    "sitemap must not list redirected /learn URLs",
  );
  for (const required of [
    "https://lexa-learn.com/",
    "https://lexa-learn.com/ja/",
    "https://lexa-learn.com/en/",
    "https://lexa-learn.com/ja/try/",
    "https://lexa-learn.com/en/try/",
    "https://lexa-learn.com/ja/guides/",
    "https://lexa-learn.com/en/guides/",
    "https://lexa-learn.com/phrases",
    "https://lexa-learn.com/phrases/en-ja",
    "https://lexa-learn.com/phrases/en-ja/quiz",
    "https://lexa-learn.com/scenes/en-ja",
  ]) {
    assert.ok(locs.includes(required), `missing ${required}`);
  }
  assert.ok(existsSync(new URL("../../out/ja/try/index.html", import.meta.url)));
  assert.ok(existsSync(new URL("../../out/en/try/index.html", import.meta.url)));
});
