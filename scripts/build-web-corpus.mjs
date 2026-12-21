import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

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
    genreId: "daily_life",
    title: "日常・暮らしの英語フレーズ",
    description:
      "朝の支度、家事、家族やルームメイトとの何気ないやり取りでそのまま使える英語表現を動画シーン付きでまとめました。",
  },
  {
    slug: "work-career",
    genreId: "work_career",
    title: "仕事・キャリアの英語フレーズ",
    description:
      "面接・会議・オフィスでの雑談まで、職場でそのまま聞こえてくるリアルな英語表現を動画で練習できます。",
  },
  {
    slug: "travel",
    genreId: "travel",
    title: "旅行・移動の英語フレーズ",
    description:
      "空港・ホテル・道案内・観光で役立つ自然な英語フレーズをネイティブの会話スピードで聞き取れます。",
  },
  {
    slug: "food",
    genreId: "food",
    title: "料理・グルメ・飲食の英語フレーズ",
    description:
      "レストラン注文、味の感想、料理手順で頻出の英語表現を実際の調理・食事動画から学べます。",
  },
  {
    slug: "movies-tv",
    genreId: "movies_tv",
    title: "映画・ドラマの英語フレーズ",
    description:
      "リアクション・相槌・感情表現など、ドラマや映画で頻出する生きた口語表現をシーンごと収録。",
  },
  {
    slug: "self-development",
    genreId: "self_development",
    title: "自己啓発・マインドの英語フレーズ",
    description:
      "習慣化・目標達成・モチベーションを語る英語動画から、芯のある言い回しを厳選しました。",
  },
  {
    slug: "interview",
    genreId: "interview",
    title: "インタビュー英語フレーズ",
    description:
      "街頭インタビューや対談でネイティブが自然に挟むつなぎ言葉・意見表明の表現を動画で聴き比べ。",
  },
  {
    slug: "vlog",
    genreId: "vlog",
    title: "Vlog・リアル日常の英語フレーズ",
    description:
      "海外クリエイターのVlogから、教科書には載らない話し言葉やテンポの速い相槌をピックアップ。",
  },
  {
    slug: "podcast",
    genreId: "podcast",
    title: "ポッドキャスト会話の英語フレーズ",
    description:
      "筋道立てて意見やエピソードを話すときに便利な英語チャンク・接続表現を動画クリップ付きで解説。",
  },
  {
    slug: "comedy",
    genreId: "comedy",
    title: "コメディ・ユーモアの英語フレーズ",
    description:
      "ツッコミ・皮肉・大げさな表現など、笑いが生まれる瞬間のニュアンスを実動画で体感できます。",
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

function compactTokens(line, entries) {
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
  const words = form.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length < 2) return false;
  if (words.length > 6) return false;
  if (words.every((w) => STOP_WORDS.has(w))) return false;
  return true;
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

function makeSampleFromLine(clip, line, sceneSlugMap) {
  const lineStart = round2(Math.max(clip.start, Number(line.s) - 0.15));
  const lineEnd = round2(Math.min(clip.end, Number(line.e) + 0.25));
  if (!Number.isFinite(lineStart) || !Number.isFinite(lineEnd) || lineEnd - lineStart < 0.8) {
    return null;
  }
  const en = String(line.text || "").trim();
  const ja = String(line.tr || "").trim();
  if (!en || !ja || en.length > 180) return null;
  if (PROFANITY_RE.test(en)) return null;
  const tokens = compactTokens(line, clip.entries);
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
  if (sceneSlugMap?.has(clip.id)) {
    sample.sceneSlug = sceneSlugMap.get(clip.id);
  }
  return sample;
}

function chooseDiverseSamples(candidates, limit, sceneSlugMap) {
  const sorted = candidates.slice().sort((a, b) => {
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
    const sample = makeSampleFromLine(cand.clip, cand.line, sceneSlugMap);
    if (!sample) continue;
    usedVideos.add(cand.clip.videoId);
    usedClips.add(cand.clip.id);
    picked.push(sample);
  }
  if (picked.length < limit) {
    for (const cand of sorted) {
      if (picked.length >= limit) break;
      if (usedClips.has(cand.clip.id)) continue;
      const sample = makeSampleFromLine(cand.clip, cand.line, sceneSlugMap);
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

  // Index every confirmed expression occurrence across all valid production clips.
  const occurrencesByForm = new Map();
  const validClips = clips.filter(isValidProductionClip);

  for (const clip of validClips) {
    for (const line of clip.lines) {
      if (!Array.isArray(line.expressions) || !line.text || !line.tr) continue;
      if (line.e - line.s < 0.8 || line.text.length > 180) continue;
      if (PROFANITY_RE.test(String(line.text))) continue;

      for (const ex of line.expressions) {
        const ident = ex.identity || {};
        if (ident.status !== "confirmed" || !ident.expressionId) continue;
        const reg = exprById.get(ident.expressionId);
        if (!reg) continue;
        const form = String(reg.form || "").replace(/\s+/g, " ").trim();
        const norm = normalizeForm(form);
        if (!norm) continue;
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
            levels: [],
            occurrences: [],
          };
          occurrencesByForm.set(norm, bucket);
        }
        if (!bucket.gloss && (reg.gloss?.ja || ex.g)) {
          bucket.gloss = String(reg.gloss?.ja || ex.g).trim();
        }
        if (!bucket.enDef && reg.meaning) {
          bucket.enDef = String(reg.meaning).trim();
        }
        bucket.clipIds.add(clip.id);
        bucket.videoIds.add(clip.videoId);
        for (const g of clip.genreIds || []) bucket.genres.add(g);
        if (Number.isInteger(clip.difficulty?.level)) {
          bucket.levels.push(clip.difficulty.level);
        }
        bucket.occurrences.push({ clip, line });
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
    ...legacyCompares.map((l) => l.slug),
    ...legacyTopics.map((l) => l.slug),
    ...legacyGuides.map((l) => l.slug),
    ...CORPUS_TOPIC_HUBS.map((t) => t.slug),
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

  candidates.sort((a, b) => b.score - a.score || a.slug.localeCompare(b.slug));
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

  // Build PhraseEntry[] for the 60 legacy phrase + video lessons.
  const phrases = [];
  for (const l of legacyPhrasesAndVideos) {
    const cleanTerm = l.title.replace(/\s*の意味と使い方｜動画で聞く$/, "").trim();
    const norm = normalizeForm(cleanTerm);
    const bucket = occurrencesByForm.get(norm);
    let clipsForPhrase = bucket
      ? chooseDiverseSamples(bucket.occurrences, maxClipsPerPhrase, sceneSlugMap)
      : [];

    if (l.video && Number.isFinite(l.start) && Number.isFinite(l.end)) {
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
      // Prefer the legacy editorial segment as Scene 1 when unique so editorial quiz aligns.
      const deduped = clipsForPhrase.filter(
        (s) => !(s.videoId === l.video && Math.abs(s.lineStart - l.start) < 2),
      );
      clipsForPhrase = [legacySample, ...deduped].slice(0, maxClipsPerPhrase);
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
    if (l.register) entry.register = l.register;
    if (bucket?.enDef) entry.enDef = bucket.enDef;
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
    const sampleClips = chooseDiverseSamples(item.occurrences, maxClipsPerPhrase, sceneSlugMap);
    if (sampleClips.length === 0) continue;
    const genresList = [...item.genres].slice(0, 3);
    if (genresList.length === 0) genresList.push("daily_life");
    const avgLevel = item.levels.length
      ? Math.max(1, Math.min(5, Math.round(item.levels.reduce((a, b) => a + b, 0) / item.levels.length)))
      : 2;
    const [wrong1, wrong2] = buildDistractors(
      { slug: item.slug, meaning: item.gloss, kind: item.kind },
      distractorPool,
    );
    const primarySample = sampleClips[0];
    const entry = {
      slug: item.slug,
      term: item.form,
      meaning: item.gloss,
      summary: "",
      note: "",
      kind: item.kind,
      level: avgLevel,
      genres: genresList,
      deckId: pickDeckIdForGenres(genresList),
      quiz: [
        `「${primarySample.en}」での ${item.form} は？`,
        item.gloss,
        wrong1,
        wrong2,
      ],
      clips: sampleClips,
    };
    if (item.enDef) entry.enDef = item.enDef;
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

  // Build TopicHubEntry[] combining 5 legacy editorial topics + 10 genre hubs.
  const topics = [];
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
      title: l.title,
      description: l.meaning,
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

  for (const hub of CORPUS_TOPIC_HUBS) {
    const matchingPhrases = phrases
      .filter((p) => p.genres.includes(hub.genreId))
      .sort((a, b) => b.clips.length - a.clips.length || a.level - b.level)
      .slice(0, 48)
      .map((p) => p.slug);
    const matchingScenes = scenes
      .filter((s) => s.genres.includes(hub.genreId))
      .slice(0, 12)
      .map((s) => s.slug);
    if (matchingPhrases.length === 0) continue;
    topics.push({
      slug: hub.slug,
      title: hub.title,
      description: hub.description,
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
