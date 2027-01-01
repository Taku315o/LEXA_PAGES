import { languageNav } from "./language-dictionary.ts";
import { browseNav } from "./phrase-browse.ts";
import { PHRASE_GUIDES, type PhraseGuide } from "./phrase-guides.ts";
import { getArticlesForPhrase, getArticlesForTopic, LAB_ARTICLES_EN_JA } from "./articles-data.ts";
import { WEB_CORPUS_EN_JA } from "./corpus-generated.ts";
import type {
  CompareEntry,
  PhraseClipSample,
  PhraseEntry,
  PhraseSense,
  TopicHubEntry,
  TopicKind,
  UsageProfile,
} from "./corpus-types.ts";
import { canonicalDeckPath } from "./featured-decks.ts";
import { escapeHtml as h, renderPageShell, safeJsonLd } from "./html.ts";
import {
  APP_STORE_URL,
  appStoreCampaignUrl,
  languageLabel,
  POPULAR_LANGUAGE_PAIRS,
  SITE_URL,
} from "./shared-decks.ts";

const KIND_LABELS: Record<PhraseEntry["kind"], string> = {
  phrase: "フレーズ",
  idiom: "イディオム",
  phrasal_verb: "句動詞",
  collocation: "コロケーション",
  chunk: "会話チャンク",
};

const LEVEL_LABELS: Record<number, string> = {
  1: "Lv.1 入門",
  2: "Lv.2 基本",
  3: "Lv.3 標準",
  4: "Lv.4 応用",
  5: "Lv.5 上級",
};

const TOPIC_KIND_LABELS: Record<TopicKind, string> = {
  pragmatic: "会話機能・表現テーマ",
  situational: "場面別フレーズ",
  media_genre: "動画ジャンル別頻出表現",
};

const REGISTER_LABELS: Record<string, string> = {
  formal: "丁寧・ビジネス",
  everyday: "日常標準",
  casual: "カジュアル",
  slang_internet: "ネット・スラング",
};

const MEDIUM_LABELS: Record<string, string> = {
  spoken: "会話",
  chat: "チャット",
  social: "SNS",
};

const TONE_LABELS: Record<string, string> = {
  neutral: "中立",
  warm: "温かみ",
  humorous: "ユーモア",
  ironic: "皮肉になり得る",
  sharp: "強め・ツッコミ",
};

const EVIDENCE_LABELS: Record<string, string> = {
  verified_video: "実動画",
  corpus_analysis: "コーパス分析",
  lexicon_reference: "辞書・文献",
  crafted_dialogue: "オリジナル例文",
};

export function renderUsageChips(usage?: UsageProfile): string {
  if (!usage) return "";
  const chips: string[] = [];
  if (usage.register.length) {
    chips.push(
      `<span class="lexa-usage-chip">使用域: ${h(usage.register.map((r) => REGISTER_LABELS[r] || r).join("・"))}</span>`,
    );
  }
  if (usage.medium.length) {
    chips.push(
      `<span class="lexa-usage-chip">媒体: ${h(usage.medium.map((m) => MEDIUM_LABELS[m] || m).join("・"))}</span>`,
    );
  }
  const toneCls = usage.tone === "ironic" || usage.tone === "sharp" ? " is-tone-ironic" : "";
  chips.push(`<span class="lexa-usage-chip${toneCls}">トーン: ${h(TONE_LABELS[usage.tone] || usage.tone)}</span>`);
  if (usage.community) {
    chips.push(`<span class="lexa-usage-chip">層・地域: ${h(usage.community)}</span>`);
  }
  const goalCls = usage.goal === "active_use" ? " is-goal-active" : " is-goal-receptive";
  const goalLabel = usage.goal === "active_use" ? "自分でも使う" : "聞いて理解優先";
  chips.push(`<span class="lexa-usage-chip${goalCls}">目標: ${h(goalLabel)}</span>`);
  if (usage.evidence.length) {
    chips.push(
      `<span class="lexa-usage-chip">根拠: ${h(usage.evidence.map((e) => EVIDENCE_LABELS[e] || e).join("・"))}</span>`,
    );
  }
  return `<div class="lexa-usage-row" aria-label="使用場面のメタデータ">${chips.join("")}</div>`;
}

function renderSenseBreakdown(phrase: PhraseEntry): string {
  const senses: PhraseSense[] = phrase.senses || [];
  if (senses.length <= 1) return "";
  return `<section class="lexa-panel" id="senses">
    <h2>用法・会話上の役割ごとの意味と実例（${senses.length}用法）</h2>
    <p style="font-size:14px;color:var(--text-muted);margin:6px 0 0;">同じ「${h(phrase.term)}」でも、文脈や声色によって役割が変わります。LEXAでは表現単位ではなく用法（Sense ID）単位で動画を紐づけています。</p>
    <div class="lexa-sense-list">
      ${senses
        .map((sense, idx) => {
          const isPrimary =
            sense.senseId === phrase.primarySenseId || (idx === 0 && !phrase.primarySenseId);
          const mediaHtml = sense.clips.length
            ? renderVideoPlayer(`player-${phrase.slug}-s${idx}`, sense.clips, {
                targetTerm: phrase.term,
                deckId: phrase.deckId,
                phraseSlug: phrase.slug,
              })
            : sense.craftedExample
              ? `<div class="lexa-crafted-box">
                  <span class="lexa-crafted-badge">${h(sense.craftedExample.context || "オリジナル会話例（実動画なし）")}</span>
                  <p class="lexa-example-en" lang="en">${h(sense.craftedExample.en)}</p>
                  <p>${h(sense.craftedExample.ja)}</p>
                </div>`
              : `<p style="margin:10px 0 0;font-size:13px;color:var(--text-soft);">この用法に一致する確認済み動画クリップは順次追加予定です。</p>`;

          return `<div class="lexa-sense-card${isPrimary ? " is-primary" : ""}" id="sense-${h(sense.senseId)}">
            <div class="lexa-sense-head">
              <div>
                ${sense.roleLabel ? `<span class="lexa-sense-role">${h(sense.roleLabel)}</span>` : ""}
                <h3 class="lexa-sense-gloss">${h(sense.gloss)}</h3>
              </div>
              <span class="lexa-sense-id">${h(sense.senseId)}</span>
            </div>
            ${sense.enDef ? `<p style="margin:4px 0 0;font-size:13px;color:var(--text-soft);" lang="en">${h(sense.enDef)}</p>` : ""}
            ${sense.note ? `<p class="lexa-sense-note">${h(sense.note)}</p>` : ""}
            ${renderUsageChips(sense.usage)}
            ${mediaHtml}
          </div>`;
        })
        .join("")}
    </div>
  </section>`;
}

