import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import { buildArticleOgMarkup, ogFallbackUrl, resolveArticleForOg } from "./article-og.ts";
import { onRequestGet as onPhrasesGet } from "../phrases/[[path]].ts";
import { buildSitemapXml } from "../sitemap.xml.ts";
import { renderArticleDetailPage, renderArticlesHubPage } from "./article-page.ts";
import type { LabArticle, LabArticleType } from "./articles-types.ts";

const SAMPLE_USAGE = {
  register: ["everyday" as const],
  medium: ["spoken" as const],
  tone: "neutral" as const,
  goal: "active_use" as const,
  evidence: ["crafted_dialogue" as const],
};

function makeFixtureArticle(type: LabArticleType): LabArticle {
  return {
    slug: `fixture-${type}`,
    languagePair: "en-ja",
    articleType: type,
    category: type === "pragmatics" ? "humor" : "spoken_grammar",
    portfolioTier: "original_feature",
    title: `テスト記事 ${type}`,
    description: `${type} タイプの記事レンダリング検証用ディスクリプション。`,
    eyebrow: `Test · ${type}`,
    leadAnswer: "これは冒頭で検索意図に即答する要約文です。最低40文字以上の長さを確保しています。",
    publishedAt: "2026-12-27",
    updatedAt: "2026-12-27",
    readingMinutes: 4,
    author: { name: "LEXA 編集部", role: "英語教材リサーチ" },
    primaryIntentQuery: `fixture query ${type}`,
    sources: [{ label: "Fixture Reference", note: "test" }],
    relatedPhraseSlugs: ["i-mean", "come-on"],
    deckId: "8c2a2c47-2174-4b60-b689-6c21795315ce",
    featuredTerms: ["Because Monday.", "Fair enough."],
    blocks: [
      { kind: "prose", id: "intro", heading: "概要", paragraphs: ["本文のテスト段落です。"] },
      ...(type === "expression"
        ? [
            {
              kind: "grammar_contrast" as const,
              id: "contrast",
              heading: "文法構造の比較",
              rows: [
                {
                  form: "Because Monday.",
                  grammarLabel: "名詞句圧縮",
                  nuance: "脱力・自虐",
                  exampleEn: "Why are you tired? — Because Monday.",
                  exampleJa: "なんで疲れてるの？ — 月曜だからね。",
                },
              ],
            },
          ]
        : []),
      ...(type === "comparison"
        ? [
            {
              kind: "comparison_matrix" as const,
              id: "matrix",
              heading: "使い分け比較",
              promptContext: { speaker: "同僚", en: "Let's ship tomorrow.", ja: "明日出そう。" },
              items: [
                {
                  term: "Fair enough.",
                  phraseSlug: "fair-enough",
                  role: "言い分の受容",
                  warmth: "中立",
                  replyEn: "Fair enough.",
                  replyJa: "もっともだね。",
                  note: "全面賛成ではないが納得を示す。",
                  usage: SAMPLE_USAGE,
                },
              ],
            },
          ]
        : []),
      ...(type === "pragmatics" || type === "culture" || type === "situational"
        ? [
            {
              kind: "pattern_showcase" as const,
              id: "patterns",
              heading: "パターン一覧",
              items: [
                {
                  id: "p1",
                  patternTitle: "実況型ユーモア",
                  mechanism: "Third-person commentary",
                  term: "Bro is locked in.",
                  usage: SAMPLE_USAGE,
                  craftedDialogue: { lineEn: "Bro is locked in.", lineJa: "あいつガチ集中してる。" },
                  note: "解説メモ。",
                },
              ],
            },
          ]
        : []),
      ...(type === "corpus_research"
        ? [
            {
              kind: "corpus_methodology" as const,
              id: "method",
              corpusName: "LEXA Corpus",
              evaluatedAt: "2026-12-27",
              totalClips: 2507,
              totalLines: 31184,
              matchedUtterances: 105,
              matchedClips: 96,
              selectionMethod: "Expression ID",
              limitations: "Curated YouTube subset.",
            },
            {
              kind: "data_breakdown" as const,
              id: "chart",
              heading: "ジャンル別出現率",
              caption: "クリップ出現率",
              unit: "%",
              rows: [{ label: "Comedy", value: 7.8, displayValue: "7.8%" }],
            },
          ]
        : []),
      ...(type === "interactive"
        ? [
            {
              kind: "interactive_quiz" as const,
              id: "quiz",
              quizId: "fixture-quiz",
              heading: "診断テスト",
              description: "トーンを判定してください。",
              questions: [
                {
                  promptEn: "Good for you.",
                  contextJa: "自慢話のあと",
                  question: "意図は？",
                  options: ["祝福", "皮肉"],
                  answerIndex: 1,
                  explanation: "文脈上、皮肉になり得ます。",
                },
              ],
            },
          ]
        : []),
    ],
  };
}

