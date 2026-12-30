import { BLOCKED_PHRASE_EMBEDS } from "./phrase-embed-exclusions.mjs";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  COMEDY_EXCLUDED_TERMS,
  CURATED_SENSE_PROFILES,
  GENERIC_HUB_STOP_TERMS,
  PINNED_EXTRA_FORMS,
  PRAGMATIC_HUMOR_TERMS,
  PRAGMATIC_TOPIC_HUBS,
} from "./curated-senses.mjs";

const DEFAULT_VIDEO_DIR = fileURLToPath(
  new URL("../../LEXA/content/video", import.meta.url),
);
const DEFAULT_OUT_PATH = fileURLToPath(
  new URL("../functions/_lib/corpus-generated.ts", import.meta.url),
);

export const OFFICIAL_DECKS = {
  everyday: "8c2a2c47-2174-4b60-b689-6c21795315ce",
  connectors: "437bc73c-ff7b-4795-a1ac-39ee3b90cfe4",
  work: "298668f5-7cac-4e43-bbb4-51f508394e52",
  dailyLife: "f742da73-a78b-49d0-ab80-deeda22844ba",
  travel: "bf3844de-9bf6-4e26-8597-dfc895ca886f",
  drama: "51ba8c71-7052-44f8-a168-7ca3cd3a3037",
  homeChores: "cb24fbdd-d8be-4173-8665-a8b858ff2de2",
  cooking: "0f485b0a-0bb7-4ea2-b11e-84ee1d609080",
  workplaceQuick: "9bd2d90e-ded7-45ae-911b-da2d53f8fc83",
};

const GROUP_TO_GENRE = [
  "daily_life",
  "work_career",
  "daily_life",
  "travel",
  "movies_tv",
];

const GROUP_TO_DECK = [
  OFFICIAL_DECKS.connectors,
  OFFICIAL_DECKS.work,
  OFFICIAL_DECKS.dailyLife,
  OFFICIAL_DECKS.travel,
  OFFICIAL_DECKS.drama,
];

const DECK_OVERRIDES = new Map();
for (const [id, slugs] of [
  [
    OFFICIAL_DECKS.homeChores,
    "take-a-nap do-laundry get-home roommates recall split-the-bill price-range separate-checks restaurant",
  ],
  [OFFICIAL_DECKS.cooking, "garlic add-in squeeze-out cut-chop-dice"],
  [OFFICIAL_DECKS.workplaceQuick, "quick-question thats-right quick-opening agreement"],
]) {
  for (const slug of slugs.split(" ")) DECK_OVERRIDES.set(slug, id);
}

const GENRE_TO_DECK = {
  work_career: OFFICIAL_DECKS.work,
  travel: OFFICIAL_DECKS.travel,
  food: OFFICIAL_DECKS.cooking,
  movies_tv: OFFICIAL_DECKS.drama,
  comedy: OFFICIAL_DECKS.drama,
  entertainment: OFFICIAL_DECKS.drama,
  daily_life: OFFICIAL_DECKS.dailyLife,
  vlog: OFFICIAL_DECKS.everyday,
  interview: OFFICIAL_DECKS.work,
  podcast: OFFICIAL_DECKS.connectors,
  self_development: OFFICIAL_DECKS.everyday,
  education: OFFICIAL_DECKS.connectors,
  culture_society: OFFICIAL_DECKS.connectors,
  health_sports: OFFICIAL_DECKS.dailyLife,
  science_tech: OFFICIAL_DECKS.work,
  gaming: OFFICIAL_DECKS.drama,
};

const CORPUS_TOPIC_HUBS = [
  {
    slug: "daily-life",
    topicKind: "situational",
    genreId: "daily_life",
    title: "日常・暮らしの英語フレーズ",
    description:
      "朝の支度、家事、家族やルームメイトとの何気ないやり取りでそのまま使える英語表現を動画シーン付きでまとめました。",
  },
  {
    slug: "work-career",
    topicKind: "situational",
    genreId: "work_career",
    title: "仕事・キャリアの英語フレーズ",
    description:
      "面接・会議・オフィスでの雑談まで、職場でそのまま聞こえてくるリアルな英語表現を動画で練習できます。",
  },
  {
    slug: "travel",
    topicKind: "situational",
    genreId: "travel",
    title: "旅行・移動の英語フレーズ",
    description:
      "空港・ホテル・道案内・観光で役立つ自然な英語フレーズをネイティブの会話スピードで聞き取れます。",
  },
  {
    slug: "food",
    topicKind: "situational",
    genreId: "food",
    title: "料理・グルメ・飲食の英語フレーズ",
    description:
      "レストラン注文、味の感想、料理手順で頻出の英語表現を実際の調理・食事動画から学べます。",
  },
  {
    slug: "movies-tv",
    topicKind: "media_genre",
    genreId: "movies_tv",
    title: "映画・ドラマ動画でよく出る英語フレーズ",
    description:
      "映画・ドラマカテゴリの動画で特に出現率が高い口語表現とシーンを集めました。",
  },
  {
    slug: "self-development",
    topicKind: "media_genre",
    genreId: "self_development",
    title: "自己啓発・マインド系動画でよく出る英語",
    description:
      "習慣化・目標達成・モチベーションを語る英語動画で特徴的に使われる言い回しを動画付きで収録。",
  },
  {
    slug: "interview",
    topicKind: "media_genre",
    genreId: "interview",
    title: "インタビュー・対談動画でよく出る英語",
    description:
      "街頭インタビューや対談形式で特に頻出するつなぎ言葉・意見表明の表現を動画で聴き比べ。",
  },
  {
    slug: "vlog",
    topicKind: "media_genre",
    genreId: "vlog",
    title: "Vlog動画でよく出るリアル日常英語",
    description:
      "海外クリエイターのVlogで特徴的に使われる話し言葉やテンポの速い相槌をピックアップ。",
  },
  {
    slug: "podcast",
    topicKind: "media_genre",
    genreId: "podcast",
    title: "ポッドキャスト会話でよく出る英語",
    description:
      "筋道立てて意見やエピソードを話すポッドキャスト動画で頻出する接続表現をクリップ付きで解説。",
  },
  {
    slug: "comedy",
    topicKind: "pragmatic",
    genreId: "comedy",
    title: "ユーモア・ツッコミ・感情リアクションの英語",
    description:
      "単なるコメディ動画の登場語ではなく、会話を盛り上げるリアクション・ツッコミ・誇張・呆れの表現を厳選。動画シーンはコメディ・シットコム形式で実際の掛け合いを確認できます。",
  },
];

const STOP_WORDS = new Set([
  "the", "and", "for", "that", "this", "with", "you", "your", "are", "was", "were",
  "have", "has", "had", "not", "but", "what", "all", "can", "when", "there", "use",
  "how", "said", "she", "him", "her", "his", "they", "them", "from", "will", "would",
  "about", "which", "one", "out", "into", "just", "now", "like", "know", "very",
  "yes", "yeah", "okay", "ok", "hey", "well", "oh", "um", "uh", "actually", "really",
]);