const GENRE_MAP = new Map(WEB_CORPUS_EN_JA.genres.map((g) => [g.id, g.ja]));
const PHRASE_MAP = new Map(WEB_CORPUS_EN_JA.phrases.map((p) => [p.slug, p]));
const SCENE_MAP = new Map(WEB_CORPUS_EN_JA.scenes.map((s) => [s.slug, s]));
const TOPIC_BY_GENRE = new Map(
  WEB_CORPUS_EN_JA.topics
    .filter((t) => t.genreId && !t.legacyTopic)
    .map((t) => [t.genreId!, t]),
);

function genreJa(id: string): string {
  return GENRE_MAP.get(id) || id;
}

const phrasesBySlug = new Map(WEB_CORPUS_EN_JA.phrases.map(p => [p.slug, p]));
const byTerm = new Map(WEB_CORPUS_EN_JA.phrases.map(p => [p.term.toLowerCase(), p]));

// Allow a return path from a suggested expression without guessing from genre.
const incoming = new Map<string, string[]>();
for (const [slug, guide] of Object.entries(PHRASE_GUIDES)) {
  for (const target of guide?.related ?? []) {
    incoming.set(target, [...(incoming.get(target) ?? []), slug]);
  }
}

const comparisonFor: Record<string, string> = {
  "i-guess": "guess-think", "i-think": "guess-think",
  "i-mean": "mean-know", "you-know": "mean-know",
  "work-for": "work-for-with", "work-with": "work-for-with",
  "apply-to": "apply-to-for", "apply-for": "apply-to-for",
  "wake-up": "wake-up-vs-get-up", "get-up": "wake-up-vs-get-up",
  "split-the-bill": "separate-checks", "make-up": "make-up-difference",
  "make-it-up-to": "make-up-difference", "come-on": "come-on-vs-hurry-up",
};

function usageNote(p: PhraseEntry): string {
  return PHRASE_GUIDES[p.slug]?.note || p.note || p.meaning;
}

function renderExchange(guide: PhraseGuide): string {
  const term = guide.focus;
  function highlight(en: string): string {
    const normalize = (text: string) => text.toLowerCase().replaceAll("’", "'");
    const start = normalize(en).indexOf(normalize(term));
    if (!term || start < 0) return h(en);
    return h(en.slice(0, start)) + "<mark>" + h(en.slice(start, start + term.length)) +
      "</mark>" + h(en.slice(start + term.length));
  }
  const alternative = byTerm.get(guide.alternative.toLowerCase());
  const line = (speaker: string, en: string, ja: string) => `
    <div class="exchange-line">
      <b aria-hidden="true">${speaker}</b>
      <div><span lang="en">${highlight(en)}</span><p>${h(ja)}</p>
        <button type="button" hidden data-say-text="${h(en)}" data-say-lang="en-US" aria-label="${speaker}のセリフを読み上げる">▷ 読み上げ</button>
      </div>
    </div>`;
  return `<section class="lexa-panel phrase-guide">
    <h2>会話でどう返す？</h2>
    ${line("A", guide.example, guide.translation)}
    ${line("B", guide.reply, guide.replyJa)}
    <small>学習用の創作会話</small>
    <div class="usage-contrast">
      <h2><span lang="en">${h(guide.alternative)}</span> との違い</h2>
      <p>${h(guide.contrast)}</p>
      ${alternative ? `<a href="/phrases/en-ja/${h(alternative.slug)}">${h(alternative.term)} を動画で聞く →</a>` : ""}
    </div>
  </section>`;
}

function formatOffsetIso(seconds: number): string {
  return String(Math.max(0, Math.floor(seconds)));
}

function renderVideoPlayer(
  playerId: string,
  clips: PhraseClipSample[],
  options: { targetTerm?: string; deckId?: string; phraseSlug?: string } = {},
): string {
  if (!clips.length) return "";
  const first = clips[0];
  const tabsHtml =
    clips.length > 1
      ? `<div class="lexa-scene-tabs" role="tablist" aria-label="動画シーン切替">
          ${clips
            .map((c, i) => {
              const gLabel = c.genres[0] ? genreJa(c.genres[0]) : "動画";
              return `<button type="button" role="tab" aria-selected="${i === 0}" class="lexa-scene-tab${i === 0 ? " is-active" : ""}" data-scene-idx="${i}">Scene ${i + 1}: ${h(gLabel)}</button>`;
            })
            .join("")}
        </div>`
      : "";

  const dur = Math.max(1, Math.round(first.lineEnd - first.lineStart));
  const payload = {
    targetTerm: options.targetTerm || "",
    deckId: options.deckId || "",
    phraseSlug: options.phraseSlug || "",
    scenes: clips,
  };

  return `<section class="lexa-player" id="${h(playerId)}" aria-label="動画フレーズプレーヤー">
    ${tabsHtml}
    <div class="lexa-stage" data-orientation="${first.orientation}">
      <div class="lexa-yt-mount"></div>
      <button type="button" class="lexa-facade" aria-label="${h(first.en)} をループ再生">
        <img src="https://i.ytimg.com/vi/${h(first.videoId)}/hqdefault.jpg" alt="" loading="eager" decoding="async">
        <span class="lexa-facade-pill">▶ フレーズをループ再生（${dur}秒）</span>
      </button>
      <button type="button" class="lexa-replay-overlay" hidden>↻ もう一度ループ再生</button>
      <div class="lexa-player-fallback" hidden>
        <p>この環境では動画の埋め込み再生が利用できませんでした。発音ボタンまたはYouTube本家から確認できます。</p>
        <div class="lexa-fallback-actions">
          <button type="button" class="btn btn-primary" data-fallback-tts>🔊 例文の発音を聞く</button>
          <a class="btn btn-secondary" data-fallback-watch target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=${h(first.videoId)}&amp;t=${Math.floor(first.lineStart)}s">YouTubeで開く ↗</a>
        </div>
      </div>
    </div>
    <div class="lexa-sub-wrap">
      <p class="lexa-sub-en" lang="en">${h(first.en)}</p>
      <p class="lexa-sub-ja">${h(first.ja)}</p>
      <p class="lexa-sub-hint"${first.tokens?.length ? "" : " hidden"}>字幕の単語をタップすると、文脈上の意味と発音が確認できます。</p>
    </div>
    <div class="lexa-ctrl-bar">
      <button type="button" class="lexa-ctrl-pill is-active" data-ctrl-loop aria-pressed="true">🔁 ループ ON</button>
      <button type="button" class="lexa-ctrl-pill" data-ctrl-replay>⏪ もう1回</button>
      <button type="button" class="lexa-ctrl-pill" data-ctrl-speed aria-pressed="false">1.0x</button>
      <button type="button" class="lexa-ctrl-pill" data-ctrl-sub>字幕: 日英</button>
    </div>
    <a class="lexa-full-scene-link"${first.sceneSlug ? ` href="/scenes/en-ja/${h(first.sceneSlug)}"` : " hidden"}>この動画の前後の会話（全セリフ）を見る →</a>
    <div class="lexa-source-line">
      <span>出典: ${h(first.channel)}</span> · <a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=${h(first.videoId)}&amp;t=${Math.floor(first.lineStart)}s">YouTubeで元動画を見る ↗</a>
    </div>
    <script type="application/json" class="lexa-player-data">${safeJsonLd(payload)}</script>
  </section>`;
}

