import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { LAB_ARTICLES_EN_JA } from "../functions/_lib/articles-data.ts";
import { runOfflineSeoAudit } from "./audit-seo-health.mjs";
import { DEFAULT_VIDEO_DIR, verifyArticlesQuality } from "./verify-articles-quality.mjs";

function makeTempCorpus({ stoppedClipIds = [], approvedClips = {} } = {}) {
  const root = mkdtempSync(join(tmpdir(), "lexa-article-verify-"));
  mkdirSync(join(root, "publication/approved"), { recursive: true });
  writeFileSync(
    join(root, "publication/stops.json"),
    JSON.stringify({ stops: stoppedClipIds.map((clipId) => ({ clipId })) }),
  );
  for (const [clipId, data] of Object.entries(approvedClips)) {
    writeFileSync(join(root, "publication/approved", `${clipId}.json`), JSON.stringify(data));
  }
  return root;
}

function makeFixtureArticle(overrides = {}) {
  return {
    slug: "fixture-matrix",
    languagePair: "en-ja",
    articleType: "comparison",
    category: "pragmatics",
    portfolioTier: "evergreen_practical",
    title: "フィクスチャ比較記事",
    description: "比較マトリクス検証用の記事。",
    eyebrow: "Test",
    leadAnswer: "これはテスト用の冒頭要約です。40文字以上あることを確認するために少し丁寧に記述しています。",
    publishedAt: "2026-12-27",
    updatedAt: "2026-12-27",
    readingMinutes: 3,
    author: { name: "LEXA", role: "Test" },
    primaryIntentQuery: "fixture matrix test query",
    sources: [{ label: "Fixture" }],
    relatedPhraseSlugs: ["make-sense", "i-mean"],
    deckId: "437bc73c-ff7b-4795-a1ac-39ee3b90cfe4",
    blocks: [
      {
        kind: "comparison_matrix",
        heading: "比較",
        promptContext: { speaker: "A", en: "Makes sense?", ja: "納得？" },
        items: [
          {
            term: "Makes sense.",
            phraseSlug: "make-sense",
            role: "納得",
            warmth: "中立",
            replyEn: "That makes sense.",
            replyJa: "納得です。",
            note: "検証",
            clip: {
              clipId: "en-ok-01",
              senseId: "en.x.make_sense.1",
              videoId: "abcdefghijk",
              clipStart: 0,
              clipEnd: 20,
              lineStart: 1,
              lineEnd: 4,
              en: "That makes sense.",
              ja: "納得です。",
              channel: "Ch",
              sourceTitle: "Title",
              orientation: "landscape",
              genres: ["daily_life"],
              level: 2,
              tokens: [["That", 1.1, 1.4, "それは", "", "pron"]],
            },
            usage: {
              register: ["everyday"],
              medium: ["spoken"],
              tone: "neutral",
              goal: "active_use",
              evidence: ["verified_video"],
            },
          },
        ],
      },
    ],
    ...overrides,
  };
}

test("verifyArticlesQuality fails by default when disk corpus is unavailable", () => {
  const res = verifyArticlesQuality([makeFixtureArticle()], {
    videoDir: "/nonexistent/lexa-video-corpus",
  });
  assert.equal(res.diskCorpusVerified, false);
  assert.equal(res.fullPublicationVerified, false);
  assert.ok(res.errors.some((e) => e.includes("Disk video corpus not found")));

  const offlineRes = verifyArticlesQuality([makeFixtureArticle()], {
    videoDir: "/nonexistent/lexa-video-corpus",
    allowOffline: true,
  });
  assert.equal(offlineRes.diskCorpusVerified, false);
  assert.equal(offlineRes.fullPublicationVerified, false);
  assert.deepEqual(offlineRes.errors, []);
});

