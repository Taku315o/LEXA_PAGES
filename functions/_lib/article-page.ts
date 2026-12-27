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
import { renderUsageChips } from "./phrase-page.ts";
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
  return `<aside class="lexa-handoff">
    <img width="96" height="96" src="/learn-store.svg" alt="iPhone版LEXAのApp Store QRコード">
    <div class="lexa-handoff-copy">
      <strong>読んだだけで終わらせず、iPhoneのLEXAで身体に染み込ませる。</strong>
      <p>この記事の関連表現は、公式単語帳とSNSを開く前の5問クイズ（FSRS）で復習できます。登録不要・無料で開始できます。</p>
    </div>
    <div class="lexa-handoff-actions">
      <a class="btn btn-primary" href="${h(storeUrl)}">App Storeで入手（無料）</a>
      <a class="btn btn-secondary" style="background:rgba(255,255,255,0.12);color:#fff;" data-deck-link href="${h(deckPath)}">関連する公式単語帳を見る</a>
      <a class="btn btn-secondary" style="background:rgba(255,255,255,0.08);color:#fff;" data-deck-link href="lexa://d/${h(article.deckId)}">アプリで単語帳を開く</a>
    </div>
  </aside>`;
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
          <span class="lexa-crafted-badge">共通の前提シチュエーション（${h(block.promptContext.speaker)}）</span>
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
                ${renderUsageChips(item.usage)}
                ${mediaHtml}
              </div>`;
            })
            .join("")}
        </div>
      </section>`;
    }

    case "pattern_showcase": {
      return `<section class="lexa-panel" id="${h(sectionId)}">
        <h2>${h(block.heading)}</h2>
        <div class="lab-pattern-list">
          ${block.items
            .map((item, idx) => {
              const mediaHtml = item.clip
                ? renderInlineVideoPlayer(`art-${article.slug}-pat-${idx}`, [item.clip], {
                    targetTerm: item.term,
                    deckId: article.deckId,
                    phraseSlug: item.phraseSlug,
                    senseId: item.senseId,
                  })
                : item.craftedDialogue
                  ? `<div class="lexa-crafted-box">
                      <span class="lexa-crafted-badge">オリジナル会話例（実動画なし）</span>
                      ${item.craftedDialogue.setupEn ? `<p style="margin:6px 0 2px;font-size:13.5px;color:var(--text-muted);" lang="en">${h(item.craftedDialogue.setupEn)}</p>` : ""}
                      <p class="lexa-example-en" lang="en">${h(item.craftedDialogue.lineEn)}</p>
                      <p>${h(item.craftedDialogue.lineJa)}</p>
                    </div>`
                  : "";
              const termLink = item.phraseSlug
                ? `<a class="lab-term-link" href="/phrases/en-ja/${h(item.phraseSlug)}" lang="en">${h(item.term)} の動画辞書 →</a>`
                : "";
              return `<article class="lab-pattern-card" id="${h(item.id)}">
                <div class="lab-compare-head">
                  <div>
                    <span class="lexa-sense-role">${h(item.mechanism)}</span>
                    <h3 class="lexa-sense-gloss">${h(item.patternTitle)}</h3>
                  </div>
                  ${renderSaveButton(item.term, item.patternTitle, article.deckId, {
                    slug: item.phraseSlug,
                    en: item.clip?.en || item.craftedDialogue?.lineEn || "",
                    ja: item.clip?.ja || item.craftedDialogue?.lineJa || "",
                    short: true,
                  })}
                </div>
                <p class="lexa-sense-note">${h(item.note)}</p>
                ${termLink ? `<p style="margin:8px 0 0;font-size:13px;font-weight:700;">${termLink}</p>` : ""}
                ${renderUsageChips(item.usage)}
                ${mediaHtml}
              </article>`;
            })
            .join("")}
        </div>
      </section>`;
    }

    case "corpus_methodology": {
      return `<section class="lexa-panel lab-methodology" id="${h(sectionId)}">
        <div class="lexa-kicker">調査方法と対象コーパス（検証済み）</div>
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
        ${renderUsageChips(block.usage)}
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
        <div class="lexa-kicker">インタラクティブ診断 · ${block.questions.length}問</div>
        <h2>${h(block.heading)}</h2>
        <p style="font-size:14px;color:var(--text-muted);margin:6px 0 14px;">${h(block.description)}</p>
        <div class="lab-quiz-stage" aria-live="polite">
          <noscript><p>診断を利用するにはJavaScriptを有効にしてください。</p></noscript>
        </div>
        <script type="application/json" class="lexa-quiz-json">${quizJson}</script>
      </section>`;
    }
  }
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
  const activeCategories = categories.filter(([cat]) => articles.some((a) => a.category === cat));

  const bodyHtml = `<div class="container" data-lexa-page="articles-hub" data-lexa-ct="seo_lab_hub">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/phrases/en-ja">英語フレーズ辞書</a>
      <span aria-hidden="true">/</span>
      <span>LEXA English Lab</span>
    </nav>

    <header class="lexa-hero-card lab-hub-hero">
      <div class="lexa-kicker">LEXA ENGLISH LAB · 教科書の外にある英語</div>
      <h1 class="lexa-h1">生きた英語を、構造と動画で解き明かす。</h1>
      <p class="lexa-summary">単なる単語の訳やスラング一覧ではなく、英語圏のユーモア・省略構文・声色の皮肉・独自動画コーパス分析を体系化し、その場で動画ループ再生＆復習できる研究メディアです。</p>
      <div class="lexa-chip-row" style="margin-top:16px;">
        <a class="btn btn-primary" href="/phrases/en-ja">英語フレーズ辞書（${WEB_CORPUS_EN_JA.phrases.length}表現）</a>
        <a class="btn btn-secondary" href="/scenes/en-ja">動画シーン集</a>
        <a class="btn btn-secondary" href="/phrases/en-ja/quiz">15問診断</a>
      </div>
    </header>

    ${
      activeCategories.length > 0
        ? `<section class="lexa-panel">
            <h2>カテゴリーから読む</h2>
            <div class="lexa-chip-row">
              ${activeCategories
                .map(
                  ([cat, meta]) =>
                    `<a class="lexa-chip-link" href="#cat-${h(cat)}">${h(meta.ja)} <span style="color:var(--text-soft);font-weight:600;">${h(meta.en)}</span></a>`,
                )
                .join("")}
            </div>
          </section>`
        : ""
    }

    <section style="margin-top:26px;">
      <h2 style="font-size:21px;font-weight:800;margin:0 0 14px;">特集記事一覧（${articles.length}本）</h2>
      ${
        articles.length > 0
          ? `<div class="lab-card-grid">
              ${(() => {
                const seenCatIds = new Set<string>();
                return articles
                  .map((a) => {
                    const cat = LAB_CATEGORY_META[a.category];
                    const idAttr = seenCatIds.has(a.category)
                      ? ""
                      : (seenCatIds.add(a.category), ` id="cat-${h(a.category)}"`);
                    return `<a class="lab-article-card"${idAttr} href="/phrases/en-ja/articles/${h(a.slug)}">
                    <div class="lab-card-meta">
                      <span class="lexa-topic-kind-badge">${h(cat.ja)}</span>
                      <span>${h(LAB_ARTICLE_TYPE_LABELS[a.articleType])} · ${a.readingMinutes}分</span>
                    </div>
                    <h3>${h(a.title)}</h3>
                    <p>${h(a.description)}</p>
                    <small>${h(a.updatedAt)} · ${a.relatedPhraseSlugs.length}語連携</small>
                  </a>`;
                  })
                  .join("");
              })()}
            </div>`
          : `<div class="lexa-panel"><p>特集記事を準備中です。まずは<a href="/phrases/en-ja">英語フレーズ辞書</a>をご覧ください。</p></div>`
      }
    </section>

    <section class="lexa-panel" style="margin-top:28px;">
      <h2>編集方針とデータ検証</h2>
      <p style="font-size:14px;color:var(--text-muted);margin:6px 0 0;">すべての記事は、①確認済み動画クリップ（Sense ID一致）とオリジナル会話例を明確に区別し、②日常会話とネットスラングを6軸メタデータで分け、③独自のコーパス分析では対象件数・抽出方法・データの限界を開示しています。</p>
    </section>

    ${renderHandoffFallback(providerToken)}
  </div>`;

  return renderPageShell({
    uiLocale: "ja",
    title: "LEXA English Lab｜教科書の外にある英語を構造と動画で解説",
    description:
      "英語圏のユーモア、省略構文、声色の皮肉、独自動画コーパス分析を実動画ループと診断クイズで学べるLEXAの特集メディア。",
    canonicalUrl,
    robots: "index, follow",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "LEXA", item: `${origin}/ja/` },
          { "@type": "ListItem", position: 2, name: "英語フレーズ辞書", item: `${origin}/phrases/en-ja` },
          { "@type": "ListItem", position: 3, name: "LEXA English Lab", item: canonicalUrl },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "LEXA English Lab",
        description: "教科書の外にあるリアルな英語を構造と動画で解き明かす特集メディア。",
        url: canonicalUrl,
        inLanguage: "ja",
      },
      ...(articles.length
        ? [
            {
              "@context": "https://schema.org",
              "@type": "ItemList",
              itemListElement: articles.map((a, i) => ({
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
      <strong>見つけた表現を、忘れる前にSNSロック解除クイズへ。</strong>
      <p>iPhone版LEXAなら、動画で出会った英語を忘却曲線（FSRS）で自動スケジュール。登録不要・無料で始められます。</p>
    </div>
    <div class="lexa-handoff-actions">
      <a class="btn btn-primary" href="${h(storeUrl)}">App Storeで入手（無料）</a>
      <a class="btn btn-secondary" style="background:rgba(255,255,255,0.12);color:#fff;" data-deck-link href="/decks/en-ja/everyday-english-phrases">公式の日常英語デッキを見る</a>
    </div>
  </aside>`;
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
        <a href="/phrases/en-ja/articles">LEXA English Lab</a>
        <span aria-hidden="true">/</span>
        <span>${h(catMeta.ja)}</span>
      </nav>

      <header class="lexa-hero-card">
        <div class="lexa-kicker">
          <span class="lexa-topic-kind-badge">${h(catMeta.ja)}</span>
          · ${h(LAB_ARTICLE_TYPE_LABELS[article.articleType])} · 読了目安 ${article.readingMinutes}分
        </div>
        <p class="lab-eyebrow">${h(article.eyebrow)}</p>
        <h1 class="lexa-h1 lab-h1">${h(article.title)}</h1>
        <div class="lab-byline">
          <span>執筆・編集: ${h(article.author.name)}（${h(article.author.role)}）</span>
          <span>公開: ${h(article.publishedAt)} / 更新: ${h(article.updatedAt)}</span>
        </div>
      </header>

      <section class="lab-lead-answer" aria-label="この記事の結論">
        <strong>要点</strong>
        <p>${h(article.leadAnswer)}</p>
      </section>

      ${
        tocItems.length >= 2
          ? `<nav class="lexa-panel lab-toc" aria-label="目次">
              <strong>この記事の目次</strong>
              <ol>
                ${tocItems.map((t) => `<li><a href="#${h(t.id)}">${h(t.label)}</a></li>`).join("")}
              </ol>
            </nav>`
          : ""
      }

      ${article.blocks.map((b, i) => renderArticleBlock(b, i, article)).join("")}

      ${renderArticleHandoff(article, providerToken)}

      <section class="lexa-panel lab-sources">
        <h2>出典・参考文献・編集方針</h2>
        <ul>
          ${article.sources
            .map(
              (s) =>
                `<li>${s.url ? `<a href="${h(s.url)}" target="_blank" rel="noopener noreferrer">${h(s.label)} ↗</a>` : `<strong>${h(s.label)}</strong>`}${s.note ? ` — <span>${h(s.note)}</span>` : ""}</li>`,
            )
            .join("")}
        </ul>
        <p style="margin:10px 0 0;font-size:12.5px;color:var(--text-soft);">※「実動画」バッジが付いた例文はLEXAの承認済み英語動画コーパスからSense ID一致で抽出した実際の発話です。「オリジナル例文」は解説用に作成した会話例であり、実動画とは明確に区別して掲載しています。</p>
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
              <h2 style="font-size:20px;font-weight:800;margin:0 0 12px;">LEXA English Lab の関連記事</h2>
              <div class="lab-card-grid">
                ${relatedArticles
                  .map((ra) => {
                    const rCat = LAB_CATEGORY_META[ra.category];
                    return `<a class="lab-article-card" href="/phrases/en-ja/articles/${h(ra.slug)}">
                      <div class="lab-card-meta">
                        <span class="lexa-topic-kind-badge">${h(rCat.ja)}</span>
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
        { "@type": "ListItem", position: 3, name: "LEXA English Lab", item: `${origin}/phrases/en-ja/articles` },
        { "@type": "ListItem", position: 4, name: article.title, item: canonicalUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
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
    title: article.seoTitle || `${article.title}｜LEXA English Lab`,
    description: article.description,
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
