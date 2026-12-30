import type { PhraseClipSample, UsageProfile } from "./corpus-types.ts";

export type LabArticleType =
  | "expression"
  | "comparison"
  | "pragmatics"
  | "culture"
  | "corpus_research"
  | "situational"
  | "interactive";

export type LabCategory =
  | "humor"
  | "spoken_grammar"
  | "pragmatics"
  | "word_formation"
  | "internet_culture"
  | "everyday_life"
  | "tech_english";

export const LAB_CATEGORY_META: Record<
  LabCategory,
  { ja: string; en: string; campaignToken: string; description: string }
> = {
  humor: {
    ja: "笑い・冗談",
    en: "Humor & Sarcasm",
    campaignToken: "seo_humor",
    description: "英語圏の人が会話で笑いを取る構造・ツッコミ・声色の皮肉",
  },
  spoken_grammar: {
    ja: "話し言葉",
    en: "Spoken English",
    campaignToken: "seo_spoken",
    description: "教科書では扱われない省略構文や話し言葉の文法ルール",
  },
  pragmatics: {
    ja: "ニュアンス",
    en: "Nuance & Pragmatics",
    campaignToken: "seo_pragmatics",
    description: "相槌・同意・断り方など、言葉で人間関係の距離を調整する技術",
  },
  word_formation: {
    ja: "造語パターン",
    en: "Word Formation",
    campaignToken: "seo_wordform",
    description: "-ish / -core / -coded など未知のスラングまで推測できる造語規則",
  },
  internet_culture: {
    ja: "ネット・ミーム文化",
    en: "Internet Culture",
    campaignToken: "seo_culture",
    description: "海外SNSやYouTubeコメント欄で共有されている言語文化",
  },
  everyday_life: {
    ja: "海外生活のリアル",
    en: "Everyday English",
    campaignToken: "seo_everyday",
    description: "教科書に載らない日常動作・シェアハウス・現地生活の英語",
  },
  tech_english: {
    ja: "エンジニア・テック英語",
    en: "English in Context",
    campaignToken: "seo_tech",
    description: "コードレビュー・Slack・開発現場のリアルな言い回し",
  },
};

export const LAB_ARTICLE_TYPE_LABELS: Record<LabArticleType, string> = {
  expression: "言い回し",
  comparison: "相づち",
  pragmatics: "笑い・冗談",
  culture: "言語文化・ミーム",
  corpus_research: "独自調査",
  situational: "場面別リアル英語",
  interactive: "声の聞き分け",
};

export type LabArticleSaveTerm = {
  term: string;
  meaning: string;
  slug?: string;
  en: string;
  ja: string;
};

export type LabArticleBlock =
  | {
      kind: "prose";
      id?: string;
      heading?: string;
      paragraphs: string[];
      callout?: {
        tone: "insight" | "caution";
        title: string;
        body: string;
      };
    }
  | {
      kind: "dialogues";
      id: string;
      heading: string;
      scenes: {
        setting?: string;
        lines: { en: string; ja: string }[];
        note?: string;
      }[];
    }
  | {
      kind: "grammar_contrast";
      id?: string;
      heading: string;
      rows: {
        form: string;
        grammarLabel: string;
        nuance: string;
        exampleEn: string;
        exampleJa: string;
      }[];
    }
  | {
      kind: "comparison_matrix";
      id?: string;
      heading: string;
      promptContext: {
        speaker: string;
        en: string;
        ja: string;
      };
      items: {
        term: string;
        phraseSlug?: string;
        senseId?: string;
        role: string;
        warmth: string;
        replyEn: string;
        replyJa: string;
        note: string;
        usage: UsageProfile;
        clip?: PhraseClipSample;
        craftedDialogue?: {
          setupEn?: string;
          setupJa?: string;
          lineEn: string;
          lineJa: string;
        };
      }[];
    }
  | {
      kind: "pattern_showcase";
      intro?: string;
      id?: string;
      heading: string;
      items: {
        id: string;
        patternTitle: string;
        story?: {
          intro?: string;
          turns: { en: string; ja: string; speaker?: string }[];
          alternate?: { en: string; ja: string };
        };
        mechanism: string;
        term: string;
        phraseSlug?: string;
        senseId?: string;
        usage: UsageProfile;
        clip?: PhraseClipSample;
        craftedDialogue?: {
          setupEn?: string;
          setupJa?: string;
          lineEn: string;
          lineJa: string;
        };
        note: string;
      }[];
    }
  | {
      kind: "corpus_methodology";
      id?: string;
      corpusName: string;
      evaluatedAt: string;
      totalClips: number;
      totalLines: number;
      matchedUtterances: number;
      matchedClips: number;
      selectionMethod: string;
      limitations: string;
    }
  | {
      kind: "data_breakdown";
      id?: string;
      heading: string;
      caption: string;
      unit: string;
      rows: {
        label: string;
        value: number;
        displayValue: string;
        sublabel?: string;
      }[];
    }
  | {
      kind: "video_spotlight";
      id?: string;
      heading?: string;
      caption: string;
      targetTerm: string;
      phraseSlug?: string;
      senseId?: string;
      clips: PhraseClipSample[];
      usage?: UsageProfile;
    }
  | {
      kind: "interactive_quiz";
      id?: string;
      quizId: string;
      heading: string;
      description: string;
      questions: {
        promptEn: string;
        contextJa: string;
        question: string;
        options: string[];
        answerIndex: number;
        explanation: string;
        saveTerm?: LabArticleSaveTerm;
      }[];
    };

export type LabArticle = {
  slug: string;
  languagePair: "en-ja";
  articleType: LabArticleType;
  category: LabCategory;
  portfolioTier: "evergreen_practical" | "original_feature" | "cultural_trend";
  title: string;
  seoTitle?: string;
  description: string;
  eyebrow: string;
  opening?: { en: string; ja: string }[];
  leadAnswer: string;
  closing?: string;
  expressionGuide?: {
    scenes: string[];
    alternatives: [scene: string, english: string, japanese: string][];
    note?: string;
  };
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  author: {
    name: string;
    role?: string;
  };
  primaryIntentQuery: string;
  sources: {
    label: string;
    url?: string;
    note?: string;
  }[];
  relatedPhraseSlugs: string[];
  relatedCompareSlugs?: string[];
  relatedTopicSlugs?: string[];
  relatedArticleSlugs?: string[];
  relatedExamples?: { article: string; id: string; term: string; teaser: string }[];
  sourceCredit?: string;
  searchDescription?: string;
  deckId: string;
  featuredTerms?: string[];
  blocks: LabArticleBlock[];
};