function renderHandoff(
  deckId: string,
  campaign: string,
  providerToken?: string,
  title = "動画で出会った英語を、忘れる前に復習。",
): string {
  const storeUrl = appStoreCampaignUrl(campaign, APP_STORE_URL, providerToken);
  const deckPath = canonicalDeckPath(deckId);
  return `<aside class="lexa-handoff">
    <img width="96" height="96" src="/learn-store.svg" alt="iPhone版LEXAのApp Store QRコード">
    <div class="lexa-handoff-copy">
      <strong>${h(title)}</strong>
      <p>iPhone版LEXAなら、忘却曲線（FSRS）とSNSを開く前の5問クイズで、出会った動画シーンごと定着させられます。登録不要・無料で開始。</p>
    </div>
    <div class="lexa-handoff-actions">
      <a class="btn btn-primary" href="${h(storeUrl)}">App Storeで入手（無料）</a>
      <a class="btn btn-secondary" style="background:rgba(255,255,255,0.12);color:#fff;" data-deck-link href="${h(deckPath)}">関連する公式単語帳を見る</a>
      <a class="btn btn-secondary" style="background:rgba(255,255,255,0.08);color:#fff;" data-deck-link href="lexa://d/${h(deckId)}">アプリで単語帳を開く</a>
    </div>
  </aside>`;
}

function renderRelatedCards(phrases: PhraseEntry[]): string {
  if (!phrases.length) return "";
  return `<div class="lexa-card-grid">
    ${phrases
      .map(
        (p) => `<a class="lexa-phrase-card" href="/phrases/en-ja/${h(p.slug)}">
          <div>
            <small>${h(KIND_LABELS[p.kind])} · ${h(LEVEL_LABELS[p.level] || "Lv.2")}${p.clips.length >= 2 ? ` · ${p.clips.length}シーン` : ""}</small>
            <strong lang="${/[ぁ-ん一-龯]/.test(p.term) ? "ja" : "en"}">${h(p.term)}</strong>
            <span>${h(p.meaning)}</span>
          </div>
        </a>`,
      )
      .join("")}
  </div>`;
}

export function renderPhrasesDirectory(siteUrl = SITE_URL, providerToken?: string): string {
  const origin = siteUrl.replace(/\/+$/, "");
  const canonicalUrl = `${origin}/phrases`;
  const bodyHtml = `<div class="container">
    <header class="page-header">
      <p class="meta-line">LEXA · VIDEO PHRASE DICTIONARY</p>
      <h1 class="page-title">動画フレーズ辞書</h1>
      <p class="page-subtitle">学ぶ言語を選んでください。JA は日本語解説、EN は英語解説です。</p>
    </header>
    ${languageNav()}
    <div class="lexa-card-grid">
      <a class="lexa-phrase-card" href="/phrases/en-ja" style="border-color:rgba(230,34,54,0.35);">
        <div>
          <small>英語 × 日本語 · 公開中</small>
          <strong>英語フレーズ動画辞書（${WEB_CORPUS_EN_JA.phrases.length}表現）</strong>
          <span>動画ループ再生・使い分け・場面別まとめ・無料15問クイズに対応。</span>
        </div>
      </a>
      <a class="lexa-phrase-card" href="/scenes/en-ja">
        <div>
          <small>英語 × 日本語 · 公開中</small>
          <strong>動画シーン全セリフ集（${WEB_CORPUS_EN_JA.scenes.length}本）</strong>
          <span>前後の会話ごと単語同期字幕で聞き取り＆ループ練習。</span>
        </div>
      </a>
    </div><h2>ほかの言語の単語帳</h2><div class="lexa-card-grid">
      ${POPULAR_LANGUAGE_PAIRS.filter((p) => !(p.learning === "en" && p.native === "ja"))
        .map(
          (p) => `<a class="lexa-phrase-card" href="/decks/${p.learning}-${p.native}">
            <div>
              <small>${h(languageLabel(p.learning, "ja"))} × ${h(languageLabel(p.native, "ja"))} · 単語帳公開中</small>
              <strong>${h(languageLabel(p.learning, "ja"))}の単語帳を見る</strong>
              <span>赤シート・フラッシュカード・音声付き。</span>
            </div>
          </a>`,
        )
        .join("")}
    </div>
  </div>`;

  return renderPageShell({
    uiLocale: "ja",
    title: "動画フレーズ辞書｜LEXA",
    description: "リアル動画のフレーズループと単語タップ字幕で学ぶ、LEXAの多言語フレーズ辞書。",
    canonicalUrl,
    robots: "index, follow",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "動画フレーズ辞書",
        url: canonicalUrl,
      },
    ],
    bodyHtml,
    scriptsHtml: `<script defer src="/lexa-player.js"></script>`,
    providerToken,
  });
}