test("all 7 LabArticleType templates render valid HTML, Article JSON-LD, no VideoObject, and category ct", () => {
  const allTypes: LabArticleType[] = [
    "expression",
    "comparison",
    "pragmatics",
    "culture",
    "corpus_research",
    "situational",
    "interactive",
  ];
  const fixtures = allTypes.map(makeFixtureArticle);

  const hubHtml = renderArticlesHubPage("https://lexa-learn.com", "128819273", fixtures);
  assert.equal(hubHtml.match(/<h1/g)?.length, 1);
  assert.ok(hubHtml.includes('"@type":"CollectionPage"'));
  assert.ok(hubHtml.includes('"@type":"ItemList"'));
  assert.ok(hubHtml.includes("ct=seo_lab_hub"));
  const catIds = [...hubHtml.matchAll(/id="(cat-[^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(catIds).size, catIds.length, "hub category anchor ids must be unique");

  for (const article of fixtures) {
    const html = renderArticleDetailPage(article, "https://lexa-learn.com", "128819273", fixtures);
    assert.equal(html.match(/<h1/g)?.length, 1, article.articleType);
    assert.ok(html.includes(`rel="canonical" href="https://lexa-learn.com/phrases/en-ja/articles/${article.slug}"`));
    assert.ok(html.includes('"@type":"Article"'), article.articleType);
    assert.ok(html.includes('"@type":"BreadcrumbList"'), article.articleType);
    assert.ok(!html.includes('"@type":"VideoObject"'), `must not emit VideoObject on ${article.articleType}`);
    assert.ok(!html.includes("<iframe"), `must not emit raw iframe on ${article.articleType}`);
    assert.ok(html.includes(`/og/articles/en-ja/${article.slug}`), article.articleType);
    const expectedCt = article.category === "humor" ? "ct=seo_humor" : "ct=seo_spoken";
    assert.ok(html.includes(expectedCt), `expected ${expectedCt} on ${article.articleType}`);
  }
});

test("articles hub route returns 200 and sitemap includes /phrases/en-ja/articles", async () => {
  const res = await onPhrasesGet({
    request: new Request("https://lexa-learn.com/phrases/en-ja/articles"),
    params: { path: ["en-ja", "articles"] },
    env: {},
    waitUntil() {},
    async next() {
      throw new Error("unexpected next()");
    },
  });
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.ok(html.includes("LEXA リアル英語"));
  assert.ok(buildSitemapXml([]).includes("https://lexa-learn.com/phrases/en-ja/articles"));
});

test("article OGP helper resolves fallback for unknown pair/slug and builds escaped markup", () => {
  assert.equal(resolveArticleForOg("ja-en", "anything"), null);
  assert.equal(resolveArticleForOg("en-ja", "nonexistent"), null);
  assert.equal(ogFallbackUrl("https://lexa-learn.com"), "https://lexa-learn.com/assets/og-shared-deck.png");
  const { html, textForFont } = buildArticleOgMarkup(makeFixtureArticle("expression"));
  assert.ok(html.includes("LEXA リアル英語"));
  assert.ok(html.includes("Because Monday."));
  assert.ok(html.includes("言い回し"));
  for (const char of "リアル英語言い回し") assert.ok(textForFont.includes(char));
});

test("lexa-player pauses the previously active player when starting a second player on the same page", async () => {
  const source = readFileSync(new URL("../../public/lexa-player.js", import.meta.url), "utf8");
  const pauseCalls: string[] = [];
  const clearedTimers: unknown[] = [];

  function makePlayerRoot(id: string, videoId: string) {
    const facadeListeners = new Map<string, Array<() => void>>();
    const facade = {
      hidden: false,
      addEventListener(type: string, fn: () => void) {
        facadeListeners.set(type, [...(facadeListeners.get(type) ?? []), fn]);
      },
      querySelector: () => ({ src: "" }),
      click() {
        for (const fn of facadeListeners.get("click") ?? []) fn();
      },
    };
    const dataScript = {
      textContent: JSON.stringify({
        scenes: [
          {
            clipId: id,
            videoId,
            clipStart: 0,
            clipEnd: 15,
            lineStart: 1,
            lineEnd: 5,
            en: `Line from ${id}`,
            ja: "テスト",
            channel: "Ch",
            orientation: "landscape",
            tokens: [],
          },
        ],
      }),
    };
    return {
      id,
      dataset: {} as Record<string, string>,
      facade,
      querySelector(sel: string) {
        if (sel === "script.lexa-player-data") return dataScript;
        if (sel === ".lexa-facade") return facade;
        if (sel === ".lexa-yt-mount") return {};
        if (sel === ".lexa-sub-en") return { replaceChildren() {}, append() {}, textContent: "", dataset: {} };
        if (sel === ".lexa-sub-ja") return { textContent: "" };
        if (sel === ".lexa-source-line") return { replaceChildren() {}, append() {} };
        return null;
      },
      querySelectorAll: () => [],
    };
  }

  const rootA = makePlayerRoot("pA", "aaaaaaaaaaa");
  const rootB = makePlayerRoot("pB", "bbbbbbbbbbb");

  const ctx = {
    URL,
    console,
    setTimeout,
    clearTimeout,
    setInterval: () => 42,
    clearInterval: (t: unknown) => clearedTimers.push(t),
    navigator: { globalPrivacyControl: true },
    location: { pathname: "/phrases/en-ja/articles/test", origin: "https://lexa-learn.com" },
    localStorage: { getItem: () => null, setItem() {} },
    fetch: async () => ({ ok: true }),
    document: {
      readyState: "complete",
      documentElement: { lang: "ja" },
      body: { append() {} },
      head: { append() {} },
      createElement: () => ({
        className: "",
        textContent: "",
        innerHTML: "",
        hidden: false,
        dataset: {},
        style: {},
        classList: { add() {}, remove() {}, toggle() {} },
        setAttribute() {},
        addEventListener() {},
        append() {},
        replaceChildren() {},
        querySelector: () => null,
        querySelectorAll: () => [],
      }),
      createTextNode: (t: string) => ({ textContent: t }),
      getElementById: () => null,
      querySelector: (sel: string) =>
        sel === "[data-lexa-page]"
          ? { dataset: { lexaPage: "test", lexaCt: "seo_humor" } }
          : sel.includes("apps.apple.com")
            ? { getAttribute: () => "https://apps.apple.com/app/id6772115459?pt=128819273&ct=web_header_ja&mt=8" }
            : null,
      querySelectorAll: (sel: string) => (sel === ".lexa-player" ? [rootA, rootB] : []),
      addEventListener() {},
    },
    window: {
      YT: {
        PlayerState: { PLAYING: 1, ENDED: 0 },
        Player: function (_mount: unknown, opts: { videoId: string; events: { onReady: (e: unknown) => void } }) {
          const self = {
            getVideoData: () => ({ video_id: opts.videoId }),
            getCurrentTime: () => 2,
            setPlaybackRate() {},
            seekTo() {},
            playVideo() {},
            pauseVideo() {
              pauseCalls.push(opts.videoId);
            },
            loadVideoById() {},
          };
          opts.events.onReady({ target: self });
          return self;
        },
      },
    },
  };

  vm.runInNewContext(source, ctx);
  rootA.facade.click();
  await Promise.resolve();
  assert.deepEqual(pauseCalls, []);

  rootB.facade.click();
  await Promise.resolve();
  assert.deepEqual(pauseCalls, ["aaaaaaaaaaa"], "starting Player B must pause Player A");
  assert.ok(clearedTimers.includes(42), "starting Player B must clear Player A polling interval");
});
