import { studyText } from "./study-terms.ts";
import { LAB_ARTICLES_EN_JA } from "./articles-data.ts";
import {
  LAB_ARTICLE_TYPE_LABELS,
  LAB_CATEGORY_META,
  type LabArticle,
  type LabArticleBlock,
  type LabCategory,
} from "./articles-types.ts";
import { WEB_CORPUS_EN_JA } from "./corpus-generated.ts";
import type { PhraseClipSample, PhraseEntry } from "./corpus-types.ts";
import { canonicalDeckPath } from "./featured-decks.ts";
import { escapeHtml as h, renderPageShell, safeJsonLd } from "./html.ts";
import {
  APP_STORE_URL,
  appStoreCampaignUrl,
  SITE_URL,
} from "./shared-decks.ts";

const PHRASE_MAP = new Map(WEB_CORPUS_EN_JA.phrases.map((p) => [p.slug, p]));
const COMPARE_MAP = new Map(WEB_CORPUS_EN_JA.compares.map((c) => [c.slug, c]));
const TOPIC_MAP = new Map(WEB_CORPUS_EN_JA.topics.map((t) => [t.slug, t]));

function renderInlineVideoPlayer(
  playerId: string,
  clips: PhraseClipSample[],
  options: { targetTerm?: string; deckId?: string; phraseSlug?: string; senseId?: string } = {},
): string {
  if (!clips.length) return "";
  const first = clips[0];
  const dur = Math.max(1, Math.round(first.lineEnd - first.lineStart));
  const tabsHtml =
    clips.length > 1
      ? `<div class="lexa-scene-tabs" role="tablist" aria-label="動画シーン切替">
          ${clips
            .map(
              (c, i) =>
                `<button type="button" role="tab" aria-selected="${i === 0}" class="lexa-scene-tab${i === 0 ? " is-active" : ""}" data-scene-idx="${i}">Scene ${i + 1}${c.channel ? `: ${h(c.channel.slice(0, 18))}` : ""}</button>`,
            )
            .join("")}
        </div>`
      : "";

  const payload = {
    targetTerm: options.targetTerm || "",
    deckId: options.deckId || "",
    phraseSlug: options.phraseSlug || "",
    senseId: options.senseId || first.senseId || "",
    scenes: clips,
  };

  return `<section class="lexa-player" id="${h(playerId)}" aria-label="動画フレーズプレーヤー">
    ${tabsHtml}
    <div class="lexa-stage" data-orientation="${first.orientation}">
      <div class="lexa-yt-mount"></div>
      <button type="button" class="lexa-facade" aria-label="${h(first.en)} をループ再生">
        <img src="https://i.ytimg.com/vi/${h(first.videoId)}/hqdefault.jpg" alt="" loading="lazy" decoding="async">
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

function renderSaveButton(
  term: string,
  meaning: string,
  deckId: string,
  opts: { slug?: string; en?: string; ja?: string; short?: boolean } = {},
): string {
  return `<button type="button" class="btn btn-secondary lexa-save-btn${opts.short ? " is-compact" : ""}" data-save-term="${h(term)}" data-save-meaning="${h(meaning)}" data-save-slug="${h(opts.slug || "")}" data-save-en="${h(opts.en || "")}" data-save-ja="${h(opts.ja || "")}" data-save-deck="${h(deckId)}"${opts.short ? ' data-save-short="1"' : ""} aria-pressed="false">
    <span data-save-label>${opts.short ? "＋ 保存" : "＋ 復習トレイに保存"}</span>
  </button>`;
}

function renderArticleHandoff(article: LabArticle, providerToken?: string): string {
  const catMeta = LAB_CATEGORY_META[article.category];
  const storeUrl = appStoreCampaignUrl(catMeta.campaignToken, APP_STORE_URL, providerToken);
  const deckPath = canonicalDeckPath(article.deckId);
  return `<aside class="journal-app">
    <img src="/learn-store.svg" width="111" height="111" alt="iPhoneで読み取ってLEXAをApp Storeで開く">
    <strong>いつものスクロールを、英語学習に。</strong>
    <p>SNSを見るような感覚で、ネイティブが実際に使う英語を学ぼう。</p>
    <a href="${h(storeUrl)}">App StoreでLEXAを見る ↗</a>
    <a data-deck-link href="${h(deckPath)}">関連する単語帳を見る</a>
  </aside>`;
}

function renderDialogue(lines: { en: string; ja: string; speaker?: string }[], slug?: string): string {
  return `<div class="lab-dialogue">${lines.map((line, i) =>
    `<div class="lab-bubble" aria-label="${h(line.speaker || (i % 2 ? "話者B" : "話者A"))}">${line.speaker ? `<small>${h(line.speaker)}</small>` : ""}<b lang="en">${studyText(line.en, slug)}</b><span>${h(line.ja)}</span></div>`
  ).join("")}</div>`;
}

function renderArticleBlock(
  block: LabArticleBlock,
  blockIdx: number,
  article: LabArticle,
): string {
  const sectionId = block.id || `sec-${blockIdx}`;
  switch (block.kind) {
    case "prose": {
      const calloutHtml = block.callout
        ? `<div class="lab-callout is-${h(block.callout.tone)}">
            <strong>${h(block.callout.title)}</strong>
            <p>${h(block.callout.body)}</p>
          </div>`
        : "";
      return `<section class="lexa-panel" id="${h(sectionId)}">
        ${block.heading ? `<h2>${h(block.heading)}</h2>` : ""}
        ${block.paragraphs.map((p) => `<p class="lab-prose-p">${h(p)}</p>`).join("")}
        ${calloutHtml}
      </section>`;
    }

    case "dialogues":
      return `<section class="lexa-panel" id="${h(sectionId)}">
        <h2>${h(block.heading)}</h2>
        ${block.scenes.map(scene => `<div class="lab-scene">
          ${scene.setting ? `<h3>${h(scene.setting)}</h3>` : ""}
          ${renderDialogue(scene.lines)}
          ${scene.note ? `<p>${h(scene.note)}</p>` : ""}
        </div>`).join("")}
      </section>`;

    case "grammar_contrast": {
      return `<section class="lexa-panel" id="${h(sectionId)}">
        <h2>${h(block.heading)}</h2>
        <div class="lab-table-wrap">
          <table class="lab-table">
            <thead>
              <tr>
                <th>形</th>
                <th>文法的説明</th>
                <th>ニュアンス・効果</th>
                <th>例</th>
              </tr>
            </thead>
            <tbody>
              ${block.rows
                .map(
                  (r) => `<tr>
                    <td><strong lang="en">${h(r.form)}</strong></td>
                    <td>${h(r.grammarLabel)}</td>
                    <td>${h(r.nuance)}</td>
                    <td><div lang="en" style="font-weight:700;">${h(r.exampleEn)}</div><div style="font-size:12.5px;color:var(--text-muted);">${h(r.exampleJa)}</div></td>
                  </tr>`,
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>`;
    }

    case "comparison_matrix": {
      return `<section class="lexa-panel" id="${h(sectionId)}">
        <h2>${h(block.heading)}</h2>
        <div class="lab-prompt-box">
          <span class="lexa-crafted-badge">オリジナル会話例（${h(block.promptContext.speaker)}）</span>
          <p class="lexa-example-en" lang="en">${h(block.promptContext.en)}</p>
          <p style="margin:4px 0 0;font-size:13.5px;color:var(--text-muted);">${h(block.promptContext.ja)}</p>
        </div>
        <div class="lab-compare-list">
          ${block.items
            .map((item, idx) => {
              const mediaHtml = item.clip
                ? renderInlineVideoPlayer(`art-${article.slug}-cmp-${idx}`, [item.clip], {
                    targetTerm: item.term,
                    deckId: article.deckId,
                    phraseSlug: item.phraseSlug,
                    senseId: item.senseId,
                  })
                : item.craftedDialogue
                  ? `<div class="lexa-crafted-box">
                      <span class="lexa-crafted-badge">オリジナル会話例</span>
                      ${item.craftedDialogue.setupJa ? `<p>${h(item.craftedDialogue.setupJa)}</p>` : ""}
                      <p class="lexa-example-en" lang="en">${h(item.craftedDialogue.lineEn)}</p>
                      <p>${h(item.craftedDialogue.lineJa)}</p>
                    </div>`
                  : "";
              const termEl = item.phraseSlug
                ? `<a class="lab-term-link" href="/phrases/en-ja/${h(item.phraseSlug)}" lang="en">${h(item.term)} →</a>`
                : `<strong lang="en">${h(item.term)}</strong>`;
              return `<div class="lab-compare-card">
                <div class="lab-compare-head">
                  <div>
                    <div class="lab-compare-term">${termEl}</div>
                    <div class="lab-compare-meta">${h(item.role)} · 距離感: ${h(item.warmth)}</div>
                  </div>
                  ${renderSaveButton(item.term, item.role, article.deckId, {
                    slug: item.phraseSlug,
                    en: item.clip?.en || item.replyEn,
                    ja: item.clip?.ja || item.replyJa,
                    short: true,
                  })}
                </div>
                <p class="lab-compare-reply"><span lang="en"><strong>${h(item.replyEn)}</strong></span><br><span>${h(item.replyJa)}</span></p>
                <p class="lexa-sense-note">${h(item.note)}</p>
                ${mediaHtml}
              </div>`;
            })
            .join("")}
        </div>
      </section>`;
    }

    case "pattern_showcase": {
      const offset = article.blocks.slice(0, blockIdx).reduce((n, previous) =>
        n + (previous.kind === "pattern_showcase" ? previous.items.length : 0), 0);
      return `<section class="lexa-panel" id="${h(sectionId)}">
        <h2>${h(block.heading)}</h2>
        ${block.intro ? `<p class="lab-prose-p">${studyText(block.intro, article.slug)}</p>` : ""}
        <div class="lab-pattern-list">
          ${block.items
            .map((item, idx) => {
              if (!item.clip && item.craftedDialogue && !item.craftedDialogue.setupEn &&
                  item.patternTitle === item.craftedDialogue.lineJa && item.term === item.craftedDialogue.lineEn) {
                return `<article class="lab-pattern-card" id="${h(item.id)}">
                  <div class="lab-compare-head">
                    <h3 class="lexa-sense-gloss" lang="en">${h(item.term)}</h3>
                    ${renderSaveButton(item.term, item.patternTitle, article.deckId, {
                      en: item.term, ja: item.patternTitle, slug: item.phraseSlug, short: true,
                    })}
                  </div>
                  <p>${h(item.patternTitle)}</p>
                  <p class="lexa-sense-note">${h(item.note)}</p>
                </article>`;
              }
              const mediaHtml = item.clip
                ? renderInlineVideoPlayer(`art-${article.slug}-pat-${idx}`, [item.clip], {
                    targetTerm: item.term,
                    deckId: article.deckId,
                    phraseSlug: item.phraseSlug,
                    senseId: item.senseId,
                  })
                : item.craftedDialogue
                  ? renderDialogue([
                      ...(item.craftedDialogue.setupEn ? [{
                        en: item.craftedDialogue.setupEn,
                        ja: item.craftedDialogue.setupJa || "",
                      }] : []),
                      { en: item.craftedDialogue.lineEn, ja: item.craftedDialogue.lineJa },
                    ])
                  : "";
              if (item.story) {
                const { turns, intro, alternate } = item.story;
                const saved = turns.find(line => line.en === item.term)!;
                return `<section class="journal-scene" id="${h(item.id)}">
                  <h3><span>${String(offset + idx + 1).padStart(2, "0")}</span>${h(item.patternTitle)}</h3>
                  ${intro ? `<p class="lab-prose-p">${h(intro)}</p>` : ""}
                  ${renderDialogue(turns, article.slug)}
                  ${item.note.split("\n").filter(Boolean).map(note => `<p class="lab-prose-p">${studyText(note, article.slug)}</p>`).join("")}
                  ${alternate ? renderDialogue([alternate]) : ""}
                  ${mediaHtml}
                  ${renderSaveButton(item.term, saved.ja, article.deckId, {
                    en: saved.en, ja: saved.ja, short: true,
                  })}
                </section>`;
              }
              const termLink = item.phraseSlug
                ? `<a class="lab-term-link" href="/phrases/en-ja/${h(item.phraseSlug)}" lang="en">${h(item.term)} の動画辞書 →</a>`
                : "";
              return `<article class="lab-pattern-card" id="${h(item.id)}">
                <div class="lab-compare-head">
                  <div>
                    <h3 class="lexa-sense-gloss">${h(item.patternTitle)}</h3>
                  </div>
                  ${renderSaveButton(item.term, item.patternTitle, article.deckId, {
                    slug: item.phraseSlug,
                    en: item.clip?.en || item.craftedDialogue?.lineEn || "",
                    ja: item.clip?.ja || item.craftedDialogue?.lineJa || "",
                    short: true,
                  })}
                </div>
                ${mediaHtml}
                <p class="lexa-sense-note">${h(item.note)}</p>
                ${termLink ? `<p style="margin:8px 0 0;font-size:13px;font-weight:700;">${termLink}</p>` : ""}
              </article>`;
            })
            .join("")}
        </div>
      </section>`;
    }

    case "corpus_methodology": {
      return `<section class="lexa-panel lab-methodology" id="${h(sectionId)}">
        <div class="lexa-kicker">調査方法</div>
        <h2>${h(block.corpusName)}</h2>
        <div class="lab-stat-grid">
          <div class="lab-stat"><strong>${block.totalClips.toLocaleString("en-US")}</strong><span>対象動画クリップ</span></div>
          <div class="lab-stat"><strong>${block.totalLines.toLocaleString("en-US")}</strong><span>総発話（字幕行）</span></div>
          <div class="lab-stat"><strong>${block.matchedUtterances.toLocaleString("en-US")}</strong><span>該当発話数</span></div>
          <div class="lab-stat"><strong>${block.matchedClips.toLocaleString("en-US")}</strong><span>出現クリップ数</span></div>
        </div>
        <p style="margin:12px 0 0;font-size:13.5px;color:var(--text-muted);"><strong>集計日:</strong> ${h(block.evaluatedAt)} / <strong>抽出方法:</strong> ${h(block.selectionMethod)}</p>
        <p style="margin:8px 0 0;font-size:13px;color:var(--text-soft);"><strong>注意点・限界:</strong> ${h(block.limitations)}</p>
      </section>`;
    }

    case "data_breakdown": {
      const maxVal = Math.max(...block.rows.map((r) => r.value), 1);
      return `<section class="lexa-panel" id="${h(sectionId)}">
        <h2>${h(block.heading)}</h2>
        <p style="font-size:13.5px;color:var(--text-muted);margin:4px 0 14px;">${h(block.caption)}</p>
        <div class="lab-bars" role="img" aria-label="${h(block.heading)}（単位: ${h(block.unit)}）">
          ${block.rows
            .map((r) => {
              const pct = Math.max(2, Math.round((r.value / maxVal) * 100));
              return `<div class="lab-bar-row">
                <div class="lab-bar-label">
                  <strong>${h(r.label)}</strong>
                  ${r.sublabel ? `<span>${h(r.sublabel)}</span>` : ""}
                </div>
                <div class="lab-bar-track"><div class="lab-bar-fill" style="width:${pct}%"></div></div>
                <div class="lab-bar-value">${h(r.displayValue)}</div>
              </div>`;
            })
            .join("")}
        </div>
      </section>`;
    }

    case "video_spotlight": {
      return `<section class="lexa-panel" id="${h(sectionId)}">
        ${block.heading ? `<h2>${h(block.heading)}</h2>` : ""}
        <p style="font-size:14px;color:var(--text-muted);margin:6px 0 0;">${h(block.caption)}</p>
        ${renderInlineVideoPlayer(`art-${article.slug}-spot-${blockIdx}`, block.clips, {
          targetTerm: block.targetTerm,
          deckId: article.deckId,
          phraseSlug: block.phraseSlug,
          senseId: block.senseId,
        })}
      </section>`;
    }

    case "interactive_quiz": {
      const quizJson = safeJsonLd({
        quizId: block.quizId,
        deckId: article.deckId,
        questions: block.questions,
      });
      return `<section class="lexa-panel lab-quiz-panel" id="${h(sectionId)}" data-lexa-quiz="${h(block.quizId)}">
        <div class="lexa-kicker">使い方クイズ · ${block.questions.length}問</div>
        <h2>${h(block.heading)}</h2>
        <p style="font-size:14px;color:var(--text-muted);margin:6px 0 14px;">${h(block.description)}</p>
        <div class="lab-quiz-stage" aria-live="polite">
          <noscript><p>クイズを利用するにはJavaScriptを有効にしてください。</p></noscript>
        </div>
        <script type="application/json" class="lexa-quiz-json">${quizJson}</script>
      </section>`;
    }
  }
}

function featurePhoto(article: LabArticle): string {
  const sandwich = article.slug === "english-humor-patterns";
  if (!sandwich && article.slug !== "because-noun") return "";
  return `<figure class="issue-photo">
    <img src="/assets/${sandwich ? "sandwich-counter" : "third-coffee"}.webp" alt="${sandwich ? "サンドイッチ店でメニューとスマホを真剣に見比べる友達を二人が見守っている" : "空の紙カップが二つ並ぶ机で、三杯目のコーヒーを手に取る"}" width="1536" height="1024" fetchpriority="high">
    <figcaption>AI生成イメージ</figcaption>
  </figure>`;
}

export function renderArticlesHubPage(
  siteUrl = SITE_URL,
  providerToken?: string,
  articles: LabArticle[] = LAB_ARTICLES_EN_JA,
): string {
  const origin = siteUrl.replace(/\/+$/, "");
  const canonicalUrl = `${origin}/phrases/en-ja/articles`;

  const categories = Object.entries(LAB_CATEGORY_META) as [
    LabCategory,
    (typeof LAB_CATEGORY_META)[LabCategory],
  ][];
  const activeCategories = categories.filter(([cat]) => articles.some((a) => a.category === cat))
    .sort(([a], [b]) => articles.findIndex(x => x.category === a) - articles.findIndex(x => x.category === b));

  // Keep each topic together so a fragment link lands at the start of its group.
  const ordered = activeCategories.flatMap(([cat]) => articles.filter(a => a.category === cat));
  const bodyHtml = `<div class="container" data-lexa-page="articles-hub" data-lexa-ct="seo_lab_hub">
    <header class="issue-heading">
      <h1>LEXA リアル英語</h1>
      <nav aria-label="話題別の目次">
        ${activeCategories.map(([cat, meta]) =>
          `<a href="#cat-${h(cat)}">${h(meta.ja)}</a>`
        ).join("")}
      </nav>
    </header>
    ${articles.length ? ordered.map((a) => {
      const photo = featurePhoto(a);
      const anchor = articles.find(other => other.category === a.category) === a
        ? ` id="cat-${h(a.category)}"` : "";
      return `<a class="issue-story${photo ? " issue-feature" : ""}"${anchor} href="/phrases/en-ja/articles/${h(a.slug)}">
        ${photo || `<span class="issue-quote" lang="en">${h(a.eyebrow)}</span>`}
        <div>
          <small>${h(LAB_ARTICLE_TYPE_LABELS[a.articleType])}　/　${a.readingMinutes}分</small>
          <h2>${h(a.title)}</h2>
          <p>${h(a.description)}</p>
        </div>
      </a>`;
    }).join("") : '<p>特集記事を準備中です。</p>'}
    <nav class="issue-more" aria-label="ほかの教材">
      <a href="/phrases/en-ja">英語フレーズ辞書</a>
      <a href="/scenes/en-ja">動画シーン集</a>
      <a href="/phrases/en-ja/quiz">15問診断</a>
    </nav>

    <section class="lexa-panel" style="margin-top:28px;">
      <h2>編集方針とデータ検証</h2>
      <p style="font-size:14px;color:var(--text-muted);margin:6px 0 0;">動画を集計した記事では、対象と数え方も紹介します。</p>
    </section>

    ${renderHandoffFallback(providerToken)}
  </div>`;

  return renderPageShell({
    uiLocale: "ja",
    title: "LEXA リアル英語｜英語の冗談・相づち・言い回し",
    description:
      "英語で冗談を言うには？ 相づちや皮肉のニュアンスを会話例と動画で聞き比べます。",
    canonicalUrl,
    robots: "index, follow",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "LEXA", item: `${origin}/ja/` },
          { "@type": "ListItem", position: 2, name: "英語フレーズ辞書", item: `${origin}/phrases/en-ja` },
          { "@type": "ListItem", position: 3, name: "LEXA リアル英語", item: canonicalUrl },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "LEXA リアル英語",
        description: "教科書の外にあるリアルな英語を構造と動画で解き明かす特集メディア。",
        url: canonicalUrl,
        inLanguage: "ja",
      },
      ...(articles.length
        ? [
            {
              "@context": "https://schema.org",
              "@type": "ItemList",
              itemListElement: ordered.map((a, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: a.title,
                url: `${origin}/phrases/en-ja/articles/${a.slug}`,
              })),
            },
          ]
        : []),
    ],
    bodyHtml,
    scriptsHtml: `<script defer src="/lexa-player.js"></script>`,
    providerToken,
  });
}

function renderHandoffFallback(providerToken?: string): string {
  const storeUrl = appStoreCampaignUrl("seo_lab_hub", APP_STORE_URL, providerToken);
  return `<aside class="lexa-handoff">
    <img width="96" height="96" src="/learn-store.svg" alt="iPhone版LEXAのApp Store QRコード">
    <div class="lexa-handoff-copy">
      <strong>いつものスクロールを、英語学習に。</strong>
      <p>SNSを見るような感覚で、ネイティブが実際に使う英語を学ぼう。</p>
    </div>
    <div class="lexa-handoff-actions">
      <a class="btn btn-primary" href="${h(storeUrl)}">App Storeで入手（無料）</a>
      <a class="btn btn-secondary" style="background:rgba(255,255,255,0.12);color:#fff;" data-deck-link href="/decks/en-ja/everyday-english-phrases">公式の日常英語デッキを見る</a>
    </div>
  </aside>`;
}

function renderExpressionGuide(article: LabArticle): string {
  const guide = article.expressionGuide;
  if (!guide) return "";
  const examples = article.blocks.flatMap(block =>
    block.kind === "pattern_showcase" ? block.items : []);
  type Row = { scene: string; en: string; ja: string; id?: string };
  const dialogueRows = examples.map((item, i) => {
    const turn = item.story?.turns.find(line => line.en === item.term);
    const scene = guide.scenes[i];
    if (!turn || !scene) throw new Error(`Missing expression for ${article.slug}#${item.id}`);
    return { scene, id: item.id, en: turn.en, ja: turn.ja };
  });
  const table = (caption: string, rows: Row[]) => `
    <table class="expression-table">
      <caption>${h(caption)}</caption>
      <thead><tr><th scope="col">使う場面</th><th scope="col">英語と日本語訳</th></tr></thead>
      <tbody>${rows.map(({ scene, en, ja, id }) => `<tr>
        <th scope="row">${id ? `<a href="#${h(id)}">${h(scene)} ↗</a>` : h(scene)}</th>
        <td><strong lang="en">${studyText(en, article.slug)}</strong>${h(ja)}</td>
      </tr>`).join("")}</tbody>
    </table>`;
  return `<section class="lexa-panel expression-guide" id="expressions">
    <h2>場面別フレーズ一覧</h2>
    ${table("会話に出てきた表現", dialogueRows)}
    ${table("ほかにも使える表現", guide.alternatives.map(([scene, en, ja]) => ({ scene, en, ja })))}
    ${guide.note ? `<p class="lab-prose-p">${h(guide.note)}</p>` : ""}
  </section>`;
}