const lookupAliases: Record<string, string> = {
  "split-the-bill": "割り勘|割勘|わりかん|ワリカン|割りかん|割り勘にする|割り勘しよう",
  "long-story-short": "要するに|手短に言うと|簡単に言うと|結論から言うと|かいつまんでいうと|ロングストーリーショート",
  "i-mean": "アイミーン|あいみーん|imean|言い直す|ていうか|というか",
  "to-be-honest": "ぶっちゃけ|正直なところ|正直言うと",
  "go-ahead": "いいよ|どうぞ|お先にどうぞ|許可する",
  "thats-right": "それな|その通り|そうだね|相づち|同意する",
  "i-see": "なるほどね|そうなんだ|相槌",
  "no-problem": "大丈夫だよ|いいよ|問題ないよ|どういたしまして",
  "its-okay": "気にしないで|大丈夫だよ",
  "give-up": "gave up|given up|giving up|give it up|あきらめる",
  "pick-up": "pick it up|picked up|picking up|pick me up",
  "get-up": "got up|getting up",
  "wake-up": "woke up|woken up|waking up",
  "fall-asleep": "fell asleep|fallen asleep|寝落ちした",
  "come-on": "カモン|勘弁してよ",
  "are-you-kidding-me": "まじで|マジで|嘘でしょ|冗談でしょ",
  "hang-out": "hung out|hanging out",
  "do-laundry": "do laundry|洗濯|洗濯する",
  "im-sorry": "im sorry|ごめんね|すいません",
  "thank-you": "ありがとうございます|ありがと",
};

export function renderEnJaPhraseHub(siteUrl = SITE_URL, providerToken?: string): string {
  const origin = siteUrl.replace(/\/+$/, "");
  const canonicalUrl = `${origin}/phrases/en-ja`;
  const phrases = WEB_CORPUS_EN_JA.phrases;
  const featuredGenres = ["日常・暮らし", "映画・ドラマ", "Vlog", "仕事・キャリア", "旅行", "料理・グルメ", "コメディ", "ポッドキャスト"];
  const bodyHtml = `<div class="container video-library" data-lexa-page="hub">
    ${languageNav("en-ja")}
    <header class="library-head">
      <h1>英語フレーズ辞書</h1>
      <label class="library-search">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        <input id="phrase-search" type="search" placeholder="英語・日本語・セリフで検索" aria-label="英語や日本語で検索">
      </label>
    </header>
    ${browseNav()}
    <div class="finder-tabs">
      <button id="phrase-all" aria-pressed="true">動画を探す</button>
      <button id="phrase-saved" aria-pressed="false">保存済み <span></span></button>
    </div>
    <div class="library-filters">
      <div class="genre-strip" role="group" aria-label="ジャンル">
        <button type="button" data-genre="" aria-pressed="true">すべて</button>
        ${featuredGenres.map(label => WEB_CORPUS_EN_JA.genres.find(g => g.ja === label))
          .map(g => g ? `<button type="button" data-genre="${h(g.id)}" aria-pressed="false">${h(g.ja)}</button>` : "").join("")}
      </div>
      <details class="library-options"><summary>絞り込み</summary>
        <div>
        <select id="phrase-genre" aria-label="ジャンルで絞り込む">
          <option value="">すべてのジャンル</option>
          ${WEB_CORPUS_EN_JA.genres
            .map((g) => `<option value="${h(g.id)}">${h(g.ja)}</option>`)
            .join("")}
        </select>
        <select id="phrase-level" aria-label="レベルで絞り込む">
          <option value="">全レベル</option>
          <option value="1">Lv.1 入門</option>
          <option value="2">Lv.2 基本</option>
          <option value="3">Lv.3 標準</option>
          <option value="4">Lv.4 応用</option>
          <option value="5">Lv.5 上級</option>
        </select>
        <label><input type="checkbox" id="phrase-multi"> 2シーン以上</label>
        </div>
      </details>
    </div>
    <div class="library-meta">
      <output id="phrase-matches" aria-live="polite">${phrases.length}件</output>
      <button type="button" id="phrase-reset" hidden>条件をクリア</button>
    </div>
    <div id="finder-help" hidden></div>
    <div class="video-grid">
      ${[...phrases].sort((a,b) => Number(!a.clips.length || /[ぁ-ん一-龯]/.test(a.term)) - Number(!b.clips.length || /[ぁ-ん一-龯]/.test(b.term))).map(p => {
        const clip = p.clips[0];
        const searchHay = [p.enDef, ...p.genres.map(genreJa)].join(" ");
        return `<a class="video-tile" data-phrase-card data-search="${h(searchHay)}" data-aliases="${h(lookupAliases[p.slug] || "")}" data-lines="${h(JSON.stringify(p.clips.map(c => [c.en, c.ja, c.clipId, c.videoId, Math.max(1, Math.round(c.lineEnd - c.lineStart)), genreJa(c.genres[0])])))}" data-genres="${h(p.genres.join(","))}" data-level="${p.level}" data-clips="${p.clips.length}" href="/phrases/en-ja/${h(p.slug)}"${clip ? ' data-play-phrase aria-haspopup="dialog"' : ""}>
          <div class="video-cover">${clip ? `
            <img loading="lazy" decoding="async" width="320" height="180" alt="" src="https://i.ytimg.com/vi/${h(clip.videoId)}/mqdefault.jpg">
            <span class="video-play" aria-hidden="true"></span>
            <span class="video-time">${Math.max(1, Math.round(clip.lineEnd - clip.lineStart))}秒</span>` : "解説を読む"}</div>
          <strong lang="${/[ぁ-ん一-龯]/.test(p.term) ? "ja" : "en"}">${h(p.term)}</strong>
          <span class="tile-meaning">${h(p.meaning)}</span><span class="match-line" hidden></span>
          <small>Lv.${p.level}${clip ? ` ・ ${h(genreJa(clip.genres[0]))}<span> ・ ${p.clips.length}シーン</span>` : ""}</small>
        </a>`;
      }).join("")}
    </div>
    <button id="phrase-more" class="btn btn-secondary" type="button" hidden>もっと見る</button>
    <div id="finder-articles" hidden><h2>関連する記事</h2>
      ${LAB_ARTICLES_EN_JA.map(a => `<a href="/phrases/en-ja/articles/${h(a.slug)}">${h(a.title)}</a>`).join("")}
    </div>
    <dialog id="phrase-preview" aria-labelledby="preview-title">
      <header><strong id="preview-title"></strong><a id="preview-link">解説を見る</a><button type="button" aria-label="閉じる">×</button></header>
      <button id="preview-save" type="button" aria-pressed="false">＋ このシーンを保存</button>
      <div id="preview-content"></div>
    </dialog>
    <div id="library-discovery"><div class="lexa-chip-row" style="margin-top:36px">
      <a class="lexa-chip-link" href="/phrases/en-ja/articles">リアル英語</a>
      <a class="lexa-chip-link" href="/phrases/en-ja/quiz">無料の15問フレーズ診断</a>
      <a class="lexa-chip-link" href="/scenes/en-ja">動画シーン集</a>
      <a class="lexa-chip-link" href="/ja/try/">30秒で体験</a>
    </div>
    ${
      LAB_ARTICLES_EN_JA.length
        ? `<section class="lexa-panel" style="border-color:rgba(230,34,54,0.22);">
            <div class="lexa-kicker">LEXA リアル英語 · 教科書の外にある英語</div>
            <h2>話題の特集記事を読む（${LAB_ARTICLES_EN_JA.length}本）</h2>
            <div class="lexa-chip-row">
              ${LAB_ARTICLES_EN_JA.slice(0, 6)
                .map(
                  (a) => `<a class="lexa-chip-link" href="/phrases/en-ja/articles/${h(a.slug)}">${h(a.title)}</a>`,
                )
                .join("")}
              <a class="lexa-chip-link" style="color:var(--accent);border-color:rgba(230,34,54,0.3);" href="/phrases/en-ja/articles">すべての特集を見る →</a>
            </div>
          </section>`
        : ""
    }

    <section id="lexa-recent-wrap" class="lexa-panel" hidden>
      <h2>最近チェックした表現</h2>
      <div id="lexa-recent-links" class="lexa-chip-row"></div>
    </section>

    <section class="lexa-panel">
      <h2>場面・ジャンルから探す</h2>
      <div class="lexa-chip-row">
        ${WEB_CORPUS_EN_JA.topics
          .map(
            (t) => `<a class="lexa-chip-link" href="/phrases/en-ja/topic/${h(t.slug)}">${h(t.title)}</a>`,
          )
          .join("")}
      </div>
    </section>

    <section class="lexa-panel">
      <h2>似た表現の使い分け</h2>
      <div class="lexa-chip-row">
        ${WEB_CORPUS_EN_JA.compares
          .map(
            (c) => `<a class="lexa-chip-link" href="/phrases/en-ja/compare/${h(c.slug)}">${h(c.title)}</a>`,
          )
          .join("")}
      </div>
    </section>

    ${renderHandoff("8c2a2c47-2174-4b60-b689-6c21795315ce", "web_phrase_hub", providerToken)}
  </div></div>`;

  return renderPageShell({
    uiLocale: "ja",
    title: "動画で学ぶ英語フレーズ辞書｜意味・使い方・ループ再生｜LEXA",
    description: `${WEB_CORPUS_EN_JA.phrases.length}件の英語フレーズ・イディオムをリアル動画の区間ループ再生と単語タップ字幕で学べる無料辞書。`,
    canonicalUrl,
    robots: "index, follow",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "LEXA", item: `${origin}/ja/` },
          { "@type": "ListItem", position: 2, name: "動画フレーズ辞書", item: canonicalUrl },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "動画で学ぶ英語フレーズ辞書",
        url: canonicalUrl,
        inLanguage: "ja",
      },
    ],
    bodyHtml,
    scriptsHtml: `<script defer src="/lexa-player.js"></script>`,
    providerToken,
  });
}

