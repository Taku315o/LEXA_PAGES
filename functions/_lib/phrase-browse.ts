import { WEB_CORPUS_EN_JA as corpus } from "./corpus-generated.ts";
import { escapeHtml as h, renderPageShell } from "./html.ts";

export const sections = new Map([
  ["japanese", ["日本語から", "日本語から引く英語フレーズ辞典", "言いたいことを日本語で検索。英語の表現を選ぶと、会話例と動画が見られます。"]],
  ["topic", ["場面別", "場面別の英会話フレーズ", "面接や外食、旅行など、英語を使う場面から動画と会話例を探せます。"]],
  ["compare", ["使い分け", "似た英語表現の使い分け", "同じように訳せる英語でも、伝わる意味はどう変わる？ 例文と動画で比べてみましょう。"]],
  ["reactions", ["リアクション", "英会話のリアクション辞典", "納得したとき、驚いたとき、少し意見が違うとき。今の気持ちに合う返し方を選べます。"]],
]);
const base = "/phrases/en-ja";
export function browseNav(current = "") {
  return `<nav class="browse-nav" aria-label="フレーズの探し方">${Array.from(sections, ([key, [label]]) =>
    `<a href="${base}/${key}"${current === key ? ' aria-current="page"' : ""}>${label}</a>`).join("")}</nav>`;
}

const reactions = [
  ["なるほど、わかった", ["i-see", "got-it", "make-sense", "fair-enough"]],
  ["それ、わかる", ["me-too", "thats-right", "i-know", "i-think-so"]],
  ["えっ、本当に？", ["oh-my-gosh", "are-you-kidding-me", "cant-believe", "theres-no-way"]],
  ["うーん、ちょっと違う", ["not-exactly", "not-necessarily", "i-dont-think"]],
  ["大丈夫だよ", ["its-okay", "dont-worry"]],
  ["お礼に答える", ["youre-welcome", "no-problem"]],
] as const;
const entries = new Map(corpus.phrases.map(p => [p.slug, p]));
function row(path: string, title: string, subtitle: string) {
  return `<a href="${base}/${h(path)}"><strong>${h(title)}</strong><span>${h(subtitle)}</span></a>`;
}
const aliases = new Map([
  ["split-the-bill", "割り勘"],
  ["worry-about", "気になる"],
  ["long-story-short", "手短に言うと"],
  ["fair-enough", "まあ納得できる"],
  ["i-see", "そういうことか"],
  ["fall-asleep", "眠りにつく"],
  ["are-you-kidding-me", "マジで？"],
]);
function phraseRow(slug: string, reverse = false) {
  const p = entries.get(slug)!;
  const gloss = p.meaning.match(/「(.+?)」という意味です/)?.[1] ?? p.meaning;
  const alias = aliases.get(slug);
  return reverse ? row(slug, alias ? alias + "・" + gloss : gloss, p.term) : row(slug, p.term, gloss);
}
function group(id: string, label: string, rows: string[]) {
  return `<section id="${id}"><h2>${label} <small>${rows.length}</small></h2><div class="browse-list">${rows.join("")}</div></section>`;
}

function contents(key: string) {
  if (key === "topic") {
    return (["situational", "pragmatic", "media_genre"] as const).map((kind, i) =>
      group(kind, ["生活・仕事", "会話の目的", "動画ジャンル"][i],
        corpus.topics.filter(t => (t.topicKind ?? "situational") === kind)
          .map(t => row("topic/" + t.slug, t.title, t.phraseSlugs.length + "表現")))).join("");
  }
  if (key === "compare") return group("pairs", "比較一覧", corpus.compares.map(c =>
    row("compare/" + c.slug, c.title, c.meaning)));
  if (key === "reactions") return `<div class="lexa-chip-row">${reactions.map(([title], i) =>
    `<a class="lexa-chip-link" href="#reply-${i}">${title}</a>`).join("")}</div>` +
    reactions.map(([title, slugs], i) => group("reply-" + i, title, slugs.map(s => phraseRow(s)))).join("");
  const practice = corpus.phrases.filter(p => /[ぁ-ん一-龯]/.test(p.term));
  const phrases = corpus.phrases.filter(p => !practice.includes(p));
  return `<div id="reverse-search" hidden>
    <input type="search" aria-label="日本語か英語で絞り込む" placeholder="例：割り勘、納得、ありがとう">
    <div class="lexa-chip-row">${["割り勘", "納得", "ありがとう", "ちょっと", "気になる"].map(word =>
      `<button type="button" class="lexa-chip-link">${word}</button>`).join("")}</div>
    <p role="status"></p></div>` +
    group("words", "英語表現", phrases.map(p => phraseRow(p.slug, true))) +
    group("listening", "聞き取り練習", practice.map(p => row(p.slug, p.term, p.meaning)));
}

export function renderBrowse(key: string, origin: string, providerToken?: string) {
  const [, title, description] = sections.get(key)!;
  const canonicalUrl = origin.replace(/\/+$/, "") + base + "/" + key;
  return renderPageShell({
    uiLocale: "ja", title: title + "｜LEXA", description, canonicalUrl, providerToken,
    robots: "index, follow",
    jsonLd: [{ "@context": "https://schema.org", "@type": "CollectionPage", name: title, url: canonicalUrl, inLanguage: "ja" }],
    bodyHtml: `<div class="container phrase-browse">
      <nav class="breadcrumbs"><a href="${base}">英語フレーズ辞書</a><span>/</span>${title}</nav>
      ${browseNav(key)}
      <h1>${title}</h1><p>${description}</p>${contents(key)}
      <a href="${base}">動画一覧に戻る →</a></div>`,
    scriptsHtml: key === "japanese" ? '<script defer src="/phrase-index.js"></script>' : "",
  });
}
