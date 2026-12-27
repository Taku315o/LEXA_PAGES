import assert from "node:assert/strict";
import test from "node:test";
import { buildWebCorpus, toSlug } from "./build-web-corpus.mjs";

function makeClip(id, videoId, opts = {}) {
  return {
    v: 1,
    id,
    videoId,
    learningLanguage: "en",
    nativeLanguage: "ja",
    orientation: opts.orientation ?? "landscape",
    start: 10,
    end: 40,
    madeForKids: opts.madeForKids ?? false,
    title: { ja: opts.titleJa ?? `テスト動画 ${id}` },
    source: { channel: "TestChannel", title: `Source ${id}` },
    genreIds: opts.genres ?? ["daily_life"],
    difficulty: { level: opts.level ?? 2 },
    entries: {
      "figure#VERB": { h: "figure", pos: "verb", g: "分かる", lv: 2 },
      "out#ADV": { h: "out", pos: "adv", g: "外へ", lv: 1 },
    },
    lines: opts.lines ?? [
      {
        s: 11,
        e: 14,
        text: "I need to figure out the answer.",
        tr: "答えを見つける必要がある。",
        w: [
          { t: "figure", s: 11.5, e: 11.9, k: "figure#VERB", g: "分かる" },
          { t: "out", s: 11.9, e: 12.1, k: "out#ADV", g: "外へ" },
        ],
        expressions: [
          {
            id: "x1",
            text: "figure out",
            g: "理解する・見つける",
            identity: { status: "confirmed", expressionId: "en.x.figure_out.1" },
          },
          {
            id: "x2",
            text: "make sense",
            g: "納得がいく",
            identity: { status: "confirmed", expressionId: "en.x.make_sense.1" },
          },
          {
            id: "x3",
            text: "pretty much",
            g: "だいたい",
            identity: { status: "confirmed", expressionId: "en.x.pretty_much.1" },
          },
        ],
      },
    ],
  };
}

test("buildWebCorpus excludes madeForKids clips and requires >=2 clips for new expressions", () => {
  const exprs = [
    { id: "en.x.figure_out.1", form: "figure out", kind: "phrasal_verb", gloss: { ja: "理解する・見つける" }, meaning: "understand or solve", status: "active" },
    { id: "en.x.make_sense.1", form: "make sense", kind: "phrase", gloss: { ja: "納得がいく" }, meaning: "be logical", status: "active" },
    { id: "en.x.pretty_much.1", form: "pretty much", kind: "phrase", gloss: { ja: "だいたい" }, meaning: "mostly", status: "active" },
    { id: "en.x.one_off.1", form: "one off phrase", kind: "phrase", gloss: { ja: "一度きり" }, meaning: "appears once", status: "active" },
  ];
  const clips = [
    makeClip("en-clip1", "abcdefghijk"),
    makeClip("en-clip2", "lmnopqrstuv"),
    makeClip("en-kids", "zzzzzzzzzzz", { madeForKids: true }),
    {
      ...makeClip("en-single", "11111111111"),
      lines: [
        {
          s: 12,
          e: 15,
          text: "That is a one off phrase here.",
          tr: "これは一度きりの表現です。",
          w: [],
          expressions: [
            { id: "x9", text: "one off phrase", g: "一度きり", identity: { status: "confirmed", expressionId: "en.x.one_off.1" } },
          ],
        },
      ],
    },
  ];
  const legacyLessons = [
    {
      slug: "you-know",
      title: "you know",
      meaning: "ほら、あのね",
      en: "It was, you know, awkward.",
      ja: "ほら、気まずかった。",
      note: "注記",
      group: 0,
      kind: "phrase",
      wrong: ["知っている", "教えて"],
      level: "標準",
    },
    {
      slug: "guess-think",
      title: "I guess と I think の違い",
      meaning: "使い分け",
      en: "I guess. / I think.",
      ja: "まあね／そう思う",
      note: "注記",
      group: 0,
      kind: "compare",
      check: ["控えめなのは？", "I guess", "I think"],
      level: "標準",
    },
    {
      slug: "conversation",
      title: "会話のつなぎ言葉",
      meaning: "説明",
      en: "I mean.",
      ja: "つまり。",
      note: "注記",
      group: 0,
      kind: "topic",
      check: ["言い直すのは？", "I mean", "On top"],
      level: "標準",
    },
  ];

  const corpus = buildWebCorpus({
    clips,
    expressionRegistry: exprs,
    genres: [{ id: "daily_life", displayNames: { ja: "日常", en: "Daily" }, discoverable: true }],
    legacyLessons,
    maxExtraPhrases: 50,
    maxScenes: 10,
  });

  const slugs = corpus.phrases.map((p) => p.slug);
  assert.ok(slugs.includes("you-know"));
  assert.ok(slugs.includes("figure-out"));
  assert.ok(!slugs.includes("one-off-phrase"));

  const fig = corpus.phrases.find((p) => p.slug === "figure-out");
  assert.ok(fig);
  assert.equal(fig.clips.length, 2);
  assert.ok(fig.clips.every((c) => c.videoId !== "zzzzzzzzzzz"));
  assert.equal(corpus.compares.length, 1);
  assert.ok(corpus.topics.some((t) => t.slug === "conversation"));
});

test("toSlug strips apostrophes and normalizes punctuation cleanly", () => {
  assert.equal(toSlug("I'm pretty sure"), "im-pretty-sure");
  assert.equal(toSlug("it’s up to you!"), "its-up-to-you");
});