export function renderPhraseDetailPage(phrase: PhraseEntry, siteUrl = SITE_URL, providerToken?: string): string {
  const origin = siteUrl.replace(/\/+$/, "");
  const canonicalUrl = `${origin}/phrases/en-ja/${phrase.slug}`;
  const guide = PHRASE_GUIDES[phrase.slug];
  const note = usageNote(phrase);
  const firstClip = phrase.clips[0];
  const ogImage = firstClip
    ? `https://i.ytimg.com/vi/${firstClip.videoId}/hqdefault.jpg`
    : `${origin}/assets/og-shared-deck.png`;

  const primaryGenre = phrase.genres[0];
  const topicHub = primaryGenre ? TOPIC_BY_GENRE.get(primaryGenre) : undefined;
  const compare = WEB_CORPUS_EN_JA.compares.find(c => c.slug === comparisonFor[phrase.slug]);
  const targets = new Set([...(guide?.related ?? []), ...(incoming.get(phrase.slug) ?? [])]);
  const related = [...targets]
    .map(slug => phrasesBySlug.get(slug))
    .filter((entry): entry is PhraseEntry => !!entry && entry.slug !== phrase.slug)
    .slice(0, 3);

  const exportRow = JSON.stringify([
    phrase.term,
    phrase.meaning,
    firstClip?.en || "",
    firstClip?.ja || "",
  ]);

  const jsonLd: unknown[] = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "LEXA", item: `${origin}/ja/` },
        { "@type": "ListItem", position: 2, name: "英語フレーズ辞書", item: `${origin}/phrases/en-ja` },
        ...(topicHub
          ? [
              {
                "@type": "ListItem",
                position: 3,
                name: topicHub.title,
                item: `${origin}/phrases/en-ja/topic/${topicHub.slug}`,
              },
              { "@type": "ListItem", position: 4, name: phrase.term, item: canonicalUrl },
            ]
          : [{ "@type": "ListItem", position: 3, name: phrase.term, item: canonicalUrl }]),
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "DefinedTerm",
      name: phrase.term,
      description: phrase.meaning,
      inDefinedTermSet: `${origin}/phrases/en-ja`,
    },
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: `${phrase.term} の意味・使い方`,
      description: note,
      url: canonicalUrl,
      inLanguage: ["en", "ja"],
      isAccessibleForFree: true,
      provider: { "@type": "Organization", name: "LEXA", url: origin },
    },
  ];

  if (firstClip) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: `${phrase.term} のネイティブ発音・動画例`,
      description: firstClip.en,
      thumbnailUrl: [ogImage],
      embedUrl: `https://www.youtube-nocookie.com/embed/${firstClip.videoId}`,
      contentUrl: `https://www.youtube.com/watch?v=${firstClip.videoId}&t=${Math.floor(firstClip.lineStart)}s`,
      hasPart: [
        {
          "@type": "Clip",
          name: phrase.term,
          startOffset: Number(formatOffsetIso(firstClip.lineStart)),
          endOffset: Number(formatOffsetIso(firstClip.lineEnd)),
          url: `https://www.youtube.com/watch?v=${firstClip.videoId}&t=${Math.floor(firstClip.lineStart)}s`,
        },
      ],
    });
  }

  const [quizQ, quizA, ...quizWrong] = phrase.quiz;
  const saveItemJson = safeJsonLd({
    answer: quizA,
    wrong: quizWrong.filter(Boolean),
    note,
    saveItem: {
      slug: phrase.slug,
      term: phrase.term,
      meaning: phrase.meaning,
      en: firstClip?.en || "",
      ja: firstClip?.ja || "",
      deckId: phrase.deckId,
    },
  });

  const bodyHtml = `<div class="container" data-lexa-page="${h(phrase.slug)}">
    <article class="lexa-article">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/phrases/en-ja">英語フレーズ辞書</a>
        <span aria-hidden="true">/</span>
        ${topicHub ? `<a href="/phrases/en-ja/topic/${h(topicHub.slug)}">${h(topicHub.title)}</a><span aria-hidden="true">/</span>` : ""}
        <span>${h(phrase.term)}</span>
      </nav>

      <header class="lexa-hero-card">
        <div class="lexa-kicker">
          ${h(KIND_LABELS[phrase.kind])} · ${h(LEVEL_LABELS[phrase.level] || "Lv.2")}${phrase.register ? ` · ${h(phrase.register)}` : ""}${phrase.clips.length >= 2 ? ` · ${phrase.clips.length}シーン収録` : ""}
        </div>
        <h1 class="lexa-h1" lang="${/[ぁ-ん一-龯]/.test(phrase.term) ? "ja" : "en"}">${h(phrase.term)}</h1>
        <p class="lexa-meaning">${h(phrase.meaning)}</p>

        ${renderUsageChips(phrase.usage)}
        <div class="lexa-hero-actions">
          <button type="button" class="btn btn-primary lexa-save-btn" data-save-slug="${h(phrase.slug)}" data-save-term="${h(phrase.term)}" data-save-meaning="${h(phrase.meaning)}" data-save-en="${h(firstClip?.en || "")}" data-save-ja="${h(firstClip?.ja || "")}" data-save-deck="${h(phrase.deckId)}" aria-pressed="false">
            <span data-save-label>＋ 復習トレイに保存</span>
          </button>
          <button type="button" class="btn btn-secondary" hidden data-say-text="${h(phrase.term)}" data-say-lang="en-US">🔊 発音を聞く</button>
          <button type="button" class="btn btn-secondary" data-export-single="${h(exportRow)}">CSV保存</button>
        </div>
      </header>

      ${renderVideoPlayer(`player-${phrase.slug}`, phrase.clips, {
        targetTerm: phrase.term,
        deckId: phrase.deckId,
        phraseSlug: phrase.slug,
      })}

      <section class="lexa-panel">
        <h2>使い方とニュアンス</h2>
        <p class="usage-note">${h(note)}</p>
        ${phrase.enDef ? `<p style="margin-top:10px;font-size:13.5px;color:var(--text-soft);">英語定義: <span lang="en">${h(phrase.enDef)}</span></p>` : ""}
      </section>

      ${guide ? renderExchange(guide) : ""}
      ${compare ? `<a class="lexa-chip-link" href="/phrases/en-ja/compare/${h(compare.slug)}">${h(compare.title)} →</a>` : ""}
      ${renderSenseBreakdown(phrase)}

      ${
        phrase.extraExamples?.length
          ? `<section class="lexa-panel">
              <h2>場面別の例文</h2>
              ${phrase.extraExamples
                .map(
                  ([label, en, ja]) => `<div class="lexa-example-box">
                    <small style="font-size:12px;font-weight:700;color:var(--text-soft);">${h(label)}</small>
                    <p class="lexa-example-en" lang="en">${h(en)}</p>
                    <details data-track-translation><summary style="font-size:13.5px;cursor:pointer;">日本語訳を確認</summary><p style="margin-top:6px;">${h(ja)}</p></details>
                  </div>`,
                )
                .join("")}
            </section>`
          : ""
      }

      <section id="check" class="lexa-panel" hidden>
        <div class="lexa-kicker">10秒チェック · 1問</div>
        <h2>${h(quizQ)}</h2>
        <div id="options"></div>
        <p id="feedback" role="status" style="margin-top:12px;font-weight:600;"></p>
        <script type="application/json" id="practice-data">${saveItemJson}</script>
      </section>

      ${renderHandoff(phrase.deckId, "web_phrase_en_ja", providerToken)}

      ${(() => {
        const linked = getArticlesForPhrase(phrase.slug);
        if (!linked.length) return "";
        return `<section class="lexa-panel" style="margin-top:24px;">
          <div class="lexa-kicker">LEXA リアル英語</div>
          <h2>この表現を深く解説している特集記事</h2>
          <div class="lexa-chip-row">
            ${linked
              .map(
                (a) => `<a class="lexa-chip-link" href="/phrases/en-ja/articles/${h(a.slug)}">${h(a.title)}</a>`,
              )
              .join("")}
          </div>
        </section>`;
      })()}

      ${related.length ? `<section class="phrase-next">
        <h2>あわせて覚えたい英語表現</h2>
        ${renderRelatedCards(related)}
      </section>` : ""}
    </article>
  </div>`;

  return renderPageShell({
    uiLocale: "ja",
    title: `${phrase.term} の意味・使い方と動画例文｜LEXA`,
    description: `${phrase.term}｜${note}`.slice(0, 160),
    canonicalUrl,
    robots: "index, follow",
    ogType: "article",
    ogImage,
    jsonLd,
    bodyHtml,
    scriptsHtml: `<script defer src="/lexa-player.js"></script>`,
    providerToken,
  });
}