test("verifyArticlesQuality catches stopped clips, missing tokens, and mismatched comparison_matrix senses", () => {
  const tempRoot = makeTempCorpus({
    stoppedClipIds: ["en-stopped-01"],
    approvedClips: {
      "en-ok-01": {
        lines: [
          {
            s: 1.0,
            e: 4.0,
            expressions: [{ identity: { status: "confirmed", expressionId: "en.x.make_sense.1" } }],
          },
        ],
      },
      "en-wrong-01": {
        lines: [
          {
            s: 1.0,
            e: 4.0,
            expressions: [{ identity: { status: "confirmed", expressionId: "en.x.i_mean.1" } }],
          },
        ],
      },
    },
  });

  try {
    // Valid fixture passes full publication verification.
    const okRes = verifyArticlesQuality([makeFixtureArticle()], { videoDir: tempRoot });
    assert.equal(okRes.diskCorpusVerified, true);
    assert.equal(okRes.fullPublicationVerified, true);
    assert.deepEqual(okRes.errors, []);

    // Stopped clip fails.
    const stoppedArt = makeFixtureArticle();
    stoppedArt.blocks[0].items[0].clip.clipId = "en-stopped-01";
    assert.ok(
      verifyArticlesQuality([stoppedArt], { videoDir: tempRoot }).errors.some((e) =>
        e.includes("is stopped"),
      ),
    );

    // Empty tokens fails.
    const noTokArt = makeFixtureArticle();
    noTokArt.blocks[0].items[0].clip.tokens = [];
    assert.ok(
      verifyArticlesQuality([noTokArt], { videoDir: tempRoot }).errors.some((e) =>
        e.includes("word tokens"),
      ),
    );

    // Unrelated I mean clip swapped into Makes sense comparison_matrix item fails.
    const swappedArt = makeFixtureArticle();
    swappedArt.blocks[0].items[0].clip.clipId = "en-wrong-01";
    swappedArt.blocks[0].items[0].clip.senseId = "en.x.i_mean.1";
    const swappedRes = verifyArticlesQuality([swappedArt], { videoDir: tempRoot });
    assert.ok(swappedRes.errors.some((e) => e.includes("senseId mismatch")));
    assert.ok(swappedRes.errors.some((e) => e.includes("no confirmed expressionId")));
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});

test("all LEXA journal articles pass publication quality gates and SEO audit", () => {
  assert.equal(LAB_ARTICLES_EN_JA.length, 27);
  const types = new Set(LAB_ARTICLES_EN_JA.map((a) => a.articleType));
  assert.deepEqual(
    types,
    new Set(["expression", "pragmatics", "comparison", "interactive", "corpus_research", "situational", "culture"]),
  );

  const hasDisk = existsSync(DEFAULT_VIDEO_DIR);
  const quality = verifyArticlesQuality(
    LAB_ARTICLES_EN_JA,
    hasDisk ? {} : { allowOffline: true },
  );
  assert.deepEqual(quality.errors, [], `Quality gate failures: ${quality.errors.join("; ")}`);
  assert.equal(quality.fullPublicationVerified, hasDisk);

  const seo = runOfflineSeoAudit();
  assert.equal(seo.articlesCount, LAB_ARTICLES_EN_JA.length);
  assert.deepEqual(seo.errors, [], `SEO audit failures: ${seo.errors.join("; ")}`);
});

test("corpus_research article records verified i-mean corpus counts", () => {
  const art = LAB_ARTICLES_EN_JA.find((a) => a.slug === "i-mean-corpus-analysis");
  assert.ok(art);
  const meth = art.blocks.find((b) => b.kind === "corpus_methodology");
  assert.ok(meth && meth.kind === "corpus_methodology");
  assert.equal(meth.totalClips, 2507);
  assert.equal(meth.totalLines, 31184);
  assert.equal(meth.matchedUtterances, 105);
  assert.equal(meth.matchedClips, 93);
});

test("related examples must resolve to distinct pattern items", () => {
  const articles = structuredClone(LAB_ARTICLES_EN_JA);
  const article = articles.find(a => a.slug === "because-noun");
  const first = article.relatedExamples[0];
  article.relatedExamples = [first, first, { ...first, id: "missing" }];
  const { errors } = verifyArticlesQuality(articles, { allowOffline: true });
  assert.ok(errors.some(e => e.includes("broken example link")));
  assert.ok(errors.some(e => e.includes("distinct phrases or examples")));
});