test("buildWebCorpus filters excluded auto expressions and separates senses by expressionId", () => {
  const exprs = [
    { id: "en.x.come_on.1", form: "come on", kind: "phrase", gloss: { ja: "おいおい、勘弁してよ" }, meaning: "protest", status: "active" },
    { id: "en.x.come_on.6", form: "come on", kind: "phrase", gloss: { ja: "さあ、行こう" }, meaning: "hurry up", status: "active" },
    { id: "en.x.have_sex.1", form: "have sex", kind: "phrase", gloss: { ja: "セックスをする" }, meaning: "have sex", status: "active" },
  ];
  const clips = [
    makeClip("en-p1", "aaaaaaaaaaa", {
      lines: [
        {
          s: 11,
          e: 13.5,
          text: "Oh, come on, guys.",
          tr: "おいおい、みんな。",
          w: [],
          expressions: [{ id: "x1", text: "come on", g: "おいおい", identity: { status: "confirmed", expressionId: "en.x.come_on.1" } }],
        },
        {
          s: 14,
          e: 16.5,
          text: "They have sex there.",
          tr: "不適切表現。",
          w: [],
          expressions: [{ id: "x2", text: "have sex", g: "不適切", identity: { status: "confirmed", expressionId: "en.x.have_sex.1" } }],
        },
      ],
    }),
    makeClip("en-p2", "bbbbbbbbbbb", {
      lines: [
        {
          s: 11,
          e: 13.5,
          text: "Come on, let's sit down.",
          tr: "さあ、座りましょう。",
          w: [],
          expressions: [{ id: "x3", text: "come on", g: "さあ", identity: { status: "confirmed", expressionId: "en.x.come_on.6" } }],
        },
        {
          s: 14,
          e: 16.5,
          text: "They have sex twice.",
          tr: "不適切表現2。",
          w: [],
          expressions: [{ id: "x4", text: "have sex", g: "不適切", identity: { status: "confirmed", expressionId: "en.x.have_sex.1" } }],
        },
      ],
    }),
  ];
  const corpus = buildWebCorpus({
    clips,
    expressionRegistry: exprs,
    genres: [{ id: "comedy", displayNames: { ja: "コメディ", en: "Comedy" }, discoverable: true }],
    legacyLessons: [
      {
        slug: "come-on",
        title: "Come on",
        meaning: "勘弁してよ",
        en: "Oh, come on!",
        ja: "勘弁してよ！",
        note: "不満や抗議",
        group: 4,
        kind: "phrase",
        wrong: ["よくやった", "お先にどうぞ"],
        level: "標準",
      },
    ],
    maxExtraPhrases: 50,
    maxScenes: 10,
  });

  const slugs = corpus.phrases.map((p) => p.slug);
  assert.ok(!slugs.includes("have-sex"), "have-sex must be excluded from auto phrases");
  const comeOn = corpus.phrases.find((p) => p.slug === "come-on");
  assert.ok(comeOn);
  assert.equal(comeOn.primarySenseId, "en.x.come_on.1");
  assert.ok(comeOn.clips.every((c) => c.senseId === "en.x.come_on.1"));
  assert.ok(comeOn.senses.some((s) => s.senseId === "en.x.come_on.6"));
});

test("buildWebCorpus does not let contrasting notes override the intended primary sense", () => {
  const exprs = [
    { id: "en.x.get_up.1", form: "get up", kind: "phrasal_verb", gloss: { ja: "起きる" }, meaning: "to rise from bed", status: "active" },
    { id: "en.x.get_up.2", form: "get up", kind: "phrasal_verb", gloss: { ja: "立ち上がる" }, meaning: "to stand up", status: "active" },
  ];
  const clips = [
    makeClip("en-g1", "ccccccccccc", {
      lines: [
        {
          s: 11,
          e: 13.5,
          text: "I get up at seven.",
          tr: "7時に起きます。",
          w: [],
          expressions: [{ id: "x1", text: "get up", g: "起きる", identity: { status: "confirmed", expressionId: "en.x.get_up.1" } }],
        },
      ],
    }),
    makeClip("en-g2", "ddddddddddd", {
      lines: [
        {
          s: 11,
          e: 13.5,
          text: "Please get up now.",
          tr: "今立ち上がってください。",
          w: [],
          expressions: [{ id: "x2", text: "get up", g: "立ち上がる", identity: { status: "confirmed", expressionId: "en.x.get_up.2" } }],
        },
        {
          s: 14,
          e: 16.5,
          text: "He got up quickly.",
          tr: "彼は素早く立ち上がった。",
          w: [],
          expressions: [{ id: "x3", text: "get up", g: "立ち上がる", identity: { status: "confirmed", expressionId: "en.x.get_up.2" } }],
        },
      ],
    }),
  ];
  const corpus = buildWebCorpus({
    clips,
    expressionRegistry: exprs,
    genres: [{ id: "daily_life", displayNames: { ja: "日常", en: "Daily" }, discoverable: true }],
    legacyLessons: [
      {
        slug: "get-up",
        title: "get up",
        meaning: "ベッドから出る",
        en: "I get up at seven.",
        ja: "7時に起きる。",
        note: "朝の話では寝床から出る動作。椅子の話なら立ち上がる意味にもなります。",
        group: 2,
        kind: "phrase",
        wrong: ["座る", "寝る"],
        level: "基礎",
      },
    ],
    maxExtraPhrases: 50,
    maxScenes: 10,
  });

  const getUp = corpus.phrases.find((p) => p.slug === "get-up");
  assert.ok(getUp);
  assert.equal(getUp.primarySenseId, "en.x.get_up.1");
  assert.equal(getUp.enDef, "to rise from bed");
  assert.ok(getUp.clips.every((c) => c.senseId === "en.x.get_up.1"));
});