export function renderComparePage(compare: CompareEntry, siteUrl = SITE_URL, providerToken?: string): string {
  const origin = siteUrl.replace(/\/+$/, "");
  const canonicalUrl = `${origin}/phrases/en-ja/compare/${compare.slug}`;
  const related = compare.relatedSlugs
    .map((s) => PHRASE_MAP.get(s))
    .filter((x): x is PhraseEntry => Boolean(x));

  const [quizQ, quizA, quizWrong] = compare.quiz;

  const bodyHtml = `<div class="container" data-lexa-page="${h(compare.slug)}">
    <article class="lexa-article">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/phrases/en-ja">英語フレーズ辞書</a>
        <span aria-hidden="true">/</span>
        <a href="/phrases/en-ja/compare">使い分け</a>
      </nav>

      <header class="lexa-hero-card">
        <div class="lexa-kicker">使い分け · ${h(LEVEL_LABELS[compare.level] || "Lv.2")}</div>
        <h1 class="lexa-h1">${h(compare.title)}</h1>
        <p class="lexa-summary">${h(compare.meaning)}</p>
      </header>

      <section class="lexa-panel">
        <h2>例文で聴き比べる</h2>
        <p class="lexa-example-en" lang="en">${h(compare.en)}</p>
        <p style="margin-top:8px;">${h(compare.ja)}</p>
        <div style="margin-top:14px;">
          <button type="button" class="btn btn-secondary" hidden data-say-text="${h(compare.en)}" data-say-lang="en-US">🔊 例文の発音を聞く</button>
        </div>
      </section>

      ${compare.clips.length ? renderVideoPlayer(`compare-${compare.slug}`, compare.clips, { deckId: compare.deckId }) : ""}

      <section class="lexa-panel">
        <h2>ニュアンスの違い</h2>
        <p>${h(compare.note)}</p>
        ${
          compare.extraExamples?.length
            ? `<div style="margin-top:18px;">
                ${compare.extraExamples
                  .map(
                    ([label, en, ja]) => `<div class="lexa-example-box">
                      <small style="font-size:12px;font-weight:700;color:var(--text-soft);">${h(label)}</small>
                      <p class="lexa-example-en" lang="en">${h(en)}</p>
                      <p style="font-size:14px;">${h(ja)}</p>
                    </div>`,
                  )
                  .join("")}
              </div>`
            : ""
        }
      </section>

      <section id="check" class="lexa-panel" hidden>
        <div class="lexa-kicker">確認クイズ · 1問</div>
        <h2>${h(quizQ)}</h2>
        <div id="options"></div>
        <p id="feedback" role="status" style="margin-top:12px;font-weight:600;"></p>
        <script type="application/json" id="practice-data">${safeJsonLd({ answer: quizA, wrong: [quizWrong], note: compare.note })}</script>
      </section>

      ${renderHandoff(compare.deckId, "web_phrase_compare", providerToken)}

      ${
        related.length
          ? `<section style="margin-top:34px;">
              <h2 style="font-size:20px;font-weight:800;margin:0 0 14px;">関連フレーズを動画で学ぶ</h2>
              ${renderRelatedCards(related)}
            </section>`
          : ""
      }
    </article>
  </div>`;

  return renderPageShell({
    uiLocale: "ja",
    title: `${compare.title}｜ニュアンス・動画例文｜LEXA`,
    description: `${compare.meaning} ${compare.note}`.slice(0, 160),
    canonicalUrl,
    robots: "index, follow",
    ogType: "article",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "LEXA", item: `${origin}/ja/` },
          { "@type": "ListItem", position: 2, name: "英語フレーズ辞書", item: `${origin}/phrases/en-ja` },
          { "@type": "ListItem", position: 3, name: compare.title, item: canonicalUrl },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: compare.title,
            acceptedAnswer: { "@type": "Answer", text: `${compare.meaning} ${compare.note}` },
          },
        ],
      },
    ],
    bodyHtml,
    scriptsHtml: `<script defer src="/lexa-player.js"></script>`,
    providerToken,
  });
}

