import { extraExamples } from "../_lib/lesson-examples.ts";
import type { PagesFunction } from "../_lib/cf.ts";
import { escapeHtml as h, renderPageShell, safeJsonLd } from "../_lib/html.ts";
import { lessons, groups, type Lesson } from "../_lib/lessons.ts";
import { siteOrigin, APP_STORE_URL } from "../_lib/shared-decks.ts";

const labels = {phrase:"フレーズ", compare:"使い分け", video:"動画で聞く", topic:"場面別会話", guide:"練習法"};
const home = "場面で学ぶ英会話";
const quiz = "英会話フレーズ診断｜無料の15問";
const quizLink = '<a class="action" href="/learn/test">15問の無料診断に挑戦 →</a>';

function links(items: Lesson[], searchable=false) {
  return `<div class="tiles">${items.map(l => `<a ${searchable?`data-keywords="${h(l.meaning+" "+l.en+" "+l.ja)}" data-kind="${l.kind}"`:""} data-lesson="${l.slug}" href="/learn/${l.slug}">
    <small>${labels[l.kind]}　·　${l.level}</small><strong>${h(l.title)}</strong>
    ${l.kind==="phrase" ? h(l.meaning) : ""}</a>`).join("")}</div>`;
}

function hub() {
  return `<section class="intro"><small>LEXA　 /　 ENGLISH</small><h1>${home}</h1>
    <p>難易度はLEXA独自の目安です。</p>
    <p>会話で迷ったひとことを、例文と動画から。5つのテーマから選べる${lessons.length}レッスン。</p>
    ${quizLink}</section>
    <details class="feature-list"><summary>LEXAの使い方を探す</summary>${links(lessons.filter(l=>l.steps))}</details>
    <section hidden id="library"><h2>このブラウザでの学習</h2>
      <div id="saved"></div><div id="recent"></div>
      <button class="text-btn" id="clear-recent">履歴を消す</button></section>
    <div class="finder" hidden>
      <input id="lesson-search" type="search" placeholder="英語や日本語で検索" aria-label="英語や日本語で検索">
      <label><input type="checkbox" id="only-video"> 動画付き</label>
      <button class="text-btn" id="reset-search">クリア</button>
      <output id="matches" aria-live="polite"></output>
    </div>
    <nav class="jump" id="lesson-groups">${groups.map(([name],i)=>`<a href="#group-${i}">${name}</a>`).join("")}</nav>
    ${groups.map(([name],i)=>`<section id="group-${i}"><h2>0${i+1}　${name}</h2>
      ${links(lessons.filter(l=>l.group===i),true)}</section>`).join("")}`;
}

const deckOverrides: Record<string,string> = {};
for (const [id, slugs] of [
  ["cb24fbdd-d8be-4173-8665-a8b858ff2de2", "take-a-nap do-laundry get-home roommates recall split-the-bill price-range separate-checks restaurant"],
  ["0f485b0a-0bb7-4ea2-b11e-84ee1d609080", "garlic add-in squeeze-out cut-chop-dice"],
  ["9bd2d90e-ded7-45ae-911b-da2d53f8fc83", "quick-question thats-right quick-opening agreement"],
]) {
  for (const slug of slugs.split(" ")) deckOverrides[slug] = id;
}

function handoff(deck?:string) {
  return `<aside class="handoff">
    <img width="104" height="104" src="/learn-store.svg" alt="iPhone版LEXAのApp Store QRコード">
    <div><strong>動画で出会った英語を、忘れる前に復習。</strong>
    <p>iPhoneのカメラで読み取るとApp Storeが開きます。</p></div>
    <div class="app-actions">
    ${deck?`<a data-deck href="lexa://d/${deck}">アプリで単語帳を開く</a>`:""}
    <a class="action" href="${APP_STORE_URL}">App Storeで入手</a></div>
  </aside>`;
}

function practice(l:Lesson) {
  const [question,answer,...wrong] = l.check ?? [l.en+" の中での「"+l.title+"」の意味は？",l.meaning,...l.wrong!];
  return `<section id="check" class="example" hidden>
    <small>確認クイズ　/　1問</small><h2>${h(question)}</h2>
    <div id="options"></div><p id="feedback" role="status"></p>
    <script type="application/json" id="practice-data">${safeJsonLd({answer,wrong,note:l.note})}</script>
  </section>`;
}

