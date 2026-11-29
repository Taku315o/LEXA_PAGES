import { escapeHtml, renderPageShell, safeJsonLd } from "./html.ts";
import {
  APP_STORE_URL,
  CARDS_PER_PAGE,
  type DeckSummary,
  isIndexableDeck,
  languageLabel,
  languageSpeechCode,
  type ManifestCard,
  type PublicDeckPayload,
  SITE_URL,
} from "./shared-decks.ts";

function formatUpdatedDate(iso: string, uiLocale: "ja" | "en"): string {
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return iso.slice(0, 10);
    return new Intl.DateTimeFormat(uiLocale === "ja" ? "ja-JP" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(date);
  } catch {
    return iso.slice(0, 10);
  }
}

function buildMetaDescription(
  payload: PublicDeckPayload,
  uiLocale: "ja" | "en",
  learningName: string,
  nativeName: string,
): string {
  const { preview, cards } = payload;
  const samplePreview = cards
    .slice(0, 4)
    .map((c) => `${c.prompt}（${c.answer}）`)
    .join(" / ");
  const descPart = preview.description ? `${preview.description.replace(/\s+/g, " ").trim()} ` : "";
  const base =
    uiLocale === "ja"
      ? `${learningName}×${nativeName}の共有単語帳「${preview.title}」（全${preview.card_count}語）。${descPart}収録例: ${samplePreview}`
      : `${learningName}–${nativeName} shared vocabulary deck "${preview.title}" (${preview.card_count} cards). ${descPart}Includes: ${samplePreview}`;
  return [...base].length > 160 ? `${[...base].slice(0, 157).join("")}…` : base;
}

function renderCardRow(
  card: ManifestCard,
  displayIndex: number,
  uiLocale: "ja" | "en",
): string {
  const ja = uiLocale === "ja";
  const kindLabel = card.kind === "phrase" ? (ja ? "フレーズ" : "Phrase") : (ja ? "単語" : "Word");
  const searchParts = [
    card.prompt,
    card.answer,
    card.pronunciation ?? "",
    card.note ?? "",
    ...(card.examples ?? []).flatMap((ex) => [ex.text, ex.translation]),
  ];
  const searchAttr = escapeHtml(searchParts.join(" ").toLowerCase());

  const pronHtml = card.pronunciation
    ? `<div class="word-pron">${escapeHtml(card.pronunciation)}</div>`
    : "";

  const noteHtml = card.note
    ? `<div class="word-note detail-extra">${escapeHtml(card.note)}</div>`
    : "";

  const examplesHtml =
    card.examples && card.examples.length > 0
      ? `<div class="word-examples detail-extra">${card.examples
          .map(
            (ex) => `<div class="word-example-item">
              <div class="word-example-text">${escapeHtml(ex.text)}</div>
              ${ex.translation ? `<div class="word-example-tr">${escapeHtml(ex.translation)}</div>` : ""}
            </div>`,
          )
          .join("")}</div>`
      : "";

  const revealText = ja ? "タップして表示 / 非表示" : "Tap row to reveal";

  return `<article class="word-row" data-kind="${escapeHtml(card.kind)}" data-search="${searchAttr}" tabindex="0">
    <div class="word-index">#${displayIndex}</div>
    <div class="word-content">
      <div class="word-head">
        <div class="word-prompt-wrap">
          <div class="word-prompt maskable mask-target-prompt">${escapeHtml(card.prompt)}</div>
          ${pronHtml}
        </div>
        <div class="word-badges">
          <span class="kind-tag">${escapeHtml(kindLabel)}</span>
          <button type="button" class="speak-btn" data-speak="${escapeHtml(card.prompt)}" aria-label="${ja ? "発音を聞く" : "Listen"}" title="${ja ? "発音を聞く" : "Listen"}">🔊</button>
        </div>
      </div>
      <div class="word-answer maskable mask-target-answer">${escapeHtml(card.answer)}</div>
      <div class="reveal-hint">${revealText}</div>
      ${noteHtml}
      ${examplesHtml}
    </div>
  </article>`;
}