export function renderTopicHubPage(topic: TopicHubEntry, siteUrl = SITE_URL, providerToken?: string): string {
  const origin = siteUrl.replace(/\/+$/, "");
  const canonicalUrl = `${origin}/phrases/en-ja/topic/${topic.slug}`;
  const phrases = topic.phraseSlugs
    .map((s) => PHRASE_MAP.get(s))
    .filter((x): x is PhraseEntry => Boolean(x));
  const scenes = topic.sceneSlugs
    .map((s) => SCENE_MAP.get(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const deckId = topic.legacyTopic?.deckId || phrases[0]?.deckId || "8c2a2c47-2174-4b60-b689-6c21795315ce";

  const topicKind: TopicKind = topic.topicKind || "situational";
  const topicKindLabel = TOPIC_KIND_LABELS[topicKind];
  const sceneHeading =
    topicKind === "pragmatic"
      ? "関連ジャンルの動画シーンで実際の掛け合いを聴く"
      : "このジャンルの動画シーン";

  const bodyHtml = `<div class="container" data-lexa-page="${h(topic.slug)}">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/phrases/en-ja">英語フレーズ辞書</a>
      <span aria-hidden="true">/</span>
      <a href="/phrases/en-ja/topic">場面別</a><span aria-hidden="true">/</span>
      <span>${h(topic.title)}</span>
    </nav>

    <header class="lexa-hero-card">
      <div class="lexa-kicker"><span class="lexa-topic-kind-badge">${h(topicKindLabel)}</span> · ${phrases.length}表現</div>
      <h1 class="lexa-h1">${h(topic.title)}</h1>
      <p class="lexa-summary">${h(topic.description)}</p>
    </header>

    ${
      topic.legacyTopic
        ? `<section class="lexa-panel">
            <h2>会話の組み立て例</h2>
            <p class="lexa-example-en" lang="en">${h(topic.legacyTopic.en)}</p>
            <p style="margin-top:8px;">${h(topic.legacyTopic.ja)}</p>
            <p style="margin-top:12px;">${h(topic.legacyTopic.note)}</p>
          </section>`
        : ""
    }

    <section style="margin-top:26px;">
      <h2 style="font-size:21px;font-weight:800;margin:0 0 14px;">収録フレーズ（${phrases.length}件）</h2>
      ${renderRelatedCards(phrases)}
    </section>

    ${
      scenes.length
        ? `<section style="margin-top:34px;">
            <h2 style="font-size:21px;font-weight:800;margin:0 0 14px;">${h(sceneHeading)}</h2>
            <div class="lexa-card-grid">
              ${scenes
                .map(
                  (s) => `<a class="lexa-phrase-card" href="/scenes/en-ja/${h(s.slug)}">
                    <div>
                      <small>${h(s.channel)} · ${Math.round(s.end - s.start)}秒 · ${h(LEVEL_LABELS[s.level] || "Lv.2")}</small>
                      <strong>${h(s.titleJa)}</strong>
                      <span>${s.lines.length}セリフ・全単語タップ辞書付き</span>
                    </div>
                  </a>`,
                )
                .join("")}
            </div>
          </section>`
        : ""
    }

    ${(() => {
      const linked = getArticlesForTopic(topic.slug);
      if (!linked.length) return "";
      return `<section class="lexa-panel" style="margin-top:24px;">
        <div class="lexa-kicker">LEXA リアル英語</div>
        <h2>このテーマを深掘りする特集記事</h2>
        <div class="lexa-chip-row">
          ${linked
            .map(
              (a) => `<a class="lexa-chip-link" href="/phrases/en-ja/articles/${h(a.slug)}">${h(a.title)}</a>`,
            )
            .join("")}
        </div>
      </section>`;
    })()}

    ${renderHandoff(deckId, "web_phrase_topic", providerToken)}
  </div>`;

  return renderPageShell({
    uiLocale: "ja",
    title: `${topic.title}｜動画例文付きまとめ｜LEXA`,
    description: topic.description,
    canonicalUrl,
    robots: "index, follow",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "LEXA", item: `${origin}/ja/` },
          { "@type": "ListItem", position: 2, name: "英語フレーズ辞書", item: `${origin}/phrases/en-ja` },
          { "@type": "ListItem", position: 3, name: topic.title, item: canonicalUrl },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: topic.title,
        description: topic.description,
        url: canonicalUrl,
      },
    ],
    bodyHtml,
    scriptsHtml: `<script defer src="/lexa-player.js"></script>`,
    providerToken,
  });
}