export function renderArticleDetailPage(
  article: LabArticle,
  siteUrl = SITE_URL,
  providerToken?: string,
  allArticles: LabArticle[] = LAB_ARTICLES_EN_JA,
): string {
  const origin = siteUrl.replace(/\/+$/, "");
  const canonicalUrl = `${origin}/phrases/en-ja/articles/${article.slug}`;
  const ogImage = `${origin}/og/articles/en-ja/${article.slug}`;
  const catMeta = LAB_CATEGORY_META[article.category];

  const tocItems = article.blocks
    .map((b, i) => {
      const heading = "heading" in b ? b.heading : undefined;
      if (!heading) return null;
      return { id: b.id || `sec-${i}`, label: heading };
    })
    .filter((x): x is { id: string; label: string } => Boolean(x));

  if (article.expressionGuide) tocItems.push({ id: "expressions", label: "場面別フレーズ一覧" });

  const relatedPhrases = article.relatedPhraseSlugs
    .map((s) => PHRASE_MAP.get(s))
    .filter((x): x is PhraseEntry => Boolean(x));
  const relatedCompares = (article.relatedCompareSlugs || [])
    .map((s) => COMPARE_MAP.get(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const relatedTopics = (article.relatedTopicSlugs || [])
    .map((s) => TOPIC_MAP.get(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const relatedArticles = (article.relatedArticleSlugs || [])
    .map((s) => allArticles.find((a) => a.slug === s))
    .filter((x): x is LabArticle => Boolean(x) && x!.slug !== article.slug);

  const bodyHtml = `<div class="container" data-lexa-page="${h(article.slug)}" data-lexa-article="${h(article.slug)}" data-lexa-article-category="${h(article.category)}" data-lexa-article-type="${h(article.articleType)}" data-lexa-ct="${h(catMeta.campaignToken)}">
    <article class="lexa-article">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/phrases/en-ja">英語フレーズ辞書</a>
        <span aria-hidden="true">/</span>
        <a href="/phrases/en-ja/articles">LEXA リアル英語</a>
        <span aria-hidden="true">/</span>
        <span>${h(article.eyebrow)}</span>
      </nav>

      <header class="lexa-hero-card">
        <div class="lexa-kicker">
          <span class="lexa-topic-kind-badge">${h(LAB_ARTICLE_TYPE_LABELS[article.articleType])}</span>
          · 読了目安 ${article.readingMinutes}分
        </div>

        <h1 class="lexa-h1 lab-h1">${h(article.title)}</h1>
        <div class="lab-byline">
          <span>${h(article.author.name)}${article.author.role ? `（${h(article.author.role)}）` : ""}</span>
          <span>公開: ${h(article.publishedAt)} / 更新: ${h(article.updatedAt)}</span>
        </div>
      </header>

      ${featurePhoto(article)}
      <section class="lab-lead-answer" aria-label="この記事の結論">
        ${article.opening?.length ? renderDialogue(article.opening) : article.articleType === "corpus_research" ? "<strong>調査結果</strong>" : ""}
        <p>${studyText(article.leadAnswer, article.slug)}</p>
      </section>

      ${
        tocItems.length >= 2
          ? `<details class="lab-toc">
              <summary>目次</summary>
              <ol>
                ${tocItems.map((t) => `<li><a href="#${h(t.id)}">${h(t.label)}</a></li>`).join("")}
              </ol>
            </details>`
          : ""
      }

      ${article.blocks.map((b, i) => renderArticleBlock(b, i, article)).join("")}

      ${renderExpressionGuide(article)}
      ${article.closing ? `<p class="lab-prose-p">${studyText(article.closing, article.slug)}</p>` : ""}

      <section class="lexa-panel lab-sources">
        <h2>出典・参考文献</h2>
        ${article.sourceCredit ? `<small>${h(article.sourceCredit)}</small>` : ""}
        <ul>
          ${article.sources
            .map(
              (s) =>
                `<li>${s.url ? `<a href="${h(s.url)}" target="_blank" rel="noopener noreferrer">${h(s.label)} ↗</a>` : `<strong>${h(s.label)}</strong>`}${s.note ? ` — <span>${h(s.note)}</span>` : ""}</li>`,
            )
            .join("")}
        </ul>
      </section>

      ${
        relatedPhrases.length
          ? `<section style="margin-top:32px;">
              <h2 style="font-size:20px;font-weight:800;margin:0 0 12px;">記事に出てくる表現を動画辞書で確認</h2>
              <div class="lexa-card-grid">
                ${relatedPhrases
                  .map(
                    (p) => `<a class="lexa-phrase-card" href="/phrases/en-ja/${h(p.slug)}">
                      <div>
                        <small>${p.clips.length}シーン収録</small>
                        <strong lang="en">${h(p.term)}</strong>
                        <span>${h(p.meaning)}</span>
                      </div>
                    </a>`,
                  )
                  .join("")}
              </div>
            </section>`
          : ""
      }

      ${
        relatedCompares.length || relatedTopics.length
          ? `<section class="lexa-panel" style="margin-top:24px;">
              <h2>あわせて見たい使い分け・テーマ別ハブ</h2>
              <div class="lexa-chip-row">
                ${relatedCompares
                  .map((c) => `<a class="lexa-chip-link" href="/phrases/en-ja/compare/${h(c.slug)}">${h(c.title)}</a>`)
                  .join("")}
                ${relatedTopics
                  .map((t) => `<a class="lexa-chip-link" href="/phrases/en-ja/topic/${h(t.slug)}">${h(t.title)}</a>`)
                  .join("")}
              </div>
            </section>`
          : ""
      }

      ${
        relatedArticles.length
          ? `<section style="margin-top:32px;">
              <h2 style="font-size:20px;font-weight:800;margin:0 0 12px;">LEXA リアル英語 の関連記事</h2>
              <div class="lab-card-grid">
                ${relatedArticles
                  .map((ra) => {
                    return `<a class="lab-article-card" href="/phrases/en-ja/articles/${h(ra.slug)}">
                      <div class="lab-card-meta">
                        <span>${h(LAB_ARTICLE_TYPE_LABELS[ra.articleType])}</span>
                      </div>
                      <h3>${h(ra.title)}</h3>
                      <p>${h(ra.description)}</p>
                    </a>`;
                  })
                  .join("")}
              </div>
            </section>`
          : ""
      }
      ${article.relatedExamples?.length ? `<section class="lexa-panel journal-next">
        <h2>こういう英語が好きなら</h2>
        ${article.relatedExamples.map(example => `<a href="/phrases/en-ja/articles/${h(example.article)}#${h(example.id)}">
          <b lang="en">${h(example.term)}</b> <span>${h(example.teaser)}</span>
        </a>`).join("")}
      </section>` : ""}
      ${renderArticleHandoff(article, providerToken)}
    </article>
  </div>`;

  // Emit Article + BreadcrumbList only (no VideoObject on text-primary editorial pages).
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "LEXA", item: `${origin}/ja/` },
        { "@type": "ListItem", position: 2, name: "英語フレーズ辞書", item: `${origin}/phrases/en-ja` },
        { "@type": "ListItem", position: 3, name: "LEXA リアル英語", item: `${origin}/phrases/en-ja/articles` },
        { "@type": "ListItem", position: 4, name: article.title, item: canonicalUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.searchDescription ?? article.description,
      image: [ogImage],
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      inLanguage: "ja",
      author: {
        "@type": "Organization",
        name: article.author.name,
        url: origin,
      },
      publisher: {
        "@type": "Organization",
        name: "LEXA",
        url: origin,
        logo: {
          "@type": "ImageObject",
          url: `${origin}/assets/lexa-logo.png`,
        },
      },
      mainEntityOfPage: canonicalUrl,
    },
  ];

  return renderPageShell({
    uiLocale: "ja",
    title: article.seoTitle || `${article.title}｜LEXA リアル英語`,
    description: article.searchDescription ?? article.description,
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
