import { dictionaries, audioOnly } from "./dictionaries-generated.ts";
import { escapeHtml as h, renderPageShell, safeJsonLd } from "./html.ts";

type Pair = keyof typeof dictionaries;
type Entry = typeof dictionaries[Pair][number];
const labels = {
  "ko-ja": "韓国語", "ja-en": "Japanese", "de-ja": "ドイツ語", "es-ja": "スペイン語", "ru-ja": "ロシア語",
};
export const pairs = Object.keys(dictionaries) as Pair[];
export function isPair(pair: string): pair is Pair {
  return pairs.some(key => key === pair);
}
export function dictionaryPaths() {
  return pairs.flatMap(pair => [
    "/phrases/" + pair,
    ...dictionaries[pair].map(p => "/phrases/" + pair + "/" + p.slug),
    ...audioOnly.filter(p => p.pair === pair).map(p => "/phrases/" + pair + "/" + p.slug),
  ]);
}
export function languageNav(current?: Pair | "en-ja") {
  const english = current === "ja-en";
  const names = english
    ? {"en-ja":"English", "ko-ja":"Korean", "ja-en":"Japanese", "de-ja":"German", "es-ja":"Spanish", "ru-ja":"Russian"}
    : {"en-ja":"英語", ...labels};
  return `<nav class="language-nav" aria-label="${english ? "Learning language" : "学習言語"}">${Object.entries(names).map(([key, name]) =>
    `<a href="/phrases/${key}" hreflang="${key.split("-")[1]}" ${key === current ? 'aria-current="page"' : ""}>${name} <small>${key === "ja-en" ? "EN" : "JA"}</small></a>`).join("")}</nav>`;
}

function player(p: Entry, learning: string, en: boolean) {
  // Translate the multilingual model into the legacy player's source/translation slots.
  const data = { learning, phraseSlug:p.slug, scenes:[{
    videoId:p.videoId, clipId:p.clipId, orientation:p.orientation, channel:p.channel,
    lineStart:p.start, lineEnd:p.end, en:p.text, ja:p.translation,
  }] };
  return `<section id="phrase-video" class="lexa-player">
    <div class="lexa-stage" data-orientation="${h(p.orientation)}">
      <div class="lexa-yt-mount"></div>
      <button type="button" class="lexa-facade"><img src="https://i.ytimg.com/vi/${p.videoId}/hqdefault.jpg" alt="">
      <span class="lexa-facade-pill">▶ ${en ? "Play clip" : "フレーズを再生"}</span></button>
      <button class="lexa-replay-overlay" hidden>↻ ${en ? "Replay" : "もう一度"}</button>
      <div class="lexa-player-fallback" hidden>
        <p>${en ? "Embedded playback is unavailable." : "埋め込み再生を利用できません。"}</p>
        <button class="btn btn-primary" data-fallback-tts>${en ? "Listen to the sentence" : "例文の発音を聞く"}</button>
        <a class="btn btn-secondary" target="_blank" rel="noopener" data-fallback-watch>YouTube ↗</a>
      </div>
    </div>
    <div class="lexa-sub-wrap"><p class="lexa-sub-en" lang="${learning}">${h(p.text)}</p><p class="lexa-sub-ja">${h(p.translation)}</p></div>
    <div class="lexa-ctrl-bar">
      <button class="lexa-ctrl-pill" data-ctrl-loop aria-pressed="true">${en ? "Loop" : "ループ"} ON</button>
      <button class="lexa-ctrl-pill" data-ctrl-replay>↻ ${en ? "Replay" : "もう1回"}</button>
      <button class="lexa-ctrl-pill" data-ctrl-speed>1.0x</button>
      <button class="lexa-ctrl-pill" data-ctrl-sub>${en ? "Subtitles" : "字幕"}</button>
    </div>
    <div class="lexa-source-line"></div>
    <script type="application/json" class="lexa-player-data">${safeJsonLd(data)}</script>
  </section>`;
}