const PROFANITY_RE = /\b(fuck\w*|shit\w*|bitch\w*|asshole\w*|cunt\w*|dick\w*|nigga\w*|nigger\w*|whore\w*|slut\w*|bastard\w*|motherfuck\w*)\b/i;
const EXCLUDED_AUTO_EXPR_RE = /\b(have sex|having sex|had sex|what the hell|damn it|god damn|oh my god|jesus christ|shut up|screw up|piss off|bullshit|badass|kick ass)\b/i;

const LEVEL_MAP = {
  "基礎": 1,
  "標準": 2,
  "応用": 4,
};

const KIND_VALUES = new Set(["phrase", "idiom", "phrasal_verb", "collocation", "chunk"]);

const round2 = (n) => Math.round(Number(n) * 100) / 100;

export function toSlug(raw) {
  return String(raw || "")
    .normalize("NFKC")
    .toLowerCase()
    .replaceAll("’", "")
    .replaceAll("'", "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeForm(raw) {
  return String(raw || "")
    .normalize("NFKC")
    .toLowerCase()
    .replaceAll("’", "'")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeKind(raw) {
  const k = String(raw || "").toLowerCase();
  if (KIND_VALUES.has(k)) return k;
  if (k === "reaction" || k === "connector" || k === "filler") return "chunk";
  return "phrase";
}

export function compactTokens(line, entries) {
  const words = Array.isArray(line?.w) ? line.w : [];
  if (words.length === 0 || words.length > 24) return [];
  return words.map((w) => {
    const entry = w.k && entries ? entries[w.k] : undefined;
    const surface = String(w.t || "").trim();
    const startSec = round2(w.s ?? line.s ?? 0);
    const endSec = round2(w.e ?? w.s ?? line.e ?? startSec + 0.3);
    const gloss = String(w.g || entry?.g || "").trim();
    const rawHeadword = String(entry?.h || (w.k ? String(w.k).split("#")[0] : surface)).trim();
    const headword = rawHeadword.toLowerCase() === surface.toLowerCase() ? "" : rawHeadword;
    const pos = String(entry?.pos || (w.k && String(w.k).includes("#") ? String(w.k).split("#")[1] : "")).toLowerCase();
    const pre = w.pre ? String(w.pre) : "";
    const post = w.post ? String(w.post) : "";
    if (pre || post) {
      return [surface, startSec, endSec, gloss, headword, pos, pre, post];
    }
    return [surface, startSec, endSec, gloss, headword, pos];
  });
}

function pickDeckIdForGenres(genres) {
  for (const g of genres || []) {
    if (GENRE_TO_DECK[g]) return GENRE_TO_DECK[g];
  }
  return OFFICIAL_DECKS.everyday;
}

function isValidYouTubeId(id) {
  return typeof id === "string" && /^[A-Za-z0-9_-]{11}$/.test(id);
}

function isValidProductionClip(clip) {
  if (!clip || clip.madeForKids === true) return false;
  if (!isValidYouTubeId(clip.videoId)) return false;
  if (!Array.isArray(clip.lines) || clip.lines.length === 0) return false;
  if (!Number.isFinite(clip.start) || !Number.isFinite(clip.end) || clip.end <= clip.start) {
    return false;
  }
  return true;
}

function isGoodExpressionForm(form) {
  if (!form || form.length < 3 || form.length > 42) return false;
  if (!/^[a-zA-Z][a-zA-Z0-9' -]*[a-zA-Z0-9]$/.test(form)) return false;
  if (PROFANITY_RE.test(form)) return false;
  if (EXCLUDED_AUTO_EXPR_RE.test(form)) return false;
  const words = form.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length < 2) return false;
  if (words.length > 6) return false;
  if (words.every((w) => STOP_WORDS.has(w))) return false;
  return true;
}

function normalizeGlossCore(raw) {
  return String(raw || "")
    .normalize("NFKC")
    .replace(/[〜～（）()［］[\]、。・,./\s]+/g, "")
    .replace(/(する|した|なる|だ|です|よ|ね|な|を|に|が|は|の|と)$/g, "")
    .toLowerCase();
}

function areGlossesNearDuplicate(a, b) {
  const na = normalizeGlossCore(a);
  const nb = normalizeGlossCore(b);
  if (!na || !nb) return false;
  if (na === nb) return true;
  const shorter = na.length <= nb.length ? na : nb;
  const longer = na.length <= nb.length ? nb : na;
  if (shorter.length >= 2 && longer.startsWith(shorter) && shorter.length / longer.length >= 0.65) {
    return true;
  }
  // Check shared Japanese clause tokens split on punctuation.
  const tokA = new Set(String(a || "").split(/[、,／/・\s]+/).map(normalizeGlossCore).filter((x) => x.length >= 2));
  const tokB = new Set(String(b || "").split(/[、,／/・\s]+/).map(normalizeGlossCore).filter((x) => x.length >= 2));
  if (tokA.size === 0 || tokB.size === 0) return false;
  let shared = 0;
  for (const t of tokA) {
    if (tokB.has(t)) shared++;
  }
  return shared / Math.min(tokA.size, tokB.size) >= 0.8;
}

function glossOverlapScore(gloss, targetMeaning) {
  const gCore = normalizeGlossCore(gloss);
  const mCore = normalizeGlossCore(targetMeaning);
  if (!gCore || !mCore) return 0;
  let score = 0;
  if (gCore === mCore) score += 20;
  if (gCore.includes(mCore) || mCore.includes(gCore)) score += 12;
  const gParts = String(gloss || "").split(/[、,／/・\s]+/).map(normalizeGlossCore).filter((x) => x.length >= 2);
  const mParts = String(targetMeaning || "").split(/[、,／/・\s]+/).map(normalizeGlossCore).filter((x) => x.length >= 2);
  for (const gp of gParts) {
    for (const mp of mParts) {
      if (gp === mp) score += 10;
      else if (gp.includes(mp) || mp.includes(gp)) score += 5;
    }
  }
  return score;
}

function mergeSenseBucketsForForm(senseBuckets) {
  const sorted = [...senseBuckets].sort((a, b) => b.occurrences.length - a.occurrences.length || a.senseId.localeCompare(b.senseId));
  const merged = [];
  for (const bucket of sorted) {
    const existing = merged.find((m) => areGlossesNearDuplicate(m.gloss, bucket.gloss));
    if (existing) {
      for (const occ of bucket.occurrences) existing.occurrences.push(occ);
      for (const cid of bucket.clipIds) existing.clipIds.add(cid);
      for (const vid of bucket.videoIds) existing.videoIds.add(vid);
      for (const g of bucket.genres) existing.genres.add(g);
      existing.sourceSenseIds.add(bucket.senseId);
      if (!existing.enDef && bucket.enDef) existing.enDef = bucket.enDef;
    } else {
      merged.push({
        ...bucket,
        sourceSenseIds: new Set([bucket.senseId]),
        occurrences: bucket.occurrences.slice(),
        clipIds: new Set(bucket.clipIds),
        videoIds: new Set(bucket.videoIds),
        genres: new Set(bucket.genres),
      });
    }
  }
  return merged;
}

function scoreExpressionCandidate(item) {
  const words = item.form.split(/\s+/).length;
  let score = Math.min(item.clipCount, 12) * 10;
  if (item.clipCount >= 3) score += 20;
  score += Math.min(item.videoCount, 8) * 6;
  score += Math.min(item.genres.size, 4) * 5;
  // Sweet spot: 2–4 word conversational expressions rank highest.
  if (words === 2 || words === 3) score += 18;
  else if (words === 4) score += 10;
  if (item.kind === "idiom" || item.kind === "phrasal_verb") score += 14;
  else if (item.kind === "collocation") score += 8;
  if (item.gloss && item.gloss.length >= 2 && item.gloss.length <= 28) score += 8;
  if (item.enDef && item.enDef.length >= 8) score += 4;
  // Penalize sentences/fragments starting with pronouns + trailing prepositions.
  if (/\b(the|a|an|to|of|in|on|at|with|for)$/.test(item.form.toLowerCase()) && words >= 3) {
    score -= 10;
  }
  return score;
}

function makeSampleFromLine(clip, line, sceneSlugMap, extra = {}) {
  const lineStart = round2(Math.max(clip.start, Number(line.s) - 0.15));
  const lineEnd = round2(Math.min(clip.end, Number(line.e) + 0.25));
  if (!Number.isFinite(lineStart) || !Number.isFinite(lineEnd) || lineEnd - lineStart < 0.8) {
    return null;
  }
  const en = String(line.text || "").trim();
  const ja = String(line.tr || "").trim();
  if (!en || !ja || en.length > 180) return null;
  if (PROFANITY_RE.test(en)) return null;
  const tokens = extra.omitTokens ? [] : compactTokens(line, clip.entries);
  const sample = {
    clipId: clip.id,
    videoId: clip.videoId,
    clipStart: round2(clip.start),
    clipEnd: round2(clip.end),
    lineStart,
    lineEnd,
    en,
    ja,
    channel: String(clip.source?.channel || "YouTube"),
    sourceTitle: String(clip.source?.title || "").slice(0, 56),
    orientation:
      clip.orientation === "portrait" || clip.orientation === "square"
        ? clip.orientation
        : "landscape",
    genres: Array.isArray(clip.genreIds) ? clip.genreIds.slice(0, 3) : [],
    level: Number.isInteger(clip.difficulty?.level) ? clip.difficulty.level : 2,
    tokens,
  };
  if (extra.senseId) sample.senseId = extra.senseId;
  if (extra.contextGloss) sample.contextGloss = String(extra.contextGloss).trim();
  if (sceneSlugMap?.has(clip.id)) {
    sample.sceneSlug = sceneSlugMap.get(clip.id);
  }
  return sample;
}

function chooseDiverseSamples(candidates, limit, sceneSlugMap, options = {}) {
  const preferredIds = options.preferredClipIds || [];
  const preferredIndex = new Map(preferredIds.map((id, i) => [id, i]));
  const lineIncludes = options.lineIncludes ? String(options.lineIncludes).toLowerCase() : "";
  const sorted = candidates.filter(c => !options.preview || !BLOCKED_PHRASE_EMBEDS.has(c.clip.videoId)).sort((a, b) => {
    if (lineIncludes) {
      const aMatch = String(a.line.text || "").toLowerCase().includes(lineIncludes) ? 1 : 0;
      const bMatch = String(b.line.text || "").toLowerCase().includes(lineIncludes) ? 1 : 0;
      if (bMatch !== aMatch) return bMatch - aMatch;
    }
    const aPref = preferredIndex.has(a.clip.id) ? preferredIndex.get(a.clip.id) : 999;
    const bPref = preferredIndex.has(b.clip.id) ? preferredIndex.get(b.clip.id) : 999;
    if (aPref !== bPref) return aPref - bPref;
    // Prefer short initial seeks for previews when equivalent examples exist.
    // This is a ranking hint, not a YouTube limit or a filter on the catalog.
    if (options.preview) {
      const early = (line) => Number(line.e <= 45);
      const diff = early(b.line) - early(a.line);
      if (diff) return diff;
    }
    const aHasScene = sceneSlugMap?.has(a.clip.id) ? 1 : 0;
    const bHasScene = sceneSlugMap?.has(b.clip.id) ? 1 : 0;
    if (bHasScene !== aHasScene) return bHasScene - aHasScene;
    const aDur = a.line.e - a.line.s;
    const bDur = b.line.e - b.line.s;
    const aIdeal = aDur >= 2 && aDur <= 7 ? 1 : 0;
    const bIdeal = bDur >= 2 && bDur <= 7 ? 1 : 0;
    if (bIdeal !== aIdeal) return bIdeal - aIdeal;
    const aToks = Array.isArray(a.line.w) ? a.line.w.length : 0;
    const bToks = Array.isArray(b.line.w) ? b.line.w.length : 0;
    return bToks - aToks;
  });

  const picked = [];
  const usedVideos = new Set();
  const usedClips = new Set();

  for (const cand of sorted) {
    if (picked.length >= limit) break;
    if (usedVideos.has(cand.clip.videoId)) continue;
    const sample = makeSampleFromLine(cand.clip, cand.line, sceneSlugMap, {
      senseId: options.senseId || cand.senseId,
      contextGloss: cand.contextGloss,
      omitTokens: options.omitTokens,
    });
    if (!sample) continue;
    usedVideos.add(cand.clip.videoId);
    usedClips.add(cand.clip.id);
    picked.push(sample);
  }
  if (picked.length < limit) {
    for (const cand of sorted) {
      if (picked.length >= limit) break;
      if (usedClips.has(cand.clip.id)) continue;
      const sample = makeSampleFromLine(cand.clip, cand.line, sceneSlugMap, {
        senseId: options.senseId || cand.senseId,
        contextGloss: cand.contextGloss,
        omitTokens: options.omitTokens,
      });
      if (!sample) continue;
      usedClips.add(cand.clip.id);
      picked.push(sample);
    }
  }
  return picked;
}

function buildDistractors(target, pool) {
  const wrong = [];
  const targetClean = target.meaning.trim();
  const hash = [...target.slug].reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) >>> 0, 7);
  const start = pool.length ? hash % pool.length : 0;
  for (let i = 0; i < pool.length && wrong.length < 2; i++) {
    const cand = pool[(start + i * 17) % pool.length];
    const m = cand.meaning.trim();
    if (!m || m === targetClean || wrong.includes(m)) continue;
    if (m.includes(targetClean) || targetClean.includes(m)) continue;
    if (cand.kind === target.kind || wrong.length === 1) {
      wrong.push(m);
    }
  }
  while (wrong.length < 2) {
    wrong.push(wrong.length === 0 ? "まったく逆の意味になる" : "過去の出来事だけを指す");
  }
  return wrong;
}

function synthesizeSummary(term, meaning, enDef, kind, sampleCount) {
  const kindLabel =
    kind === "idiom"
      ? "イディオム"
      : kind === "phrasal_verb"
        ? "句動詞"
        : kind === "collocation"
          ? "頻出コロケーション"
          : "会話表現";
  const defPart = enDef ? `英語のニュアンスは「${enDef}」に近く、` : "";
  const clipPart =
    sampleCount >= 2
      ? `${sampleCount}本のリアルな動画シーンで発音と使い方を聴き比べられます。`
      : "実際の動画シーンで発音と前後の流れを確認できます。";
  return `${term} は「${meaning}」を意味する${kindLabel}です。${defPart}${clipPart}`;
}

function synthesizeNote(term, meaning, enDef, sample) {
  const parts = [];
  if (enDef) {
    parts.push(`直訳ではなく「${enDef}」のイメージで捉えると、会話のスピードでも意味がスッと入ってきます。`);
  } else {
    parts.push(`単語ごとに訳さず「${term}」ひとかたまりで「${meaning}」と覚えるのがコツです。`);
  }
  if (sample) {
    parts.push(
      `動画では「${sample.en}」のように使われており、0.75xスロー再生やループ再生で音のつながり（リンキング）を確認できます。`,
    );
  }
  return parts.join(" ");
}

function makeSceneSlug(clipId) {
  return String(clipId || "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function pickBestScenes(clips, qualifiedForms, limit) {
  const candidates = [];
  for (const clip of clips) {
    const duration = clip.end - clip.start;
    if (duration < 15 || duration > 65) continue;
    const titleJa = String(clip.title?.ja || "").trim();
    if (!titleJa || PROFANITY_RE.test(titleJa)) continue;
    if (clip.lines.length < 4 || clip.lines.length > 24) continue;
    const allClean = clip.lines.every(
      (l) => l.text && l.tr && !PROFANITY_RE.test(String(l.text)),
    );
    if (!allClean) continue;
    const matchedExprs = new Set();
    for (const line of clip.lines) {
      for (const ex of line.expressions || []) {
        const norm = normalizeForm(ex.text || "");
        if (qualifiedForms.has(norm)) matchedExprs.add(norm);
      }
    }
    if (matchedExprs.size < 3) continue;
    const idealDur = duration >= 20 && duration <= 50 ? 12 : 0;
    const score = matchedExprs.size * 10 + idealDur + Math.min(clip.lines.length, 16);
    candidates.push({ clip, matchedCount: matchedExprs.size, score });
  }

  candidates.sort((a, b) => b.score - a.score || a.clip.id.localeCompare(b.clip.id));

  const picked = [];
  const videoCounts = new Map();
  const genreCounts = new Map();
  // Pass 1: maximize diversity across YouTube channels/videos and genres.
  for (const cand of candidates) {
    if (picked.length >= limit) break;
    const vid = cand.clip.videoId;
    if ((videoCounts.get(vid) || 0) >= 1) continue;
    const primaryGenre = cand.clip.genreIds?.[0] || "daily_life";
    if ((genreCounts.get(primaryGenre) || 0) >= 16) continue;
    picked.push(cand.clip);
    videoCounts.set(vid, 1);
    genreCounts.set(primaryGenre, (genreCounts.get(primaryGenre) || 0) + 1);
  }
  // Pass 2: fill remaining slots allowing up to 2 clips per video.
  if (picked.length < limit) {
    const pickedIds = new Set(picked.map((c) => c.id));
    for (const cand of candidates) {
      if (picked.length >= limit) break;
      if (pickedIds.has(cand.clip.id)) continue;
      const vid = cand.clip.videoId;
      if ((videoCounts.get(vid) || 0) >= 2) continue;
      picked.push(cand.clip);
      pickedIds.add(cand.clip.id);
      videoCounts.set(vid, (videoCounts.get(vid) || 0) + 1);
    }
  }
  return picked;
}

export function buildWebCorpus({
  clips,
  expressionRegistry,
  genres,
  legacyLessons,
  extraExamples = {},
  maxExtraPhrases = 450,
  maxScenes = 80,
  maxClipsPerPhrase = 2,
  generatedAt = new Date().toISOString().slice(0, 10),
}) {
  const exprById = new Map();
  for (const item of expressionRegistry || []) {
    if (item && item.status === "active" && item.id) {
      exprById.set(item.id, item);
    }
  }

  // Index every confirmed expression occurrence by Sense ID first, grouped under form.
  const occurrencesByForm = new Map();
  const occurrencesBySense = new Map();
  const validClips = clips.filter(isValidProductionClip);
  const totalGenreClips = new Map();

  for (const clip of validClips) {
    for (const g of clip.genreIds || []) {
      totalGenreClips.set(g, (totalGenreClips.get(g) || 0) + 1);
    }
    for (const line of clip.lines) {
      if (!Array.isArray(line.expressions) || !line.text || !line.tr) continue;
      if (line.e - line.s < 0.8 || line.text.length > 180) continue;
      if (PROFANITY_RE.test(String(line.text))) continue;

      for (const ex of line.expressions) {
        const ident = ex.identity || {};
        if (ident.status !== "confirmed" || !ident.expressionId) continue;
        const reg = exprById.get(ident.expressionId);
        if (!reg) continue;
        const senseId = String(ident.expressionId);
        const contextGloss = String(ex.g || reg.gloss?.ja || "").trim();
        const form = String(reg.form || "").replace(/\s+/g, " ").trim();
        const norm = normalizeForm(form);
        if (!norm) continue;

        let senseBucket = occurrencesBySense.get(senseId);
        if (!senseBucket) {
          senseBucket = {
            senseId,
            form,
            norm,
            kind: normalizeKind(reg.kind),
            gloss: String(reg.gloss?.ja || ex.g || "").trim(),
            enDef: String(reg.meaning || "").trim(),
            clipIds: new Set(),
            videoIds: new Set(),
            genres: new Set(),
            levels: [],
            occurrences: [],
          };
          occurrencesBySense.set(senseId, senseBucket);
        }
        senseBucket.clipIds.add(clip.id);
        senseBucket.videoIds.add(clip.videoId);
        for (const g of clip.genreIds || []) senseBucket.genres.add(g);
        if (Number.isInteger(clip.difficulty?.level)) senseBucket.levels.push(clip.difficulty.level);
        senseBucket.occurrences.push({ clip, line, senseId, contextGloss });

        let bucket = occurrencesByForm.get(norm);
        if (!bucket) {
          bucket = {
            form,
            norm,
            kind: normalizeKind(reg.kind),
            gloss: String(reg.gloss?.ja || ex.g || "").trim(),
            enDef: String(reg.meaning || "").trim(),
            clipIds: new Set(),
            videoIds: new Set(),
            genres: new Set(),
            genreClipCounts: new Map(),
            levels: [],
            occurrences: [],
            senseIds: new Set(),
          };
          occurrencesByForm.set(norm, bucket);
        }
        if (!bucket.gloss && (reg.gloss?.ja || ex.g)) {
          bucket.gloss = String(reg.gloss?.ja || ex.g).trim();
        }
        if (!bucket.enDef && reg.meaning) {
          bucket.enDef = String(reg.meaning).trim();
        }
        const alreadyInClip = bucket.clipIds.has(clip.id);
        bucket.clipIds.add(clip.id);
        bucket.videoIds.add(clip.videoId);
        bucket.senseIds.add(senseId);
        for (const g of clip.genreIds || []) {
          bucket.genres.add(g);
          if (!alreadyInClip) {
            bucket.genreClipCounts.set(g, (bucket.genreClipCounts.get(g) || 0) + 1);
          }
        }
        if (Number.isInteger(clip.difficulty?.level)) {
          bucket.levels.push(clip.difficulty.level);
        }
        bucket.occurrences.push({ clip, line, senseId, contextGloss });
      }
    }
  }

  // Split legacy lessons by kind.
  const legacyPhrasesAndVideos = legacyLessons.filter(
    (l) => l.kind === "phrase" || l.kind === "video",
  );
  const legacyCompares = legacyLessons.filter((l) => l.kind === "compare");
  const legacyTopics = legacyLessons.filter((l) => l.kind === "topic");
  const legacyGuides = legacyLessons.filter((l) => l.kind === "guide");

  const reservedSlugs = new Set([
    "quiz",
    "test",
    "hub",
    "compare",
    "topic",
    "articles",
    ...legacyCompares.map((l) => l.slug),
    ...legacyTopics.map((l) => l.slug),
    ...legacyGuides.map((l) => l.slug),
    ...CORPUS_TOPIC_HUBS.map((t) => t.slug),
    ...PRAGMATIC_TOPIC_HUBS.map((t) => t.slug),
  ]);

  const usedPhraseSlugs = new Set(legacyPhrasesAndVideos.map((l) => l.slug));
  const usedForms = new Set();
  for (const l of legacyPhrasesAndVideos) {
    usedForms.add(normalizeForm(l.title.replace(/\s*の意味と使い方｜動画で聞く$/, "")));
  }

  // Select top multi-scene expressions beyond the legacy 60 lessons.
  const candidates = [];
  for (const bucket of occurrencesByForm.values()) {
    if (!isGoodExpressionForm(bucket.form)) continue;
    if (bucket.clipIds.size < 2) continue;
    if (!bucket.gloss || bucket.gloss.length < 2) continue;
    const slug = toSlug(bucket.form);
    if (!slug || slug.length < 3) continue;
    if (reservedSlugs.has(slug) || usedPhraseSlugs.has(slug) || usedForms.has(bucket.norm)) {
      continue;
    }
    const item = {
      ...bucket,
      slug,
      clipCount: bucket.clipIds.size,
      videoCount: bucket.videoIds.size,
    };
    item.score = scoreExpressionCandidate(item);
    candidates.push(item);
  }

  candidates.sort((a, b) => {
    const aPinned = PINNED_EXTRA_FORMS.has(a.norm) ? 1 : 0;
    const bPinned = PINNED_EXTRA_FORMS.has(b.norm) ? 1 : 0;
    if (bPinned !== aPinned) return bPinned - aPinned;
    return b.score - a.score || a.slug.localeCompare(b.slug);
  });
  const selectedExtras = [];
  const extraSlugSet = new Set();
  for (const cand of candidates) {
    if (selectedExtras.length >= maxExtraPhrases) break;
    if (extraSlugSet.has(cand.slug)) continue;
    extraSlugSet.add(cand.slug);
    usedPhraseSlugs.add(cand.slug);
    selectedExtras.push(cand);
  }

  // Build qualified form -> slug lookup so scenes can link directly to phrases.
  const formToSlug = new Map();
  for (const l of legacyPhrasesAndVideos) {
    const cleanTerm = l.title.replace(/\s*の意味と使い方｜動画で聞く$/, "").trim();
    formToSlug.set(normalizeForm(cleanTerm), l.slug);
  }
  for (const item of selectedExtras) {
    formToSlug.set(item.norm, item.slug);
  }

  // Pick top curated full-scene pages.
  const chosenSceneClips = pickBestScenes(
    validClips,
    new Set(formToSlug.keys()),
    maxScenes,
  );
  const sceneSlugMap = new Map();
  const usedSceneSlugs = new Set();
  for (const clip of chosenSceneClips) {
    let sSlug = makeSceneSlug(clip.id);
    if (!sSlug || usedSceneSlugs.has(sSlug)) {
      sSlug = `${makeSceneSlug(clip.videoId)}-${Math.round(clip.start)}`;
    }
    usedSceneSlugs.add(sSlug);
    sceneSlugMap.set(clip.id, sSlug);
  }

  const scenes = chosenSceneClips.map((clip) => {
    const featuredSet = new Set();
    const lines = clip.lines.map((line) => {
      for (const ex of line.expressions || []) {
        const s = formToSlug.get(normalizeForm(ex.text || ""));
        if (s) featuredSet.add(s);
      }
      return {
        s: round2(line.s),
        e: round2(line.e),
        en: String(line.text || "").trim(),
        ja: String(line.tr || "").trim(),
        tokens: compactTokens(line, clip.entries),
      };
    });
    const genreList = Array.isArray(clip.genreIds) ? clip.genreIds.slice(0, 3) : ["daily_life"];
    return {
      slug: sceneSlugMap.get(clip.id),
      clipId: clip.id,
      videoId: clip.videoId,
      start: round2(clip.start),
      end: round2(clip.end),
      titleJa: String(clip.title?.ja || "").trim(),
      sourceTitle: String(clip.source?.title || "").slice(0, 56),
      channel: String(clip.source?.channel || "YouTube"),
      orientation:
        clip.orientation === "portrait" || clip.orientation === "square"
          ? clip.orientation
          : "landscape",
      level: Number.isInteger(clip.difficulty?.level) ? clip.difficulty.level : 2,
      genres: genreList,
      deckId: pickDeckIdForGenres(genreList),
      featuredSlugs: [...featuredSet].slice(0, 12),
      lines,
    };
  });

  // Helper to resolve curated or auto-merged PhraseSense[] for a phrase entry.
  function buildSensesForEntry(slug, bucket, primarySenseId, sceneSlugMap) {
    const curated = CURATED_SENSE_PROFILES[slug];
    if (curated?.senses?.length) {
      const built = [];
      for (const cs of curated.senses) {
        const lookupId = cs.sourceExpressionId || cs.senseId;
        const senseBucket = occurrencesBySense.get(lookupId);
        let senseClips = [];
        if (senseBucket?.occurrences?.length) {
          let filteredOccs = senseBucket.occurrences;
          if (cs.lineIncludes) {
            const match = filteredOccs.filter((o) =>
              String(o.line.text || "").toLowerCase().includes(cs.lineIncludes.toLowerCase()),
            );
            if (match.length > 0) filteredOccs = match;
          }
          senseClips = chooseDiverseSamples(filteredOccs, cs.preferredClipIds ? 1 : 1, sceneSlugMap, {
            preferredClipIds: cs.preferredClipIds || [],
            lineIncludes: cs.lineIncludes,
            senseId: cs.senseId,
            omitTokens: false,
          });
        }
        const senseObj = {
          senseId: cs.senseId,
          gloss: cs.gloss || senseBucket?.gloss || "",
          clips: senseClips,
        };
        if (cs.enDef || senseBucket?.enDef) senseObj.enDef = cs.enDef || senseBucket.enDef;
        if (cs.roleLabel) senseObj.roleLabel = cs.roleLabel;
        if (cs.note) senseObj.note = cs.note;
        if (cs.usage) senseObj.usage = cs.usage;
        if (senseClips.length === 0 && cs.craftedExample) {
          senseObj.craftedExample = cs.craftedExample;
        }
        built.push(senseObj);
      }
      return built;
    }

    if (!bucket || bucket.senseIds.size <= 1) return undefined;
    const rawBuckets = [...bucket.senseIds]
      .map((sid) => occurrencesBySense.get(sid))
      .filter(Boolean);
    const merged = mergeSenseBucketsForForm(rawBuckets);
    if (merged.length <= 1) return undefined;
    // Put primarySenseId first when present.
    merged.sort((a, b) => {
      const aPrimary = a.sourceSenseIds.has(primarySenseId) ? 1 : 0;
      const bPrimary = b.sourceSenseIds.has(primarySenseId) ? 1 : 0;
      if (bPrimary !== aPrimary) return bPrimary - aPrimary;
      return b.occurrences.length - a.occurrences.length;
    });
    return merged.slice(0, 3).map((mb) => {
      const clips = chooseDiverseSamples(mb.occurrences, 1, sceneSlugMap, {
        senseId: mb.senseId,
        omitTokens: true,
      });
      const out = {
        senseId: mb.senseId,
        gloss: mb.gloss,
        clips,
      };
      if (mb.enDef) out.enDef = mb.enDef;
      return out;
    });
  }

  // Build PhraseEntry[] for the 60 legacy phrase + video lessons.
  const phrases = [];
  for (const l of legacyPhrasesAndVideos) {
    const cleanTerm = l.title.replace(/\s*の意味と使い方｜動画で聞く$/, "").trim();
    const norm = normalizeForm(cleanTerm);
    // The registry indexes the bare form, including "do the laundry".
    const bucket = occurrencesByForm.get(norm) ??
      (l.slug === "do-laundry" ? occurrencesByForm.get("do laundry") : undefined);
    const curated = CURATED_SENSE_PROFILES[l.slug];

    let primarySenseId;
    let primaryOccs = bucket?.occurrences || [];
    if (curated?.primarySenseId && occurrencesBySense.has(curated.primarySenseId)) {
      primarySenseId = curated.primarySenseId;
      primaryOccs = occurrencesBySense.get(curated.primarySenseId).occurrences;
    } else if (bucket && bucket.senseIds.size > 0) {
      const rankedSenses = [...bucket.senseIds]
        .map((sid) => occurrencesBySense.get(sid))
        .filter(Boolean)
        .sort((a, b) => {
          const scoreDiff =
            glossOverlapScore(b.gloss, l.meaning) -
            glossOverlapScore(a.gloss, l.meaning);
          if (scoreDiff !== 0) return scoreDiff;
          return b.occurrences.length - a.occurrences.length;
        });
      if (rankedSenses[0]) {
        primarySenseId = rankedSenses[0].senseId;
        primaryOccs = rankedSenses[0].occurrences;
      }
    }

    let clipsForPhrase = primaryOccs.length
      ? chooseDiverseSamples(primaryOccs, maxClipsPerPhrase, sceneSlugMap, {
          preferredClipIds: curated?.preferredHeroClipIds || [], preview: true,
          senseId: primarySenseId,
        })
      : [];

    if (l.video && !BLOCKED_PHRASE_EMBEDS.has(l.video) && Number.isFinite(l.start) && Number.isFinite(l.end)) {
      const legacySample = {
        clipId: `legacy-${l.slug}`,
        videoId: l.video,
        clipStart: l.start,
        clipEnd: l.end,
        lineStart: l.start,
        lineEnd: l.end,
        en: l.en,
        ja: l.ja,
        channel: "YouTube",
        sourceTitle: cleanTerm,
        orientation: "landscape",
        genres: [GROUP_TO_GENRE[l.group] || "daily_life"],
        level: LEVEL_MAP[l.level] || 2,
        tokens: [],
      };
      if (primarySenseId) legacySample.senseId = primarySenseId;
      // Prefer the legacy editorial segment as Scene 1 when unique so editorial quiz aligns.
      const deduped = clipsForPhrase.filter(
        (s) => !(s.videoId === l.video && Math.abs(s.lineStart - l.start) < 2),
      );
      clipsForPhrase = [legacySample, ...deduped].slice(0, maxClipsPerPhrase);
    }

    // Both original TV excerpts prohibit embedding. Use the work-shift
    // example in Bob's public lesson, with its own caption and time bounds.
    if (l.slug === "cover-for" && !clipsForPhrase.length && !BLOCKED_PHRASE_EMBEDS.has("W5h9WivC9vk")) {
      clipsForPhrase.push({
        clipId: "legacy-cover-for-work", videoId: "W5h9WivC9vk",
        clipStart: 33.7, clipEnd: 38.7, lineStart: 33.7, lineEnd: 38.7,
        en: 'My boss will come and say, "Hey, can you cover for Joe today because he’s out sick?"',
        ja: "上司が来て「ジョーが病欠だから、今日代わってくれる？」って言うんです。",
        channel: "Bob the Canadian", sourceTitle: "Learn the English Phrases TO COVER FOR and COVER TO COVER",
        orientation: "landscape", genres: ["work_career"], level: 2, tokens: [],
      });
    }
    const deckId = l.deck || DECK_OVERRIDES.get(l.slug) || GROUP_TO_DECK[l.group] || OFFICIAL_DECKS.everyday;
    const genreSet = new Set([GROUP_TO_GENRE[l.group] || "daily_life"]);
    for (const c of clipsForPhrase) {
      for (const g of c.genres || []) genreSet.add(g);
    }
    const quiz = l.check
      ? [l.check[0], l.check[1], l.check[2]]
      : [
          `${l.en} の中での「${cleanTerm}」の意味は？`,
          l.meaning,
          l.wrong[0],
          l.wrong[1],
        ];

    const senses = buildSensesForEntry(l.slug, bucket, primarySenseId, sceneSlugMap);
    const entry = {
      slug: l.slug,
      term: l.kind === "video" && !l.deck ? l.title : cleanTerm,
      meaning: l.meaning,
      summary: l.meaning,
      note: l.note,
      kind: normalizeKind(bucket?.kind || "phrase"),
      level: LEVEL_MAP[l.level] || 2,
      genres: [...genreSet].slice(0, 3),
      deckId,
      quiz,
      clips: clipsForPhrase,
      legacyKind: l.kind,
      legacyGroup: l.group,
    };
    if (primarySenseId) entry.primarySenseId = primarySenseId;
    if (senses?.length) entry.senses = senses;
    if (curated?.usage) entry.usage = curated.usage;
    if (curated?.pragmaticTags) entry.pragmaticTags = curated.pragmaticTags;
    if (l.register) entry.register = l.register;
    const primaryEnDef =
      (primarySenseId ? occurrencesBySense.get(primarySenseId)?.enDef : undefined) || bucket?.enDef;
    if (primaryEnDef) entry.enDef = primaryEnDef;
    if (extraExamples[l.slug]) entry.extraExamples = extraExamples[l.slug];
    phrases.push(entry);
  }

  // Build PhraseEntry[] for top multi-scene corpus expressions.
  const distractorPool = selectedExtras.map((e) => ({
    slug: e.slug,
    meaning: e.gloss,
    kind: e.kind,
  }));

  for (const item of selectedExtras) {
    const curated = CURATED_SENSE_PROFILES[item.slug];
    let primarySenseId;
    let primaryOccs = item.occurrences;
    if (curated?.primarySenseId && occurrencesBySense.has(curated.primarySenseId)) {
      primarySenseId = curated.primarySenseId;
      primaryOccs = occurrencesBySense.get(curated.primarySenseId).occurrences;
    } else if (item.senseIds?.size > 0) {
      const merged = mergeSenseBucketsForForm(
        [...item.senseIds].map((sid) => occurrencesBySense.get(sid)).filter(Boolean),
      );
      if (merged[0]) {
        primarySenseId = merged[0].senseId;
        primaryOccs = merged[0].occurrences;
      }
    }

    const sampleClips = chooseDiverseSamples(primaryOccs, maxClipsPerPhrase, sceneSlugMap, {
      preferredClipIds: curated?.preferredHeroClipIds || [], preview: true,
      senseId: primarySenseId,
    });
    // The approved line is untagged in the expression index. Both tagged
    // TV examples return error 150. Keep publication stops authoritative.
    if (!sampleClips.length && item.slug === "put-down") {
      const clip = validClips.find(c => c.id === "en-ZU07D4LMEYM-05");
      const line = clip?.lines.find(l => l.id === "l747" && /put it down/i.test(l.text));
      if (line && !BLOCKED_PHRASE_EMBEDS.has(clip.videoId)) {
        const sample = makeSampleFromLine(clip, line, sceneSlugMap, { senseId: primarySenseId });
        if (sample) sampleClips.push(sample);
      }
    }
    if (sampleClips.length === 0) continue;
    const primarySenseBucket = primarySenseId ? occurrencesBySense.get(primarySenseId) : null;
    const meaningGloss = primarySenseBucket?.gloss || item.gloss;
    const enDef = primarySenseBucket?.enDef || item.enDef;

    const genresList = [...item.genres].slice(0, 3);
    if (genresList.length === 0) genresList.push("daily_life");
    const avgLevel = item.levels.length
      ? Math.max(1, Math.min(5, Math.round(item.levels.reduce((a, b) => a + b, 0) / item.levels.length)))
      : 2;
    const [wrong1, wrong2] = buildDistractors(
      { slug: item.slug, meaning: meaningGloss, kind: item.kind },
      distractorPool,
    );
    const primarySample = sampleClips[0];
    const senses = buildSensesForEntry(item.slug, item, primarySenseId, sceneSlugMap);
    const entry = {
      slug: item.slug,
      term: item.form,
      meaning: meaningGloss,
      summary: "",
      note: "",
      kind: item.kind,
      level: avgLevel,
      genres: genresList,
      deckId: pickDeckIdForGenres(genresList),
      quiz: [
        `「${primarySample.en}」での ${item.form} は？`,
        meaningGloss,
        wrong1,
        wrong2,
      ],
      clips: sampleClips,
    };
    if (primarySenseId) entry.primarySenseId = primarySenseId;
    if (senses?.length) entry.senses = senses;
    if (curated?.usage) entry.usage = curated.usage;
    if (curated?.pragmaticTags) entry.pragmaticTags = curated.pragmaticTags;
    if (enDef) entry.enDef = enDef;
    phrases.push(entry);
  }

  // Build CompareEntry[] for all 10 legacy compare lessons.
  const phraseSlugSet = new Set(phrases.map((p) => p.slug));
  const compares = legacyCompares.map((l) => {
    const matchedTerms = [...occurrencesByForm.keys()].filter((norm) => {
      if (norm.length < 4) return false;
      const re = new RegExp(`\\b${norm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
      return re.test(l.title);
    });
    const compareClips = [];
    const seenVids = new Set();
    for (const norm of matchedTerms.slice(0, 2)) {
      const bucket = occurrencesByForm.get(norm);
      if (!bucket) continue;
      for (const s of chooseDiverseSamples(bucket.occurrences, 1, sceneSlugMap)) {
        if (seenVids.has(s.videoId)) continue;
        seenVids.add(s.videoId);
        compareClips.push(s);
      }
    }
    const relatedSlugs = [];
    for (const norm of matchedTerms) {
      const s = formToSlug.get(norm);
      if (s && phraseSlugSet.has(s) && !relatedSlugs.includes(s)) relatedSlugs.push(s);
    }
    for (const p of phrases) {
      if (relatedSlugs.length >= 6) break;
      if (p.legacyGroup === l.group && !relatedSlugs.includes(p.slug)) relatedSlugs.push(p.slug);
    }
    const item = {
      slug: l.slug,
      title: l.title,
      meaning: l.meaning,
      en: l.en,
      ja: l.ja,
      note: l.note,
      level: LEVEL_MAP[l.level] || 2,
      genres: [GROUP_TO_GENRE[l.group] || "daily_life"],
      deckId: DECK_OVERRIDES.get(l.slug) || GROUP_TO_DECK[l.group] || OFFICIAL_DECKS.everyday,
      quiz: [l.check[0], l.check[1], l.check[2]],
      clips: compareClips.slice(0, 2),
      relatedSlugs,
      legacyGroup: l.group,
    };
    if (extraExamples[l.slug]) item.extraExamples = extraExamples[l.slug];
    return item;
  });

  // Build TopicHubEntry[] separating pragmatic, situational, and media_genre hubs.
  const totalValidClips = Math.max(1, validClips.length);
  const topics = [];
  const legacyTopicKinds = {
    conversation: "pragmatic",
    "job-interview": "situational",
    roommates: "situational",
    restaurant: "situational",
    apology: "situational",
  };
  for (const l of legacyTopics) {
    const relatedPhraseSlugs = phrases
      .filter((p) => p.legacyGroup === l.group)
      .slice(0, 24)
      .map((p) => p.slug);
    const groupGenre = GROUP_TO_GENRE[l.group] || "daily_life";
    const relatedSceneSlugs = scenes
      .filter((s) => s.genres.includes(groupGenre))
      .slice(0, 6)
      .map((s) => s.slug);
    topics.push({
      slug: l.slug,
      title: l.slug === "conversation" ? "英会話のつなぎ言葉・言い直し・フィラー" : l.title,
      description: l.meaning,
      topicKind: legacyTopicKinds[l.slug] || "situational",
      genreId: groupGenre,
      legacyTopic: {
        en: l.en,
        ja: l.ja,
        note: l.note,
        quiz: [l.check[0], l.check[1], l.check[2]],
        extraExamples: extraExamples[l.slug],
        deckId: DECK_OVERRIDES.get(l.slug) || GROUP_TO_DECK[l.group] || OFFICIAL_DECKS.everyday,
        group: l.group,
        level: LEVEL_MAP[l.level] || 2,
      },
      phraseSlugs: relatedPhraseSlugs,
      sceneSlugs: relatedSceneSlugs,
    });
  }

  // Add curated pragmatic search-intent hubs.
  const phraseBySlugMap = new Map(phrases.map((p) => [p.slug, p]));
  for (const hub of PRAGMATIC_TOPIC_HUBS) {
    const pickedSlugs = hub.preferredSlugs.filter((s) => phraseBySlugMap.has(s));
    if (pickedSlugs.length === 0) continue;
    const matchingScenes = scenes
      .filter((s) => s.genres.includes(hub.genreId))
      .slice(0, 6)
      .map((s) => s.slug);
    topics.push({
      slug: hub.slug,
      title: hub.title,
      description: hub.description,
      topicKind: hub.topicKind,
      genreId: hub.genreId,
      phraseSlugs: pickedSlugs,
      sceneSlugs: matchingScenes,
    });
  }

  function genreLiftScore(p, genreId) {
    const bucket = occurrencesByForm.get(normalizeForm(p.term));
    const gTotal = totalGenreClips.get(genreId) || 0;
    if (!bucket || gTotal === 0) return p.genres.includes(genreId) ? 1 : 0;
    const gHits = bucket.genreClipCounts.get(genreId) || 0;
    if (gHits === 0) return 0;
    const globalRate = Math.max(1, bucket.clipIds.size) / totalValidClips;
    const genreRate = gHits / gTotal;
    const lift = genreRate / globalRate;
    // Reward expressions appearing in multiple clips of the genre AND overrepresented there.
    return lift * Math.log2(gHits + 1.5);
  }

  for (const hub of CORPUS_TOPIC_HUBS) {
    let matchingPhrases = [];
    if (hub.slug === "comedy") {
      // Strictly curate pragmatic humor/reaction expressions; never dump generic comedy-video vocab.
      matchingPhrases = phrases
        .filter((p) => {
          const normTerm = normalizeForm(p.term);
          if (COMEDY_EXCLUDED_TERMS.has(normTerm)) return false;
          if (PRAGMATIC_HUMOR_TERMS.has(normTerm)) return true;
          if (p.pragmaticTags?.some((t) => t === "humor_reaction" || t === "tone_sensitive")) return true;
          if (p.kind === "chunk" && p.genres.includes("comedy")) return true;
          return false;
        })
        .sort((a, b) => {
          const aCurated = PRAGMATIC_HUMOR_TERMS.has(normalizeForm(a.term)) ? 1 : 0;
          const bCurated = PRAGMATIC_HUMOR_TERMS.has(normalizeForm(b.term)) ? 1 : 0;
          if (bCurated !== aCurated) return bCurated - aCurated;
          return b.clips.length - a.clips.length || a.level - b.level;
        })
        .slice(0, 36)
        .map((p) => p.slug);
    } else {
      matchingPhrases = phrases
        .filter((p) => {
          const normTerm = normalizeForm(p.term);
          if (GENERIC_HUB_STOP_TERMS.has(normTerm)) return false;
          return p.genres.includes(hub.genreId);
        })
        .sort((a, b) => {
          const diff = genreLiftScore(b, hub.genreId) - genreLiftScore(a, hub.genreId);
          if (Math.abs(diff) > 0.05) return diff;
          return b.clips.length - a.clips.length || a.level - b.level;
        })
        .slice(0, 48)
        .map((p) => p.slug);
    }
    const matchingScenes = scenes
      .filter((s) => s.genres.includes(hub.genreId))
      .slice(0, 12)
      .map((s) => s.slug);
    if (matchingPhrases.length === 0) continue;
    topics.push({
      slug: hub.slug,
      title: hub.title,
      description: hub.description,
      topicKind: hub.topicKind,
      genreId: hub.genreId,
      phraseSlugs: matchingPhrases,
      sceneSlugs: matchingScenes,
    });
  }

  const genreMeta = (genres || [])
    .filter((g) => g.discoverable !== false)
    .map((g) => ({
      id: g.id,
      ja: g.displayNames?.ja || g.id,
      en: g.displayNames?.en || g.id,
    }));

  return {
    version: 1,
    generatedAt,
    genres: genreMeta,
    phrases,
    compares,
    topics,
    scenes,
  };
}

function loadFromDisk(videoDir) {
  const stopsPath = resolve(videoDir, "publication/stops.json");
  const invPath = resolve(videoDir, "publication/automatic-inventory-production.json");
  const exprPath = resolve(videoDir, "registry/expressions.json");
  const genresPath = resolve(videoDir, "genres.json");

  if (!existsSync(invPath) || !existsSync(exprPath)) {
    throw new Error(`Missing LEXA video corpus files under ${videoDir}`);
  }

  const stops = existsSync(stopsPath)
    ? new Set((JSON.parse(readFileSync(stopsPath, "utf8")).stops || []).map((s) => s.clipId))
    : new Set();

  const inv = JSON.parse(readFileSync(invPath, "utf8"));
  const entries = inv.catalogs?.at(-1)?.entries || [];
  const prodClipIds = [
    ...new Set(entries.map((e) => (Array.isArray(e) ? e[0] : e.clipId)).filter(Boolean)),
  ].sort();

  const clips = [];
  for (const cid of prodClipIds) {
    if (stops.has(cid)) continue;
    const clipPath = resolve(videoDir, "publication/approved", `${cid}.json`);
    if (!existsSync(clipPath)) continue;
    const clip = JSON.parse(readFileSync(clipPath, "utf8"));
    clips.push(clip);
  }

  const expressionRegistry = JSON.parse(readFileSync(exprPath, "utf8")).expressions || [];
  const genres = existsSync(genresPath)
    ? JSON.parse(readFileSync(genresPath, "utf8")).genres || []
    : [];

  return { clips, expressionRegistry, genres, stoppedCount: stops.size, prodCount: prodClipIds.length };
}

function serializeCorpusModule(corpus) {
  return `// Generated by scripts/build-web-corpus.mjs. Do not edit by hand.
import type { WebCorpusEnJa } from "./corpus-types.ts";

export const WEB_CORPUS_EN_JA: WebCorpusEnJa = ${JSON.stringify(corpus)};
`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  let videoDir = DEFAULT_VIDEO_DIR;
  let outPath = DEFAULT_OUT_PATH;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--lexa-video-dir" && args[i + 1]) videoDir = resolve(args[++i]);
    if (args[i] === "--out" && args[i + 1]) outPath = resolve(args[++i]);
  }

  const { lessons } = await import("../functions/_lib/lessons.ts");
  const { extraExamples } = await import("../functions/_lib/lesson-examples.ts");
  const disk = loadFromDisk(videoDir);
  const corpus = buildWebCorpus({
    clips: disk.clips,
    expressionRegistry: disk.expressionRegistry,
    genres: disk.genres,
    legacyLessons: lessons,
    extraExamples,
    maxExtraPhrases: 450,
    maxScenes: 72,
    maxClipsPerPhrase: 2,
  });

  const code = serializeCorpusModule(corpus);
  writeFileSync(outPath, code, "utf8");
  const kb = (Buffer.byteLength(code, "utf8") / 1024).toFixed(1);
  console.log(
    JSON.stringify({
      prodClips: disk.prodCount,
      stoppedExcluded: disk.stoppedCount,
      loadedNonStoppedClips: disk.clips.length,
      phrases: corpus.phrases.length,
      compares: corpus.compares.length,
      topics: corpus.topics.length,
      scenes: corpus.scenes.length,
      sizeKB: Number(kb),
      outPath,
    }),
  );
}