export function renderDeckPage(
  payload: PublicDeckPayload,
  relatedDecks: DeckSummary[],
  options: { page?: number; siteUrl?: string } = {},
): string {
  const { preview, cards, isFullManifest } = payload;
  const siteUrl = (options.siteUrl || SITE_URL).replace(/\/+$/, "");
  const uiLocale: "ja" | "en" = preview.languages.native === "ja" ? "ja" : "en";
  const ja = uiLocale === "ja";

  const learningName = languageLabel(preview.languages.learning, uiLocale);
  const nativeName = languageLabel(preview.languages.native, uiLocale);
  const speechLang = languageSpeechCode(preview.languages.learning);

  const totalCardsInList = cards.length;
  const totalPages = Math.max(1, Math.ceil(totalCardsInList / CARDS_PER_PAGE));
  const currentPage = Math.min(Math.max(1, options.page ?? 1), totalPages);
  const startIndex = (currentPage - 1) * CARDS_PER_PAGE;
  const pageCards = cards.slice(startIndex, startIndex + CARDS_PER_PAGE);

  const wordCount = cards.filter((c) => c.kind !== "phrase").length;
  const phraseCount = cards.filter((c) => c.kind === "phrase").length;
  const hasBothKinds = wordCount > 0 && phraseCount > 0;
  const hasDetails = pageCards.some((c) => Boolean(c.note) || (c.examples && c.examples.length > 0));

  const indexable = isIndexableDeck(preview.card_count);
  const robots = indexable ? "index, follow" : "noindex, follow";

  const baseDeckPath = `/d/${preview.deck_id}`;
  const canonicalUrl =
    currentPage === 1 ? `${siteUrl}${baseDeckPath}` : `${siteUrl}${baseDeckPath}?page=${currentPage}`;
  const prevUrl =
    currentPage > 1
      ? currentPage === 2
        ? `${siteUrl}${baseDeckPath}`
        : `${siteUrl}${baseDeckPath}?page=${currentPage - 1}`
      : null;
  const nextUrl = currentPage < totalPages ? `${siteUrl}${baseDeckPath}?page=${currentPage + 1}` : null;

  const pageSuffix =
    totalPages > 1 ? (ja ? ` (${currentPage}/${totalPages}ページ)` : ` (Page ${currentPage}/${totalPages})`) : "";
  const title = ja
    ? `「${preview.title}」${learningName}×${nativeName} 単語帳（${preview.card_count}語）${pageSuffix}｜LEXA`
    : `${preview.title} — ${learningName} Vocabulary (${preview.card_count} cards)${pageSuffix} | LEXA`;
  const description = buildMetaDescription(payload, uiLocale, learningName, nativeName);

  const pairSlug = `${preview.languages.learning}-${preview.languages.native}`;
  const pairHref = `/decks/${pairSlug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "LEXA", item: `${siteUrl}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: ja ? "みんなの単語帳" : "Everyone's Decks",
          item: `${siteUrl}/decks`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: `${learningName} × ${nativeName}`,
          item: `${siteUrl}${pairHref}`,
        },
        { "@type": "ListItem", position: 4, name: preview.title, item: canonicalUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: preview.title,
      description: preview.description || description,
      url: canonicalUrl,
      inLanguage: [preview.languages.learning, preview.languages.native],
      learningResourceType: "Vocabulary deck",
      isAccessibleForFree: true,
      dateModified: preview.published_at,
      author: { "@type": "Person", name: preview.author.display_name },
      provider: { "@type": "Organization", name: "LEXA", url: siteUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      name: preview.title,
      description: preview.description || description,
      url: canonicalUrl,
      hasDefinedTerm: pageCards.slice(0, 50).map((card) => ({
        "@type": "DefinedTerm",
        name: card.prompt,
        description: card.answer,
      })),
    },
  ];

  const deepLink = `lexa://d/${preview.deck_id}`;
  const shareUrl = `${siteUrl}${baseDeckPath}`;
  const xShareText = ja
    ? `LEXAの共有単語帳「${preview.title}」（${preview.card_count}語）`
    : `Study "${preview.title}" (${preview.card_count} cards) on LEXA`;
  const xShareHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(xShareText)}&url=${encodeURIComponent(shareUrl)}`;

  const flashcardData = pageCards.slice(0, 100).map((c) => ({
    prompt: c.prompt,
    answer: c.answer,
    pronunciation: c.pronunciation ?? "",
    example: c.examples?.[0]?.text ?? "",
  }));

  const relatedFiltered = relatedDecks.filter((d) => d.deck_id !== preview.deck_id).slice(0, 6);

  const paginationHtml =
    totalPages > 1
      ? `<nav class="pagination" aria-label="Pagination">
          ${Array.from({ length: totalPages }, (_, idx) => {
            const p = idx + 1;
            const href = p === 1 ? baseDeckPath : `${baseDeckPath}?page=${p}`;
            return `<a href="${href}" class="page-link${p === currentPage ? " is-current" : ""}">${p}</a>`;
          }).join("")}
        </nav>`
      : "";

  const relatedHtml =
    relatedFiltered.length > 0
      ? `<section style="margin-top:34px;">
          <div class="section-head">
            <h2>${ja ? `${learningName}×${nativeName}の他の単語帳` : `More ${learningName} × ${nativeName} decks`}</h2>
            <a href="${pairHref}" class="section-sub" style="font-weight:700;text-decoration:none;color:var(--accent);">${ja ? "すべて見る →" : "Browse all →"}</a>
          </div>
          <div class="deck-grid">
            ${relatedFiltered
              .map(
                (deck) => `<a href="/d/${escapeHtml(deck.deck_id)}" class="deck-card">
                  <div>
                    <div class="hero-badges" style="margin-bottom:6px;">
                      <span class="pill accent">${escapeHtml(learningName)} × ${escapeHtml(nativeName)}</span>
                      <span class="pill">${deck.card_count}${ja ? "語" : " cards"}</span>
                    </div>
                    <h3 class="deck-card-title">${escapeHtml(deck.title)}</h3>
                    ${deck.description ? `<p class="deck-card-desc">${escapeHtml(deck.description)}</p>` : ""}
                  </div>
                  <div class="deck-card-footer">
                    <span>${escapeHtml(deck.author.display_name)}</span>
                    <span>${ja ? "単語を見る →" : "View words →"}</span>
                  </div>
                </a>`,
              )
              .join("")}
          </div>
        </section>`
      : "";

  const t = ja
    ? {
        decks: "みんなの単語帳",
        cardsCount: `${preview.card_count}語収録`,
        by: `作成者: ${preview.author.display_name}`,
        updated: `更新: ${formatUpdatedDate(preview.published_at, "ja")}`,
        version: `v${preview.version}`,
        openLexa: "LEXAアプリで開く",
        getApp: "App Storeで入手",
        trialTitle: "Webでそのままテスト",
        trialSub: "カードをタップして意味を確認",
        tapHint: "タップで答えを見る",
        prev: "前へ",
        next: "次へ",
        shuffle: "シャッフル",
        wordsTitle: `収録単語一覧（${totalCardsInList > pageCards.length ? `${startIndex + 1}〜${startIndex + pageCards.length} / ${preview.card_count}語` : `全${preview.card_count}語`}）`,
        searchPlaceholder: "この単語帳を検索（単語・意味・メモ）",
        showAll: "すべて表示",
        hideAnswer: "赤シート：意味を隠す",
        hidePrompt: "赤シート：単語を隠す",
        filterAll: "すべて",
        filterWord: `単語 (${wordCount})`,
        filterPhrase: `フレーズ (${phraseCount})`,
        toggleDetails: "例文・メモを表示",
        emptyFilter: "条件に一致するカードが見つかりませんでした。",
        sidebarTitle: "LEXAで忘却曲線 × スクリーンタイム学習",
        sidebarCopy:
          "この単語帳をワンタップでLEXAに取り込み。FSRSアルゴリズムとSNS起動前の5問クイズで、見つけた単語を確実に定着させられます。",
        copyLink: "共有リンクをコピー",
        copied: "コピーしました！",
        shareX: "Xでシェア",
        pasteHint: "※ アプリインストール後は「みんなのデッキ › … › 共有デッキを追加」にURLを貼り付けても取り込めます。",
        features: [
          "自分のライブラリにコピー（作成者の更新で上書きされません）",
          "Rust製 FSRS で忘れる直前に自動出題",
          "SNSを開く前のロック解除クイズに設定可能",
        ],
        fallbackNotice: isFullManifest ? "" : "※ 現在プレビューカードのみ表示しています。",
      }
    : {
        decks: "Everyone's Decks",
        cardsCount: `${preview.card_count} cards`,
        by: `By ${preview.author.display_name}`,
        updated: `Updated ${formatUpdatedDate(preview.published_at, "en")}`,
        version: `v${preview.version}`,
        openLexa: "Open in LEXA",
        getApp: "Get on App Store",
        trialTitle: "Quick Flashcard Preview",
        trialSub: "Tap card or press Space to flip",
        tapHint: "Tap to reveal answer",
        prev: "Prev",
        next: "Next",
        shuffle: "Shuffle",
        wordsTitle: `All Vocabulary (${totalCardsInList > pageCards.length ? `${startIndex + 1}–${startIndex + pageCards.length} of ${preview.card_count}` : `${preview.card_count} cards`})`,
        searchPlaceholder: "Search words, meanings, or notes…",
        showAll: "Show all",
        hideAnswer: "Red Sheet: Hide meanings",
        hidePrompt: "Red Sheet: Hide words",
        filterAll: "All",
        filterWord: `Words (${wordCount})`,
        filterPhrase: `Phrases (${phraseCount})`,
        toggleDetails: "Notes & examples",
        emptyFilter: "No matching cards found.",
        sidebarTitle: "Master these words in LEXA",
        sidebarCopy:
          "Import this deck in one tap. LEXA schedules reviews with FSRS right before you forget—and turns social app impulses into quick quizzes.",
        copyLink: "Copy link",
        copied: "Copied!",
        shareX: "Share on X",
        pasteHint: "After installing, you can also paste this link into Everyone's Decks › … › Add a shared deck.",
        features: [
          "Saves an editable copy to your private library",
          "On-device FSRS spaced repetition scheduling",
          "Pair with Screen Time blocker for daily habit building",
        ],
        fallbackNotice: isFullManifest ? "" : "Showing preview cards only.",
      };

  const bodyHtml = `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/${uiLocale}/">LEXA</a>
        <span aria-hidden="true">›</span>
        <a href="/decks">${escapeHtml(t.decks)}</a>
        <span aria-hidden="true">›</span>
        <a href="${pairHref}">${escapeHtml(learningName)} × ${escapeHtml(nativeName)}</a>
        <span aria-hidden="true">›</span>
        <span aria-current="page">${escapeHtml(preview.title)}</span>
      </nav>

      <div class="deck-layout">
        <div>
          <section class="card-panel">
            <div class="hero-badges">
              <a href="${pairHref}" class="pill accent" style="text-decoration:none;">${escapeHtml(learningName)} × ${escapeHtml(nativeName)}</a>
              <span class="pill">${escapeHtml(t.cardsCount)}</span>
              ${hasBothKinds ? `<span class="pill">${escapeHtml(t.filterWord)} · ${escapeHtml(t.filterPhrase)}</span>` : ""}
            </div>
            <h1 class="deck-title">${escapeHtml(preview.title)}</h1>
            ${preview.description ? `<p class="deck-desc">${escapeHtml(preview.description)}</p>` : ""}
            <div class="deck-meta">
              <span>${escapeHtml(t.by)}</span>
              <span>${escapeHtml(t.updated)}</span>
              <span>${escapeHtml(t.version)}</span>
            </div>
            <div class="hero-mobile-actions">
              <a href="${deepLink}" class="btn btn-primary">${escapeHtml(t.openLexa)}</a>
              <a href="${APP_STORE_URL}" class="btn btn-secondary">${escapeHtml(t.getApp)}</a>
            </div>
          </section>

          ${
            flashcardData.length > 0
              ? `<section style="margin-top:22px;">
                  <div class="section-head">
                    <h2>${escapeHtml(t.trialTitle)}</h2>
                    <span class="section-sub" id="lexa-fc-counter">1 / ${flashcardData.length}</span>
                  </div>
                  <div class="flashcard-stage">
                    <div class="flashcard" id="lexa-flashcard" role="button" tabindex="0" aria-label="${escapeHtml(t.tapHint)}">
                      <div class="flashcard-top">
                        <span>${escapeHtml(t.trialSub)}</span>
                        <button type="button" class="speak-btn" id="lexa-fc-speak" aria-label="Listen">🔊</button>
                      </div>
                      <div class="flashcard-body">
                        <div class="flashcard-prompt" id="lexa-fc-prompt">${escapeHtml(flashcardData[0].prompt)}</div>
                        <div class="flashcard-pron" id="lexa-fc-pron"${flashcardData[0].pronunciation ? "" : " hidden"}>${escapeHtml(flashcardData[0].pronunciation)}</div>
                        <div class="flashcard-answer" id="lexa-fc-answer" hidden>${escapeHtml(flashcardData[0].answer)}</div>
                        <div class="flashcard-example" id="lexa-fc-example" hidden>${escapeHtml(flashcardData[0].example)}</div>
                      </div>
                      <div class="flashcard-top" style="justify-content:center;color:var(--accent);" id="lexa-fc-hint">${escapeHtml(t.tapHint)}</div>
                    </div>
                  </div>
                  <div class="flashcard-controls">
                    <div class="flashcard-nav">
                      <button type="button" class="icon-btn" id="lexa-fc-prev">← ${escapeHtml(t.prev)}</button>
                      <button type="button" class="icon-btn" id="lexa-fc-next">${escapeHtml(t.next)} →</button>
                    </div>
                    <button type="button" class="icon-btn" id="lexa-fc-shuffle">🔀 ${escapeHtml(t.shuffle)}</button>
                  </div>
                </section>`
              : ""
          }

          <section style="margin-top:26px;">
            <div class="section-head">
              <h2>${escapeHtml(t.wordsTitle)}</h2>
              ${t.fallbackNotice ? `<span class="section-sub">${escapeHtml(t.fallbackNotice)}</span>` : ""}
            </div>

            <div class="toolbar">
              <div class="toolbar-row">
                <input type="search" id="lexa-search" class="search-input" placeholder="${escapeHtml(t.searchPlaceholder)}" aria-label="${escapeHtml(t.searchPlaceholder)}">
                ${
                  hasDetails
                    ? `<button type="button" id="lexa-toggle-details" class="icon-btn is-active" aria-pressed="true">${escapeHtml(t.toggleDetails)}</button>`
                    : ""
                }
              </div>
              <div class="toolbar-row">
                <div class="seg-group" role="group" aria-label="Red sheet mode">
                  <button type="button" class="seg-btn is-active" data-mask="none">${escapeHtml(t.showAll)}</button>
                  <button type="button" class="seg-btn is-red" data-mask="answer">${escapeHtml(t.hideAnswer)}</button>
                  <button type="button" class="seg-btn is-red" data-mask="prompt">${escapeHtml(t.hidePrompt)}</button>
                </div>
                ${
                  hasBothKinds
                    ? `<div class="seg-group" role="group" aria-label="Card type filter">
                        <button type="button" class="seg-btn is-active" data-kind-filter="all">${escapeHtml(t.filterAll)}</button>
                        <button type="button" class="seg-btn" data-kind-filter="word">${escapeHtml(t.filterWord)}</button>
                        <button type="button" class="seg-btn" data-kind-filter="phrase">${escapeHtml(t.filterPhrase)}</button>
                      </div>`
                    : ""
                }
              </div>
            </div>

            <div class="word-list" id="lexa-word-list">
              ${pageCards.map((card, i) => renderCardRow(card, startIndex + i + 1, uiLocale)).join("\n")}
            </div>
            <p class="card-panel" id="lexa-empty-filter" hidden style="text-align:center;color:var(--text-muted);margin-top:12px;">${escapeHtml(t.emptyFilter)}</p>
            ${paginationHtml}
          </section>

          ${relatedHtml}
        </div>

        <aside class="sidebar">
          <div class="card-panel">
            <h2 class="sidebar-title">${escapeHtml(t.sidebarTitle)}</h2>
            <p class="sidebar-copy">${escapeHtml(t.sidebarCopy)}</p>
            <div class="sidebar-stack">
              <a href="${deepLink}" class="btn btn-primary btn-block">${escapeHtml(t.openLexa)}</a>
              <a href="${APP_STORE_URL}" class="btn btn-secondary btn-block">${escapeHtml(t.getApp)}</a>
              <button type="button" id="lexa-copy-link" class="btn btn-secondary btn-block">${escapeHtml(t.copyLink)}</button>
              <a href="${xShareHref}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-block">${escapeHtml(t.shareX)}</a>
            </div>
            <ul class="feature-list">
              ${t.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
            </ul>
            <div style="margin-top:14px;">
              <div class="code-box">${escapeHtml(shareUrl)}</div>
              <p style="margin:8px 0 0;font-size:12px;color:var(--text-muted);line-height:1.5;">${escapeHtml(t.pasteHint)}</p>
            </div>
          </div>
        </aside>
      </div>
    </div>

    <div class="mobile-sticky-cta">
      <div class="mobile-sticky-inner">
        <a href="${deepLink}" class="btn btn-primary">${escapeHtml(t.openLexa)}</a>
        <a href="${APP_STORE_URL}" class="btn btn-secondary">${escapeHtml(t.getApp)}</a>
      </div>
    </div>
  `;

  const clientScript = `
    <script id="lexa-deck-cards" type="application/json">${safeJsonLd({
      speechLang,
      copiedLabel: t.copied,
      copyLabel: t.copyLink,
      shareUrl,
      cards: flashcardData,
    })}</script>
    <script>
    (() => {
      const dataEl = document.getElementById("lexa-deck-cards");
      if (!dataEl) return;
      const cfg = JSON.parse(dataEl.textContent || "{}");
      const cards = Array.isArray(cfg.cards) ? cfg.cards : [];

      function speak(text) {
        if (!text || !("speechSynthesis" in window)) return;
        try {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(text);
          u.lang = cfg.speechLang || "en-US";
          u.rate = 0.95;
          window.speechSynthesis.speak(u);
        } catch {}
      }

      document.querySelectorAll(".speak-btn[data-speak]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          speak(btn.getAttribute("data-speak") || "");
        });
      });

      // Flashcard interactive preview
      let fcIndex = 0;
      let fcFlipped = false;
      const fcOrder = cards.map((_, i) => i);
      const fcEl = document.getElementById("lexa-flashcard");
      const fcPrompt = document.getElementById("lexa-fc-prompt");
      const fcPron = document.getElementById("lexa-fc-pron");
      const fcAnswer = document.getElementById("lexa-fc-answer");
      const fcExample = document.getElementById("lexa-fc-example");
      const fcHint = document.getElementById("lexa-fc-hint");
      const fcCounter = document.getElementById("lexa-fc-counter");
      const fcSpeak = document.getElementById("lexa-fc-speak");

      function renderFlashcard() {
        if (!cards.length || !fcEl) return;
        const card = cards[fcOrder[fcIndex]];
        fcPrompt.textContent = card.prompt || "";
        fcPron.textContent = card.pronunciation || "";
        fcPron.hidden = !card.pronunciation;
        fcAnswer.textContent = card.answer || "";
        fcAnswer.hidden = !fcFlipped;
        fcExample.textContent = card.example || "";
        fcExample.hidden = !fcFlipped || !card.example;
        if (fcHint) fcHint.hidden = fcFlipped;
        if (fcCounter) fcCounter.textContent = (fcIndex + 1) + " / " + fcOrder.length;
      }

      if (fcEl && cards.length) {
        fcEl.addEventListener("click", (e) => {
          if (e.target && e.target.closest && e.target.closest("#lexa-fc-speak")) return;
          fcFlipped = !fcFlipped;
          renderFlashcard();
        });
        fcEl.addEventListener("keydown", (e) => {
          if (e.code === "Space" || e.key === "Enter") {
            e.preventDefault();
            fcFlipped = !fcFlipped;
            renderFlashcard();
          }
        });
        if (fcSpeak) {
          fcSpeak.addEventListener("click", (e) => {
            e.stopPropagation();
            speak(cards[fcOrder[fcIndex]]?.prompt || "");
          });
        }
        document.getElementById("lexa-fc-prev")?.addEventListener("click", () => {
          fcIndex = (fcIndex - 1 + fcOrder.length) % fcOrder.length;
          fcFlipped = false;
          renderFlashcard();
        });
        document.getElementById("lexa-fc-next")?.addEventListener("click", () => {
          fcIndex = (fcIndex + 1) % fcOrder.length;
          fcFlipped = false;
          renderFlashcard();
        });
        document.getElementById("lexa-fc-shuffle")?.addEventListener("click", () => {
          for (let i = fcOrder.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = fcOrder[i]; fcOrder[i] = fcOrder[j]; fcOrder[j] = tmp;
          }
          fcIndex = 0;
          fcFlipped = false;
          renderFlashcard();
        });
      }

      // Word list search, red sheet & kind filter
      const listEl = document.getElementById("lexa-word-list");
      const rows = listEl ? Array.from(listEl.querySelectorAll(".word-row")) : [];
      const searchEl = document.getElementById("lexa-search");
      const emptyEl = document.getElementById("lexa-empty-filter");
      let activeKind = "all";
      let maskMode = "none";

      function applyFilters() {
        const q = (searchEl?.value || "").trim().toLowerCase();
        let visible = 0;
        rows.forEach((row) => {
          const kindOk = activeKind === "all" || row.getAttribute("data-kind") === activeKind;
          const textOk = !q || (row.getAttribute("data-search") || "").includes(q);
          const show = kindOk && textOk;
          row.hidden = !show;
          if (show) visible++;
        });
        if (emptyEl) emptyEl.hidden = visible > 0;
      }

      searchEl?.addEventListener("input", applyFilters);

      document.querySelectorAll("[data-mask]").forEach((btn) => {
        btn.addEventListener("click", () => {
          maskMode = btn.getAttribute("data-mask") || "none";
          document.querySelectorAll("[data-mask]").forEach((b) => b.classList.toggle("is-active", b === btn));
          if (!listEl) return;
          listEl.classList.toggle("mask-answer", maskMode === "answer");
          listEl.classList.toggle("mask-prompt", maskMode === "prompt");
          rows.forEach((r) => r.classList.remove("is-revealed"));
        });
      });

      document.querySelectorAll("[data-kind-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeKind = btn.getAttribute("data-kind-filter") || "all";
          document.querySelectorAll("[data-kind-filter]").forEach((b) => b.classList.toggle("is-active", b === btn));
          applyFilters();
        });
      });

      rows.forEach((row) => {
        row.addEventListener("click", (e) => {
          if (maskMode === "none") return;
          if (e.target && e.target.closest && e.target.closest(".speak-btn")) return;
          row.classList.toggle("is-revealed");
        });
        row.addEventListener("keydown", (e) => {
          if (maskMode !== "none" && (e.code === "Space" || e.key === "Enter")) {
            e.preventDefault();
            row.classList.toggle("is-revealed");
          }
        });
      });

      const detailsBtn = document.getElementById("lexa-toggle-details");
      let showDetails = true;
      detailsBtn?.addEventListener("click", () => {
        showDetails = !showDetails;
        detailsBtn.classList.toggle("is-active", showDetails);
        detailsBtn.setAttribute("aria-pressed", showDetails ? "true" : "false");
        document.querySelectorAll(".detail-extra").forEach((el) => {
          el.hidden = !showDetails;
        });
      });

      const copyBtn = document.getElementById("lexa-copy-link");
      copyBtn?.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(cfg.shareUrl || location.href);
          copyBtn.textContent = cfg.copiedLabel;
          setTimeout(() => { copyBtn.textContent = cfg.copyLabel; }, 2200);
        } catch {}
      });
    })();
    </script>
  `;

  return renderPageShell({
    uiLocale,
    title,
    description,
    canonicalUrl,
    robots,
    ogType: "article",
    prevUrl,
    nextUrl,
    jsonLd,
    bodyHtml,
    scriptsHtml: clientScript,
  });
}

export function renderDeckNotFound(uiLocale: "ja" | "en", siteUrl = SITE_URL): string {
  const ja = uiLocale === "ja";
  const title = ja ? "この単語帳は見つかりませんでした｜LEXA" : "Deck not available | LEXA";
  const description = ja
    ? "作成者が公開を停止したか、URLが変更された可能性があります。"
    : "The author may have stopped sharing this deck, or the link has changed.";
  const bodyHtml = `
    <div class="container" style="max-width:640px;">
      <section class="card-panel" style="text-align:center;padding:42px 24px;">
        <div class="pill" style="margin-bottom:14px;">404</div>
        <h1 class="deck-title" style="font-size:26px;">${escapeHtml(ja ? "この共有デッキは利用できません" : "This deck isn't available")}</h1>
        <p class="deck-desc">${escapeHtml(description)}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:20px;">
          <a href="/decks" class="btn btn-primary">${escapeHtml(ja ? "みんなの単語帳を探す" : "Browse Everyone's Decks")}</a>
          <a href="/${uiLocale}/" class="btn btn-secondary">${escapeHtml(ja ? "LEXAトップへ" : "Go to LEXA Home")}</a>
        </div>
      </section>
    </div>
  `;
  return renderPageShell({
    uiLocale,
    title,
    description,
    canonicalUrl: `${siteUrl.replace(/\/+$/, "")}/decks`,
    robots: "noindex, nofollow",
    bodyHtml,
  });
}
