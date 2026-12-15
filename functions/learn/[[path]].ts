import type { PagesFunction } from "../_lib/cf.ts";
import { escapeHtml as h, renderPageShell, safeJsonLd } from "../_lib/html.ts";
import { lessons, groups, type Lesson } from "../_lib/lessons.ts";
import { siteOrigin, APP_STORE_URL } from "../_lib/shared-decks.ts";

const labels = {phrase:"フレーズ", compare:"使い分け", video:"動画で聞く", topic:"場面別会話", guide:"練習法"};
const home = "場面で学ぶ英会話";
const quiz = "英会話フレーズ診断｜無料の15問";
const quizLink = '<a class="action" href="/learn/test">15問の無料診断に挑戦 →</a>';

function links(items: Lesson[]) {
  return `<div class="tiles">${items.map(l => `<a href="/learn/${l.slug}">
    <small>${labels[l.kind]}</small><strong>${h(l.title)}</strong>
    ${l.kind==="phrase" ? h(l.meaning) : ""}</a>`).join("")}</div>`;
}

function hub() {
  return `<section class="intro"><small>LEXA　 /　 ENGLISH</small><h1>${home}</h1>
    <p>会話で迷ったひとことを、例文と動画から。5つのテーマから選べる60レッスン。</p>
    ${quizLink}</section>
    <nav class="jump">${groups.map(([name],i)=>`<a href="#group-${i}">${name}</a>`).join("")}</nav>
    ${groups.map(([name],i)=>`<section id="group-${i}"><h2>0${i+1}　${name}</h2>
      ${links(lessons.filter(l=>l.group===i))}</section>`).join("")}`;
}

const deckOverrides: Record<string,string> = {};
for (const [id, slugs] of [
  ["cb24fbdd-d8be-4173-8665-a8b858ff2de2", "take-a-nap do-laundry get-home roommates recall split-the-bill price-range separate-checks restaurant"],
  ["0f485b0a-0bb7-4ea2-b11e-84ee1d609080", "garlic add-in squeeze-out cut-chop-dice"],
  ["9bd2d90e-ded7-45ae-911b-da2d53f8fc83", "quick-question thats-right quick-opening agreement"],
]) {
  for (const slug of slugs.split(" ")) deckOverrides[slug] = id;
}

function article(l: Lesson) {
  const [group,defaultDeck] = groups[l.group];
  const deck = deckOverrides[l.slug] ?? defaultDeck;
  const others = lessons.filter(item=>item.group===l.group && item!==l);
  const video = l.video ? `<div class="watch">
    <button class="action" data-src="https://www.youtube-nocookie.com/embed/${l.video}?start=${l.start}&amp;end=${l.end}&amp;autoplay=1">▶　動画で聞く（${l.end!-l.start!}秒）</button>
    <a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${l.video}&amp;t=${l.start}s">YouTubeで開く ↗</a>
    </div><details><summary>聞き取りのヒントと答え</summary><p>${h(l.note)}</p></details>` : "";
  return `<article><a href="/learn#group-${l.group}">← ${group}</a>
    <section class="intro"><small>${labels[l.kind]}</small><h1>${h(l.title)}</h1>
    <p>${h(l.meaning)}</p>${video}</section>
    <section class="example"><small>${video?"練習用の例文":"例文"}</small>
    <p lang="en">${h(l.en)}</p><details><summary>日本語訳を確認</summary><p>${h(l.ja)}</p></details></section>
    ${video?"":`<h2>${l.kind==="phrase"?"使い方のポイント":"声に出して練習"}</h2><p>${h(l.note)}</p>`}
    <nav class="jump">${quizLink}<a href="/d/${deck}">関連する単語帳を見る →</a></nav>
    </article><h2>${group}のほかのレッスン</h2>${links(others)}`;
}

function diagnostic() {
  const cards = lessons.filter(l=>l.kind==="phrase").map(({slug,title,en,meaning,wrong,note,group})=>
    ({slug,title,en,meaning,wrong,note,group}));
  return `<article><h1>${quiz}</h1>
    <p>例文の中での意味を選びます。5テーマから各3問。結果は今回の正答率で、回答はブラウザ内だけで処理します。</p>
    <section class="example" id="exercise" aria-live="polite"><button class="action" id="start">診断を始める →</button>
    <noscript>診断にはJavaScriptが必要です。<a href="/learn">例文集を開く</a></noscript></section>
    <script id="cards" type="application/json">${safeJsonLd(cards)}</script>
    <a href="${APP_STORE_URL}">iPhone版LEXAで復習する ↗</a></article>`;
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
    bodyHtml:`<link rel="stylesheet" href="/learn.css"><div class="container">
      ${test||lesson?`<nav><a href="/learn">${home}</a>　/　${test?"診断":labels[lesson!.kind]}</nav>`:""}
      ${lesson?article(lesson):test?diagnostic():hub()}</div>`,
    scriptsHtml:'<script defer src="/learn.js"></script>',
  });
  return new Response(html,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"public, max-age=300"}});
};
