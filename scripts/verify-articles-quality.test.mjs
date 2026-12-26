import assert from "node:assert/strict";
import test from "node:test";
import { LAB_ARTICLES_EN_JA } from "../functions/_lib/articles-data.ts";
import { runOfflineSeoAudit } from "./audit-seo-health.mjs";
import { verifyArticlesQuality } from "./verify-articles-quality.mjs";

test("all 5 flagship LEXA English Lab articles pass all 10 automated quality gates", () => {
  assert.equal(LAB_ARTICLES_EN_JA.length, 5);
  const types = new Set(LAB_ARTICLES_EN_JA.map((a) => a.articleType));
  assert.deepEqual(
    types,
    new Set(["expression", "pragmatics", "comparison", "interactive", "corpus_research"]),
  );

  const quality = verifyArticlesQuality(LAB_ARTICLES_EN_JA);
  assert.deepEqual(quality.errors, [], `Quality gate failures: ${quality.errors.join("; ")}`);

  const seo = runOfflineSeoAudit();
  assert.equal(seo.articlesCount, 5);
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