export function renderPhraseQuizPage(siteUrl = SITE_URL, providerToken?: string): string {
  const origin = siteUrl.replace(/\/+$/, "");
  const canonicalUrl = `${origin}/phrases/en-ja/quiz`;
  const quizCards = WEB_CORPUS_EN_JA.phrases
    .filter((p) => p.quiz.length >= 3 && (p.legacyKind === "phrase" || p.clips.length >= 2))
    .slice(0, 120)
    .map((p) => ({
      slug: p.slug,
      term: p.term,
      meaning: p.quiz[1],
      wrong: p.quiz.slice(2).filter(Boolean),
      en: p.clips[0]?.en || "",
      ja: p.clips[0]?.ja || "",
      note: usageNote(p),
      deckId: p.deckId,
      group: p.legacyGroup ?? 0,
    }));

  const bodyHtml = `<div class="container" data-lexa-page="quiz">
    <article class="lexa-article">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/phrases/en-ja">英語フレーズ辞書</a>
        <span aria-hidden="true">/</span>
        <span>15問フレーズ診断</span>
      </nav>
      <header class="lexa-hero-card">
        <div class="lexa-kicker">無料診断 · 15問</div>
        <h1 class="lexa-h1">英会話フレーズ診断</h1>
        <p class="lexa-summary">実際の会話表現15問を出題。間違えたフレーズはその場で動画ループ解説へ飛び、復習トレイに保存してiPhone版LEXAへ持ち帰れます。</p>
      </header>
      <section class="lexa-panel" id="quiz-stage" aria-live="polite">
        <button type="button" class="btn btn-primary" id="start-quiz">15問の診断を始める →</button>
        <noscript><p style="margin-top:12px;">診断にはJavaScriptが必要です。<a href="/phrases/en-ja">英語フレーズ辞書を開く</a></p></noscript>
      </section>
      <script type="application/json" id="quiz-cards-data">${safeJsonLd(quizCards)}</script>
      ${renderHandoff("8c2a2c47-2174-4b60-b689-6c21795315ce", "web_phrase_quiz", providerToken)}
    </article>
  </div>`;

  return renderPageShell({
    uiLocale: "ja",
    title: "英会話フレーズ診断｜無料の15問クイズ｜LEXA",
    description: "日常・仕事・旅行・ドラマのリアルな英語表現15問で理解度をチェック。間違えた表現は動画ループ付きで復習できます。",
    canonicalUrl,
    robots: "index, follow",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Quiz",
        name: "英会話フレーズ診断｜無料の15問",
        url: canonicalUrl,
        inLanguage: "ja",
      },
    ],
    bodyHtml,
    scriptsHtml: `<script defer src="/lexa-player.js"></script>`,
    providerToken,
  });
}

export function renderPhraseNotFound(siteUrl = SITE_URL, providerToken?: string): string {
  const origin = siteUrl.replace(/\/+$/, "");
  return renderPageShell({
    uiLocale: "ja",
    title: "フレーズが見つかりませんでした｜LEXA",
    description: "指定されたページは見つかりませんでした。",
    canonicalUrl: `${origin}/phrases/en-ja`,
    robots: "noindex, nofollow",
    bodyHtml: `<div class="container" style="max-width:560px;">
      <section class="surface" style="text-align:center;padding:44px 24px;">
        <h1 class="page-title" style="font-size:24px;">このページは見つかりませんでした</h1>
        <p class="page-subtitle" style="margin:10px auto 0;">URLが変更されたか、削除された可能性があります。</p>
        <div style="margin-top:22px;">
          <a href="/phrases/en-ja" class="btn btn-primary">英語フレーズ辞書へ</a>
        </div>
      </section>
    </div>`,
    providerToken,
  });
}