export function renderDictionary(pair: Pair, slug: string | undefined, origin: string, providerToken?: string) {
  const en = pair === "ja-en";
  const learning = pair.split("-")[0];
  const root = "/phrases/" + pair;
  const entries = dictionaries[pair];
  const extras = audioOnly.filter(p => p.pair === pair);
  const audio = extras.find(p => p.slug === slug);
  const item = audio ?? entries.find(p => p.slug === slug);
  if (slug && !item) return null;
  const name = en ? "Japanese phrase dictionary" : labels[pair] + "フレーズ辞書";
  const canonicalUrl = origin.replace(/\/+$/, "") + root + (item ? "/" + item.slug : "");
  const title = item ? (en ? item.term + " in Japanese – " + item.meaning : item.term + " の意味と使い方｜" + name) : name;
  const description = item ? item.meaning + " · " + item.usage : en
    ? "Search Japanese phrases in English or Japanese. Hear them in short videos with bilingual subtitles and usage notes."
    : labels[pair] + "や日本語で検索。動画のセリフと対訳、使い方の解説で" + entries.length + "表現を学べます。";
  const placeholder = en ? "Search in Japanese or English" : labels[pair] + "・日本語・セリフで検索";
  const bodyHtml = item ? `<article class="container localized-entry">
    <nav class="breadcrumbs"><a href="${root}">← ${name}</a></nav>
    <h1 class="lexa-h1" lang="${learning}">${h(item.term)}</h1>
    <p class="lexa-meaning">${h(item.meaning)}</p>
    ${audio ? `<section class="lexa-panel">
      <h2>${en ? "Listen to the example" : "例文の読み上げ"}</h2>
      <p lang="${learning}">${h(item.text)}</p><p>${h(item.translation)}</p>
      <button hidden class="btn btn-primary" data-say-lang="${learning}" data-say-text="${h(item.text)}">▶ ${en ? "Listen" : "発音を聞く"}</button>
      <p>${en ? "Embedding disabled by the publisher." : "この動画は埋め込み再生が許可されていません。"}
      <a href="https://www.youtube.com/watch?v=${h(item.videoId)}&amp;t=${Math.floor(item.start)}s" target="_blank" rel="noopener">${h(item.channel)} · YouTube ↗</a></p></section>` : player(item, learning, en)}
    <section class="lexa-panel"><h2>${en ? "In this scene" : "この場面での使い方"}</h2>
    <p lang="${learning}">${item.text.split(item.focus).map(h).join("<mark>" + h(item.focus) + "</mark>")}</p>
    <p>${h(item.usage)}</p></section>
    <a href="${root}">← ${name}</a></article>` :
    `<div class="container video-library" data-language-library>
      ${languageNav(pair)}
      <header class="library-head"><h1>${name}</h1><label class="library-search">
        <input type="search" placeholder="${placeholder}" aria-label="${placeholder}">
      </label></header>
      <p class="library-meta" role="status">${entries.length}${en ? " phrases" : "表現"}</p>
      <div class="video-grid">${entries.map(p => `<a class="video-tile" data-play-phrase data-line="${h(p.text + " " + p.translation)}" href="${root}/${p.slug}">
        <div class="video-cover"><img loading="lazy" src="https://i.ytimg.com/vi/${p.videoId}/hqdefault.jpg" alt="">
        <span class="video-play"></span><span class="video-time">${Math.round(p.end-p.start)}${en ? "s" : "秒"}</span></div>
        <strong lang="${learning}">${h(p.term)}</strong><span class="tile-meaning">${h(p.meaning)}</span></a>`).join("")}</div>
      ${extras.length ? `<section class="lexa-panel" data-audio-list><h2>${en ? "Audio examples" : "音声で学ぶ表現"}</h2>
        <div class="browse-list">${extras.map(a => `<a href="${root}/${a.slug}" data-line="${h(a.text + " " + a.translation)}"><strong lang="${learning}">${h(a.term)}</strong><span>${h(a.meaning)}</span></a>`).join("")}</div>
      </section>` : ""}
      <dialog id="phrase-preview" aria-labelledby="preview-title">
        <header><strong lang="${learning}" id="preview-title"></strong><a id="preview-link">${en ? "Usage" : "解説を見る"}</a><button aria-label="${en ? "Close" : "閉じる"}">×</button></header>
        <div id="preview-content"></div>
      </dialog></div>`;
  return renderPageShell({
    uiLocale:en ? "en" : "ja", title:title + (audio ? (en ? " · Audio" : "｜例文音声") : "") + " | LEXA", canonicalUrl, robots:"index, follow",
    description:description.slice(0,180), bodyHtml, providerToken,
    jsonLd:[{"@context":"https://schema.org", "@type":item ? "DefinedTerm" : "CollectionPage", name:item?.term ?? name, url:canonicalUrl, description}],
    scriptsHtml:'<script defer src="/lexa-player.js"></script>',
  });
}