function article(l: Lesson) {
  const [group,defaultDeck] = groups[l.group];
  const deck = l.deck ?? deckOverrides[l.slug] ?? defaultDeck;
  const others = lessons.filter(item=>item.group===l.group && item!==l);
  const video = l.video ? `<div class="watch">
    <button class="poster" data-src="https://www.youtube-nocookie.com/embed/${l.video}?start=${l.start}&amp;end=${l.end}&amp;autoplay=1"><span>▶　動画で聞く（${l.end!-l.start!}秒）</span></button>
    <button class="text-btn" data-thumbnail="${l.video}" type="button">YouTubeのサムネイルを表示</button>
    <a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${l.video}&amp;t=${l.start}s">YouTubeで開く ↗</a>
    </div><details><summary>聞き取りのヒントと答え</summary><p>${h(l.note)}</p></details>` : "";
  return `<article><div class="lesson-head"><a href="/learn#group-${l.group}">← ${group}</a>
    <button hidden class="text-btn" id="bookmark" aria-pressed="false">☆ あとで復習</button></div>
    <section class="intro"><small>${labels[l.kind]}　·　${l.level}${l.register?"　·　"+l.register:""}</small><h1>${h(l.title)}</h1>
    <p>${h(l.meaning)}</p>${video}</section>
    ${l.steps ? `<section class="instructions"><h2>LEXAで試す手順</h2><ol>${l.steps.map(step=>`<li>${h(step)}</li>`).join("")}</ol></section>` : ""}
    <section class="example"><small>${video?"練習用の例文":"例文"}</small>
    <p lang="en" id="sentence">${h(l.en)}</p>
    <button hidden class="text-btn" data-say>▶ 例文の発音を聞く</button>
    <details id="translation"><summary>日本語訳を確認</summary><p>${h(l.ja)}</p></details></section>
    ${video?"":`<h2>${l.steps?"試すときのポイント":l.kind==="phrase"?"使い方のポイント":"声に出して練習"}</h2><p>${h(l.note)}</p>`}
    ${extraExamples[l.slug]?.map(([label,en,ja])=>`<section class="example">
      <small>${h(label)}</small><p lang="en">${h(en)}</p>
      <button hidden class="text-btn" data-say>▶ 例文の発音を聞く</button>
      <details><summary>日本語訳を確認</summary><p>${h(ja)}</p></details></section>`).join("") ?? ""}
    ${l.slug==="csv-flashcards-iphone"?'<a class="text-btn" download href="/lexa-example.csv">例文付きCSVを試す（1枚） ↓</a>':""}
    ${practice(l)}
    ${l.kind==="phrase"?`<section class="transfer"><button hidden class="text-btn" id="export">この表現をCSVで保存 ↓</button>
    <script type="application/json" id="phrase">${safeJsonLd([l.title,l.meaning,l.en,l.ja])}</script>
    <p>例文と訳を含む1枚分。LEXAの自作単語帳にCSVで取り込めます。</p></section>`:""}
    ${handoff(deck)}
    <nav class="jump">${quizLink}<a data-deck href="/d/${deck}">関連する単語帳を見る →</a></nav>
    </article><h2>${group}のほかのレッスン</h2>${links(others)}`;
}

function diagnostic() {
  const cards = lessons.filter(l=>l.kind==="phrase").map(({slug,title,en,ja,meaning,wrong,note,group})=>
    ({slug,title,en,ja,meaning,wrong,note,group}));
  return `<article><h1>${quiz}</h1>
    <p>例文の中での意味を選びます。5テーマから各3問。結果は今回の正答率で、回答はブラウザ内だけで処理します。</p>
    <section class="example" id="exercise" aria-live="polite"><button class="action" id="start">診断を始める →</button>
    <noscript>診断にはJavaScriptが必要です。<a href="/learn">例文集を開く</a></noscript></section>
    <script id="cards" type="application/json">${safeJsonLd(cards)}</script>
    ${handoff()}</article>`;
}

export const onRequestGet: PagesFunction = ({request,env})=>{
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "");
  const lesson = lessons.find(l=>path==="/learn/"+l.slug);
  const test = path==="/learn/test";
  if (!lesson && !test && path!=="/learn") return new Response("Not found",{status:404});
  if (url.pathname!==path) {
    url.pathname=path;
    return Response.redirect(url.href,301);
  }
  const title = lesson ? lesson.title + (lesson.kind==="phrase"?" の意味・使い方と例文":"") : test?quiz:home;
  const description = lesson ? lesson.meaning+" "+lesson.note :
    test?"会話、面接、日常、旅行、ドラマの英語を例文でチェック。間違えた表現は解説付きで復習できます。":"英語フレーズ30選と似た表現の違いを動画・例文で学ぶ無料の英会話教材。";
  const origin=siteOrigin(env);
  const canonicalUrl=origin+path;
  const html=renderPageShell({
    title:title+"｜LEXA",description,canonicalUrl,uiLocale:"ja",bodyClass:"learn",robots:"index, follow",
    jsonLd:[{"@context":"https://schema.org","@type":lesson?"LearningResource":test?"Quiz":"CollectionPage",
      name:title,description,url:canonicalUrl,inLanguage:"ja"}],
    bodyHtml:`<link rel="stylesheet" href="/learn.css"><div class="container" data-page="${lesson?.slug ?? (test?"test":"hub")}">
      ${test||lesson?`<nav><a href="/learn">${home}</a>　/　${test?"診断":labels[lesson!.kind]}</nav>`:""}
      ${lesson?article(lesson):test?diagnostic():hub()}</div>`,
    scriptsHtml:'<script defer src="/learn.js"></script>',
  });
  return new Response(html,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"public, max-age=300"}});
};
