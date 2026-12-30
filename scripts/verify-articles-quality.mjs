import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { LAB_ARTICLES_EN_JA } from "../functions/_lib/articles-data.ts";
import { WEB_CORPUS_EN_JA } from "../functions/_lib/corpus-generated.ts";
import { FEATURED_DECKS } from "../functions/_lib/featured-decks.ts";

export const DEFAULT_VIDEO_DIR = fileURLToPath(
  new URL("../../LEXA/content/video", import.meta.url),
);

const VALID_REGISTERS = new Set(["formal", "everyday", "casual", "slang_internet"]);
const VALID_MEDIUMS = new Set(["spoken", "chat", "social"]);
const VALID_TONES = new Set(["neutral", "warm", "humorous", "ironic", "sharp"]);
const VALID_GOALS = new Set(["active_use", "receptive_only"]);
const VALID_EVIDENCE = new Set([
  "verified_video",
  "corpus_analysis",
  "lexicon_reference",
  "crafted_dialogue",
]);
const STRUCTURAL_KINDS = new Set([
  "grammar_contrast",
  "comparison_matrix",
  "pattern_showcase",
  "data_breakdown",
  "interactive_quiz",
]);
const PLACEHOLDER_RE = /\b(TODO|TBD|FIXME|LOREM IPSUM)\b|\[placeholder\]/i;

function validateUsage(usage, loc, errors) {
  if (!usage) {
    errors.push(`${loc}: missing 6-axis UsageProfile`);
    return;
  }
  if (!Array.isArray(usage.register) || usage.register.length === 0 || usage.register.some((r) => !VALID_REGISTERS.has(r))) {
    errors.push(`${loc}: invalid usage.register`);
  }
  if (!Array.isArray(usage.medium) || usage.medium.length === 0 || usage.medium.some((m) => !VALID_MEDIUMS.has(m))) {
    errors.push(`${loc}: invalid usage.medium`);
  }
  if (!VALID_TONES.has(usage.tone)) errors.push(`${loc}: invalid usage.tone "${usage.tone}"`);
  if (!VALID_GOALS.has(usage.goal)) errors.push(`${loc}: invalid usage.goal "${usage.goal}"`);
  if (!Array.isArray(usage.evidence) || usage.evidence.length === 0 || usage.evidence.some((e) => !VALID_EVIDENCE.has(e))) {
    errors.push(`${loc}: invalid usage.evidence`);
  }
}

function phraseAllowsSense(phrase, senseId) {
  if (!phrase || !senseId) return false;
  if (phrase.primarySenseId === senseId) return true;
  if (Array.isArray(phrase.senses) && phrase.senses.some((s) => s.senseId === senseId)) {
    return true;
  }
  return false;
}

function validateClip(clip, expectedSenseId, linkedPhrase, loc, diskCtx, errors) {
  if (!clip) return;
  if (!/^[A-Za-z0-9_-]{11}$/.test(clip.videoId)) {
    errors.push(`${loc}: invalid YouTube videoId "${clip.videoId}"`);
  }
  if (!Number.isFinite(clip.lineStart) || !Number.isFinite(clip.lineEnd) || clip.lineEnd <= clip.lineStart) {
    errors.push(`${loc}: invalid clip interval ${clip.lineStart} -> ${clip.lineEnd}`);
  }
  if (!Array.isArray(clip.tokens) || clip.tokens.length === 0) {
    errors.push(`${loc}: embedded clip must include word tokens for interactive subtitles`);
  }
  if (!expectedSenseId) {
    errors.push(`${loc}: embedded clip requires an expected senseId (explicit or via phraseSlug)`);
  } else {
    if (clip.senseId !== expectedSenseId) {
      errors.push(`${loc}: senseId mismatch (expected ${expectedSenseId}, got ${clip.senseId})`);
    }
    if (linkedPhrase && !phraseAllowsSense(linkedPhrase, expectedSenseId)) {
      errors.push(
        `${loc}: expected senseId "${expectedSenseId}" does not match phrase "${linkedPhrase.slug}" (primary=${linkedPhrase.primarySenseId})`,
      );
    }
  }
  if (diskCtx) {
    if (diskCtx.stops.has(clip.clipId)) {
      errors.push(`${loc}: clipId "${clip.clipId}" is stopped in publication/stops.json`);
    }
    const approvedPath = resolve(diskCtx.videoDir, "publication/approved", `${clip.clipId}.json`);
    if (!existsSync(approvedPath)) {
      errors.push(`${loc}: clipId "${clip.clipId}" not found under publication/approved/`);
    } else if (expectedSenseId) {
      const data = JSON.parse(readFileSync(approvedPath, "utf8"));
      const hasOverlappingSense = (data.lines || []).some((l) => {
        const overlaps =
          Number.isFinite(l.s) &&
          Number.isFinite(l.e) &&
          l.e >= clip.lineStart &&
          l.s <= clip.lineEnd;
        if (!overlaps) return false;
        return (l.expressions || []).some(
          (ex) =>
            ex?.identity?.status === "confirmed" &&
            ex?.identity?.expressionId === expectedSenseId,
        );
      });
      if (!hasOverlappingSense) {
        errors.push(
          `${loc}: approved clip "${clip.clipId}" has no confirmed expressionId "${expectedSenseId}" overlapping [${clip.lineStart}, ${clip.lineEnd}]`,
        );
      }
    }
  }
}

