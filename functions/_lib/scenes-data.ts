import type { SupportedLanguage } from "./shared-decks.ts";

export type ScenePhrase = {
  id: string;
  expression: string;
  pronunciation?: string;
  meaning: string;
  register: string;
  nuance: string;
  timestampSeconds: number;
  quote: string;
  quoteTranslation: string;
};

export type SceneGuide = {
  slug: string;
  videoId: string;
  learning: SupportedLanguage;
  native: SupportedLanguage;
  orientation: "landscape" | "portrait";
  startSeconds: number;
  title: string;
  subtitle: string;
  channelName: string;
  sourceTitle: string;
  publishedDate: string;
  linkedDeckId?: string;
  linkedDeckSlugPath?: string;
  phrases: readonly ScenePhrase[];
};

export const SCENE_GUIDES: readonly SceneGuide[] = [
  {
    slug: "bob-job-interview-hire-you",
    videoId: "-AOQl94ZYn8",
    learning: "en",
    native: "ja",
    orientation: "landscape",
    startSeconds: 142,
    title: "英語面接「なぜあなたを採用すべきですか？」の自然な返し方",
    subtitle:
      "Learn English with Bob the Canadian の面接解説から、定番フレーズと「自慢っぽく聞こえない」ニュアンス表現を10個抜粋。",
    channelName: "Learn English with Bob the Canadian",
    sourceTitle: "Job Interview Questions and Answers in English",
    publishedDate: "2026-12-01",
    linkedDeckId: "8c2a2c47-2174-4b60-b689-6c21795315ce",
    linkedDeckSlugPath: "/decks/en-ja/everyday-english-phrases",
    phrases: [
      {
        id: "why-should-we-hire-you",
        expression: "Why should we hire you?",
        pronunciation: "/waɪ ʃʊd wi ˈhaɪər ju/",
        meaning: "なぜ私たちはあなたを採用すべきですか？",
        register: "面接定番",
        nuance: "英語面接で最もよく聞かれる鉄板質問。単なる性格ではなく「会社にどう貢献できるか」を具体的に返すのがポイントです。",
        timestampSeconds: 145,
        quote: "The third question you might be asked in a job interview is, \"Why should we hire you?\"",
        quoteTranslation: "就職面接で聞かれるかもしれない3つ目の質問は「なぜあなたを採用すべきですか？」です。",
      },
      {
        id: "talk-about",
        expression: "talk about",
        pronunciation: "/tɔːk əˈbaʊt/",
        meaning: "〜について話す",
        register: "日常・ビジネス",
        nuance: "discuss よりも自然で会話的。面接でもプレゼンでも「ここが話しどころです」と切り出す時にそのまま使えます。",
        timestampSeconds: 147,
        quote: "This would be a time to talk about the things that make you a good worker.",
        quoteTranslation: "ここは、あなたを良い働き手にしている点について話す機会になります。",
      },
      {
        id: "things-like",
        expression: "things like ...",
        pronunciation: "/θɪŋz laɪk/",
        meaning: "〜のようなこと",
        register: "会話定番",
        nuance: "具体例を挙げるときの万能フレーズ。for example ほど硬くならず、面接で自分の長所を自然に並べるのに便利です。",
        timestampSeconds: 151,
        quote: "You should say things like, \"I am always on time.\"",
        quoteTranslation: "「私はいつも時間を守ります」といったことを言うべきです。",
      },
      {
        id: "on-time",
        expression: "on time",
        pronunciation: "/ɒn taɪm/",
        meaning: "時間通りに（遅刻せず）",
        register: "ビジネス必須",
        nuance: "in time（ギリギリ間に合う）と違い、on time は「予定通りきっちり」。面接で信頼性をアピールするときは必ず on time を使います。",
        timestampSeconds: 151,
        quote: "\"I am always on time\" — hopefully you're always on time.",
        quoteTranslation: "「いつも時間を守ります」— いつも時間通りだと良いですね。",
      },
      {
        id: "efficient-and-organized",
        expression: "efficient and organized",
        pronunciation: "/ɪˈfɪʃənt ənd ˈɔːrɡənaɪzd/",
        meaning: "効率的で、整理整頓ができている（几帳面）",
        register: "面接アピール",
        nuance: "「段取りが良く仕事が早い人」を一言で伝える定番ペア。hard-working だけより実務力がある印象になります。",
        timestampSeconds: 156,
        quote: "\"I am an efficient and organized person.\"",
        quoteTranslation: "「私は効率的で、きちんとした人間です。」",
      },
      {
        id: "solve-problems",
        expression: "solve problems",
        pronunciation: "/sɑːlv ˈprɑːbləmz/",
        meaning: "問題を解決する",
        register: "ビジネス定番",
        nuance: "I like solving problems と動名詞にすると「普段から問題解決が得意・好き」という自然な自己PRになります。",
        timestampSeconds: 159,
        quote: "You should say things like, \"I like solving problems.\"",
        quoteTranslation: "「問題解決が好きです」のようなことを言うべきです。",
      },
      {
        id: "get-things-done",
        expression: "get things done",
        pronunciation: "/ɡet θɪŋz dʌn/",
        meaning: "物事をやり遂げる・片付ける",
        register: "仕事ができる表現",
        nuance: "finish work より「段取りして結果を出す」ニュアンスが強い表現。on time と組み合わせると最強のアピールになります。",
        timestampSeconds: 162,
        quote: "or, \"I like getting things done on time.\"",
        quoteTranslation: "あるいは「物事を期限通りに終わらせるのが好きです」。",
      },
      {
        id: "skills-and-talents",
        expression: "skills and talents",
        pronunciation: "/skɪlz ənd ˈtælənts/",
        meaning: "スキルや才能・持ち味",
        register: "丁寧・解説",
        nuance: "skill（後天的な技術）と talent（生まれ持った強み）をセットにすると、自分の強みを幅広く表現できます。",
        timestampSeconds: 168,
        quote: "Whatever skills and talents you have, this is the question where you should answer those.",
        quoteTranslation: "どんなスキルや才能であれ、それを答えるべきなのがこの質問です。",
      },
      {
        id: "a-little-bit-boastful",
        expression: "a little bit boastful",
        pronunciation: "/ə ˈlɪtəl bɪt ˈboʊstfəl/",
        meaning: "少し自慢っぽく（聞こえる）",
        register: "ニュアンス調整",
        nuance: "boastful は「自慢げな」。面接で強みを言ったあとに「少し自慢みたいですが本当のことです」とクッションを置くときに使えます。",
        timestampSeconds: 184,
        quote: "It sounds a little bit boastful,",
        quoteTranslation: "少し自慢っぽく聞こえるかもしれませんが、",
      },
      {
        id: "pretty-much",
        expression: "pretty much",
        pronunciation: "/ˈprɪti mʌtʃ/",
        meaning: "まさに・ほとんど・だいたい",
        register: "ネイティブ頻出",
        nuance: "カジュアル〜セミフォーマルまで超頻出。\"That pretty much describes me.\" で「それがまさに私です」とスマートに締められます。",
        timestampSeconds: 186,
        quote: "but that pretty much describes me.",
        quoteTranslation: "まさに私という人間そのものを表しています。",
      },
    ],
  },
  {
    slug: "blue-box-janai-yone",
    videoId: "S2aIcL-nfBE",
    learning: "ja",
    native: "en",
    orientation: "portrait",
    startSeconds: 13,
    title: "Blue Box (アオのハコ) Episode 8: Everyday Japanese Nuance Expressions",
    subtitle:
      "7 natural conversational expressions from TMS Anime's official Blue Box clip—learn how casual reasoning, internal monologues, and soft confirmation actually sound.",
    channelName: "TMSアニメ公式チャンネル",
    sourceTitle: "後ろ向きになる人じゃないよね｜アオのショートバコ｜TVアニメ『#アオのハコ』第8話より",
    publishedDate: "2026-12-01",
    phrases: [
      {
        id: "neteru-no-ka",
        expression: "寝てるのか？",
        pronunciation: "neteru no ka?",
        meaning: "Is he asleep?",
        register: "Casual · Male / Monologue",
        nuance: "寝ている is contracted to 寝てる in speech. Adding のか？ makes it an inward wondering question rather than asking directly.",
        timestampSeconds: 13,
        quote: "寝てるのか？",
        quoteTranslation: "Is he asleep?",
      },
      {
        id: "nandashi",
        expression: "〜なんだし",
        pronunciation: "~nan da shi",
        meaning: "since it's the case that… / given that…",
        register: "Casual reasoning",
        nuance: "Cites one obvious reason among others. Often sounds slightly defensive or like trying to soften a situation—avoid using directly toward superiors.",
        timestampSeconds: 19,
        quote: "1年生なんだしとか、",
        quoteTranslation: "Things like \"you're only a first-year,\"",
      },
      {
        id: "toka",
        expression: "〜とか",
        pronunciation: "~toka",
        meaning: "things like… / or something like…",
        register: "Everyday conversational",
        nuance: "Lists non-exhaustive examples softly. Very natural in spoken Japanese to avoid sounding overly rigid.",
        timestampSeconds: 20,
        quote: "シングルスがあるよとか、",
        quoteTranslation: "or \"you've got singles,\"",
      },
      {
        id: "nagusame-wa-chigau",
        expression: "慰めは違う",
        pronunciation: "nagusame wa chigau",
        meaning: "consoling is off the mark / not the right approach",
        register: "Natural phrasing",
        nuance: "違う here does not mean 'different'; in modern Japanese it means 'that's not it / misses the point.'",
        timestampSeconds: 25,
        quote: "そういう慰めは違うんだろうな。",
        quoteTranslation: "That kind of consoling would be off the mark, I guess.",
      },
      {
        id: "ndarou-na",
        expression: "〜んだろうな",
        pronunciation: "~n darou na",
        meaning: "I guess it must be that…",
        register: "Internal monologue",
        nuance: "Softens a conclusion into reflective self-talk. Adding な signals you are musing quietly to yourself.",
        timestampSeconds: 26,
        quote: "そういう慰めは違うんだろうな。",
        quoteTranslation: "That kind of consoling would be off the mark, I guess.",
      },
      {
        id: "sou-da-yo-ne",
        expression: "そうだよね",
        pronunciation: "sou da yo ne",
        meaning: "right, that's true / yeah",
        register: "Casual agreement",
        nuance: "Seeks gentle shared understanding. Very common when reassuring yourself or confirming an emotional point.",
        timestampSeconds: 29,
        quote: "ただ、そうだよね。",
        quoteTranslation: "But... right.",
      },
      {
        id: "ushiromuki-ni-naru-hito-janai-yo-ne",
        expression: "後ろ向きになる人じゃないよね",
        pronunciation: "ushiromuki ni naru hito ja nai yo ne",
        meaning: "He's not the type to get negative, is he?",
        register: "Idiom + soft confirmation",
        nuance: "後ろ向き literally means 'facing backward,' idiomatically meaning pessimistic or discouraged. Ending with じゃないよね checks in warmly.",
        timestampSeconds: 39,
        quote: "後ろ向きになる人じゃないよね。",
        quoteTranslation: "He's not the type to get negative, is he?",
      },
    ],
  },
];

export function findSceneBySlug(slug: string): SceneGuide | null {
  const normalized = slug.toLowerCase();
  return SCENE_GUIDES.find((s) => s.slug === normalized) ?? null;
}
