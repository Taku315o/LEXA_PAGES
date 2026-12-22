export type Orientation = "portrait" | "landscape" | "square";

/**
 * Compact word token tuple:
 * [surface, startSec, endSec, gloss, headword, pos, pre?, post?]
 */
export type WebToken = [
  surface: string,
  startSec: number,
  endSec: number,
  gloss: string,
  headword: string,
  pos: string,
  pre?: string,
  post?: string,
];

export type PhraseClipSample = {
  clipId: string;
  sceneSlug?: string;
  videoId: string;
  clipStart: number;
  clipEnd: number;
  lineStart: number;
  lineEnd: number;
  en: string;
  ja: string;
  channel: string;
  sourceTitle: string;
  orientation: Orientation;
  genres: string[];
  level: number;
  tokens: WebToken[];
};

export type PhraseKind =
  | "phrase"
  | "idiom"
  | "phrasal_verb"
  | "collocation"
  | "chunk";

export type PhraseEntry = {
  slug: string;
  term: string;
  meaning: string;
  enDef?: string;
  summary: string;
  note: string;
  kind: PhraseKind;
  register?: string;
  level: number;
  genres: string[];
  deckId: string;
  quiz: [question: string, answer: string, wrong1: string, wrong2?: string];
  clips: PhraseClipSample[];
  extraExamples?: [label: string, en: string, ja: string][];
  legacyKind?: "phrase" | "video";
  legacyGroup?: number;
};

export type CompareEntry = {
  slug: string;
  title: string;
  meaning: string;
  en: string;
  ja: string;
  note: string;
  level: number;
  genres: string[];
  deckId: string;
  quiz: [question: string, answer: string, wrong1: string];
  clips: PhraseClipSample[];
  relatedSlugs: string[];
  extraExamples?: [label: string, en: string, ja: string][];
  legacyGroup?: number;
};

export type TopicHubEntry = {
  slug: string;
  title: string;
  description: string;
  genreId?: string;
  legacyTopic?: {
    en: string;
    ja: string;
    note: string;
    quiz: [question: string, answer: string, wrong1: string];
    extraExamples?: [label: string, en: string, ja: string][];
    deckId: string;
    group: number;
    level: number;
  };
  phraseSlugs: string[];
  sceneSlugs: string[];
};

export type SceneLine = {
  s: number;
  e: number;
  en: string;
  ja: string;
  tokens: WebToken[];
};

export type SceneEntry = {
  slug: string;
  clipId: string;
  videoId: string;
  start: number;
  end: number;
  titleJa: string;
  sourceTitle: string;
  channel: string;
  orientation: Orientation;
  level: number;
  genres: string[];
  deckId: string;
  featuredSlugs: string[];
  lines: SceneLine[];
};

export type GenreMeta = {
  id: string;
  ja: string;
  en: string;
};

export type WebCorpusEnJa = {
  version: number;
  generatedAt: string;
  genres: GenreMeta[];
  phrases: PhraseEntry[];
  compares: CompareEntry[];
  topics: TopicHubEntry[];
  scenes: SceneEntry[];
};