export function verifyArticlesQuality(
  articles = LAB_ARTICLES_EN_JA,
  { videoDir = DEFAULT_VIDEO_DIR, allowOffline = false } = {},
) {
  const errors = [];
  const seenSlugs = new Set();
  const seenIntents = new Set();
  const phraseBySlug = new Map(WEB_CORPUS_EN_JA.phrases.map((p) => [p.slug, p]));
  const topicSlugs = new Set(WEB_CORPUS_EN_JA.topics.map((t) => t.slug));
  const compareSlugs = new Set(WEB_CORPUS_EN_JA.compares.map((c) => c.slug));
  const articleSlugs = new Set(articles.map((a) => a.slug));
  const deckIds = new Set(FEATURED_DECKS.map((d) => d.deckId));

  let diskCtx = null;
  const stopsPath = resolve(videoDir, "publication/stops.json");
  const approvedDir = resolve(videoDir, "publication/approved");
  if (existsSync(stopsPath) && existsSync(approvedDir)) {
    const stops = new Set((JSON.parse(readFileSync(stopsPath, "utf8")).stops || []).map((s) => s.clipId));
    diskCtx = { videoDir, stops };
  } else if (!allowOffline) {
    errors.push(
      `Disk video corpus not found at ${videoDir}; publication verification requires publication/stops.json and publication/approved/ (pass --offline for structural-only checks)`,
    );
  }

  for (const a of articles) {
    const loc = `article:${a.slug}`;
    // Gate 1: unique slug & primaryIntentQuery
    if (seenSlugs.has(a.slug)) errors.push(`${loc}: duplicate slug`);
    seenSlugs.add(a.slug);
    const normIntent = String(a.primaryIntentQuery || "").normalize("NFKC").toLowerCase().trim();
    if (!normIntent) errors.push(`${loc}: empty primaryIntentQuery`);
    else if (seenIntents.has(normIntent)) errors.push(`${loc}: duplicate primaryIntentQuery "${normIntent}"`);
    seenIntents.add(normIntent);

    // Gate 2: direct leadAnswer (40-260 chars)
    const leadLen = [...String(a.leadAnswer || "").trim()].length;
    if (leadLen < 40 || leadLen > 260) {
      errors.push(`${loc}: leadAnswer length ${leadLen} outside [40, 260]`);
    }

    // Gate 3: at least one structural block
    if (!a.blocks.some((b) => STRUCTURAL_KINDS.has(b.kind))) {
      errors.push(`${loc}: must include at least one structural analytical block`);
    }

    // Gate 4: clean text without placeholder markers
    const serialized = JSON.stringify(a);
    if (PLACEHOLDER_RE.test(serialized)) {
      errors.push(`${loc}: contains placeholder text (TODO/TBD/FIXME)`);
    }

    // Gate 6: explicit sources & mandatory corpus_methodology for corpus_research
    if (!Array.isArray(a.sources) || a.sources.length === 0) {
      errors.push(`${loc}: must list at least one explicit source`);
    }
    if (a.articleType === "corpus_research") {
      const meth = a.blocks.find((b) => b.kind === "corpus_methodology");
      if (!meth) {
        errors.push(`${loc}: corpus_research article must include a corpus_methodology block`);
      } else if (meth.matchedUtterances > meth.totalLines || meth.matchedClips > meth.totalClips) {
        errors.push(`${loc}: corpus_methodology counts are logically inconsistent`);
      }
    }

    // Gate 9: valid internal links & official deckId
    if (!deckIds.has(a.deckId)) errors.push(`${loc}: unknown official deckId "${a.deckId}"`);
    const links = new Set(a.relatedPhraseSlugs);
    for (const example of a.relatedExamples || []) {
      const target = articles.find(other => other.slug === example.article);
      if (!target || target === a || !target.blocks.some(block =>
        block.kind === "pattern_showcase" && block.items.some(item => item.id === example.id)
      )) {
        errors.push(`${loc}: broken example link ${example.article}#${example.id}`);
      } else {
        links.add(`${example.article}#${example.id}`);
      }
    }
    if (links.size < 2) errors.push(`${loc}: must link at least 2 distinct phrases or examples`);
    for (const ps of a.relatedPhraseSlugs) {
      if (!phraseBySlug.has(ps)) errors.push(`${loc}: broken relatedPhraseSlug "${ps}"`);
    }
    for (const ts of a.relatedTopicSlugs || []) {
      if (!topicSlugs.has(ts)) errors.push(`${loc}: broken relatedTopicSlug "${ts}"`);
    }
    for (const cs of a.relatedCompareSlugs || []) {
      if (!compareSlugs.has(cs)) errors.push(`${loc}: broken relatedCompareSlug "${cs}"`);
    }
    for (const ras of a.relatedArticleSlugs || []) {
      if (!articleSlugs.has(ras)) errors.push(`${loc}: broken relatedArticleSlug "${ras}"`);
    }

    // Gates 5, 7, 8, 10: per-block UsageProfile, clip integrity, senseId alignment, evidence separation
    for (let i = 0; i < a.blocks.length; i++) {
      const b = a.blocks[i];
      if (b.kind === "comparison_matrix" || b.kind === "pattern_showcase") {
        const prefix = b.kind === "comparison_matrix" ? "matrix" : "pattern";
        for (const item of b.items) {
          const itemKey = b.kind === "comparison_matrix" ? item.term : item.id;
          const iLoc = `${loc}:${prefix}:${itemKey}`;
          const linkedPhrase = item.phraseSlug ? phraseBySlug.get(item.phraseSlug) : undefined;
          validateUsage(item.usage, iLoc, errors);
          if (item.phraseSlug && !linkedPhrase) {
            errors.push(`${iLoc}: broken phraseSlug "${item.phraseSlug}"`);
          }
          if (item.clip) {
            const expectedSenseId = item.senseId || linkedPhrase?.primarySenseId;
            validateClip(item.clip, expectedSenseId, linkedPhrase, iLoc, diskCtx, errors);
          }
          if (!item.clip && item.usage.evidence.includes("verified_video")) {
            errors.push(`${iLoc}: claims verified_video evidence without an attached clip`);
          }
          if (item.story && !item.story.turns.some(turn => turn.en === item.term && turn.ja)) {
            errors.push(`${iLoc}: missing translated save target in story`);
          }
          if ((item.story || item.craftedDialogue) && !item.usage.evidence.includes("crafted_dialogue")) {
            errors.push(`${iLoc}: has craftedDialogue without crafted_dialogue evidence flag`);
          }
        }
      } else if (b.kind === "video_spotlight") {
        const sLoc = `${loc}:spotlight:${i}`;
        const linkedPhrase = b.phraseSlug ? phraseBySlug.get(b.phraseSlug) : undefined;
        if (b.usage) validateUsage(b.usage, sLoc, errors);
        if (b.phraseSlug && !linkedPhrase) {
          errors.push(`${sLoc}: broken phraseSlug "${b.phraseSlug}"`);
        }
        const expectedSenseId = b.senseId || linkedPhrase?.primarySenseId;
        for (const clip of b.clips) {
          validateClip(clip, expectedSenseId, linkedPhrase, sLoc, diskCtx, errors);
        }
      }
    }
  }

  return {
    articlesChecked: articles.length,
    diskCorpusVerified: Boolean(diskCtx),
    fullPublicationVerified: Boolean(diskCtx) && errors.length === 0,
    errors,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const allowOffline = process.argv.slice(2).includes("--offline");
  const result = verifyArticlesQuality(LAB_ARTICLES_EN_JA, { allowOffline });
  console.log(JSON.stringify(result, null, 2));
  if (result.errors.length > 0) process.exit(1);
}
