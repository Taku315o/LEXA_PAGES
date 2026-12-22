import { relatedDecksFor } from "./related.ts";
import { sceneButton } from "./video.ts";
import { canonicalDeckPath } from "./featured-decks.ts";
import {
  escapeHtml,
  ICON_CHEVRON_LEFT,
  ICON_CHEVRON_RIGHT,
  ICON_CLOSE,
  ICON_COPY,
  ICON_EYE_OFF,
  ICON_PLUS,
  ICON_SEARCH,
  ICON_SHARE,
  ICON_SHUFFLE,
  ICON_SPEAKER,
  renderPageShell,
  safeJsonLd,
} from "./html.ts";
import {
  APP_STORE_URL,
  appStoreCampaignUrl,
  CARDS_PER_PAGE,
  type DeckSummary,
  isIndexableDeck,
  languageLabel,
  languageSpeechCode,
  type ManifestCard,
  POPULAR_LANGUAGE_PAIRS,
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
      ? `${descPart}${learningName}の語句${preview.card_count}件を${nativeName}訳付きのフラッシュカードで復習。収録例: ${samplePreview}`
      : `${learningName}–${nativeName} shared vocabulary deck "${preview.title}" (${preview.card_count} cards). ${descPart}Includes: ${samplePreview}`;
  return [...base].length > 160 ? `${[...base].slice(0, 157).join("")}…` : base;
}

function renderCardRow(card: ManifestCard, uiLocale: "ja" | "en"): string {
  const ja = uiLocale === "ja";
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

  const noteHtml = card.note ? `<div class="word-note">${escapeHtml(card.note)}</div>` : "";

  const examplesHtml =
    card.examples && card.examples.length > 0
      ? `<div class="word-examples">${card.examples
          .map(
            (ex) => `<div>
              <div class="word-example-text">${escapeHtml(ex.text)}</div>
              ${ex.translation ? `<div>${escapeHtml(ex.translation)}</div>` : ""}
            </div>`,
          )
          .join("")}</div>`
      : "";

  const addLabel = ja ? "追加" : "Add";
  const addAriaLabel = ja ? `「${card.prompt}」を単語帳に追加` : `Add "${card.prompt}" to deck`;

  return `<article class="word-row" data-search="${searchAttr}" tabindex="0">
    <div class="word-left">
      <div class="word-prompt">${escapeHtml(card.prompt)}</div>
      ${pronHtml}
      ${sceneButton(card, ja)}
    </div>
    <div class="word-right">
      <div class="word-answer">${escapeHtml(card.answer)}</div>
      ${noteHtml}
      ${examplesHtml}
    </div>
    <div class="word-actions">
      <button type="button" class="speak-btn" data-speak="${escapeHtml(card.prompt)}" aria-label="${ja ? "発音を聞く" : "Listen"}" title="${ja ? "発音を聞く" : "Listen"}">${ICON_SPEAKER}</button>
      <button type="button" class="add-btn" data-add-prompt="${escapeHtml(card.prompt)}" data-add-answer="${escapeHtml(card.answer)}" data-add-pron="${escapeHtml(card.pronunciation ?? "")}" aria-label="${escapeHtml(addAriaLabel)}">${ICON_PLUS}<span>${addLabel}</span></button>
    </div>
  </article>`;
}

export function renderDeckPage(
  payload: PublicDeckPayload,
  relatedDecks: DeckSummary[],
  options: {
    page?: number;
    siteUrl?: string;
    uiLocale?: "ja" | "en";
    canonicalPath?: string;
    providerToken?: string;
  } = {},
): string {
  const { preview, cards, isFullManifest } = payload;
  const siteUrl = (options.siteUrl || SITE_URL).replace(/\/+$/, "");
  const uiLocale: "ja" | "en" =
    options.uiLocale ?? (preview.languages.native === "ja" ? "ja" : "en");
  const ja = uiLocale === "ja";

  const learningName = languageLabel(preview.languages.learning, uiLocale);
  const nativeName = languageLabel(preview.languages.native, uiLocale);
  const speechLang = languageSpeechCode(preview.languages.learning);

  const totalCardsInList = cards.length;
  const totalPages = Math.max(1, Math.ceil(totalCardsInList / CARDS_PER_PAGE));
  const currentPage = Math.min(Math.max(1, options.page ?? 1), totalPages);
  const startIndex = (currentPage - 1) * CARDS_PER_PAGE;
  const pageCards = cards.slice(startIndex, startIndex + CARDS_PER_PAGE);

  const indexable = isIndexableDeck(preview.card_count);
  const robots = indexable ? "index, follow" : "noindex, follow";

  const baseDeckPath = options.canonicalPath ?? canonicalDeckPath(preview.deck_id);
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
    totalPages > 1 ? ` (${currentPage}/${totalPages})` : "";
  const hasVideo = pageCards.some(card => card.scenes?.length);
  const title = ja
    ? `${preview.title}｜${hasVideo ? "動画で学ぶ" : ""}${learningName}の単語帳${pageSuffix}｜LEXA`
    : `${preview.title} — ${learningName} ${hasVideo ? "video " : ""}flashcards${pageSuffix} | LEXA`;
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
  const deckStoreUrl = appStoreCampaignUrl(
    `web_deck_${pairSlug.replace("-", "_")}`,
    APP_STORE_URL,
    options.providerToken,
  );
  // Keep /d/<uuid> for sharing and troubleshooting so Universal Links and in-app paste work.
  const shareUrl = `${siteUrl}/d/${preview.deck_id}`;
  const ogImage = `${siteUrl}/og/d/${preview.deck_id}.png?v=${preview.version}`;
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

  const relatedFiltered = relatedDecksFor(preview, relatedDecks);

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
      ? `<section style="margin-top:40px;">
          <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:14px;">
            <h2 style="margin:0;font-size:18px;font-weight:800;letter-spacing:-0.01em;">${escapeHtml(ja ? `${learningName}の他の単語帳` : `More ${learningName} decks`)}</h2>
            <a href="${pairHref}" style="font-size:13px;font-weight:600;color:var(--text-muted);text-decoration:none;">${escapeHtml(ja ? "一覧へ" : "See all")}</a>
          </div>
          <div class="deck-grid">
            ${relatedFiltered
              .map(
                (deck) => `<a href="${escapeHtml(canonicalDeckPath(deck.deck_id))}" class="deck-card">
                  <div>
                    <div class="deck-card-meta">${escapeHtml(learningName)} · ${deck.card_count}${ja ? "語" : " cards"}</div>
                    <h3 class="deck-card-title">${escapeHtml(deck.title)}</h3>
                    ${deck.description ? `<p class="deck-card-desc">${escapeHtml(deck.description)}</p>` : ""}
                  </div>
                  <div class="deck-card-footer">
                    <span>${escapeHtml(deck.author.display_name)}</span>
                    <span>${ja ? "開く" : "Open"}</span>
                  </div>
                </a>`,
              )
              .join("")}
          </div>
        </section>`
      : "";

  const otherHubs = POPULAR_LANGUAGE_PAIRS.filter(
    (p) => !(p.learning === preview.languages.learning && p.native === preview.languages.native),
  );
  const crossLinksHtml = `<section style="margin-top:32px;padding-top:20px;border-top:1px solid var(--border);">
      <div style="font-size:13px;font-weight:700;color:var(--text-muted);margin-bottom:10px;">${escapeHtml(ja ? "他の言語の単語帳を探す" : "Explore other languages")}</div>
      <div class="lang-tabs" style="margin:0;">
        <a href="/decks" class="lang-tab">${escapeHtml(ja ? "すべて" : "All")}</a>
        ${otherHubs
          .map((p) => {
            const label = `${languageLabel(p.learning, uiLocale)} × ${languageLabel(p.native, uiLocale)}`;
            return `<a href="/decks/${p.learning}-${p.native}" class="lang-tab">${escapeHtml(label)}</a>`;
          })
          .join("")}
      </div>
    </section>`;

  const t = ja
    ? {
        decks: "みんなの単語帳",
        cardsCount: `${preview.card_count}語`,
        updated: formatUpdatedDate(preview.published_at, "ja"),
        tabWords: `単語一覧 (${preview.card_count})`,
        tabCards: "フラッシュカード",
        searchPlaceholder: "単語・意味を検索",
        hideMeanings: "意味を隠す",
        emptyFilter: "該当する単語が見つかりませんでした。",
        tapHint: "タップして答えを表示",
        prev: "前へ",
        next: "次へ",
        shuffle: "シャッフル",
        sidebarTitle: "LEXAで覚える",
        sidebarCopy: "自分のライブラリに追加して、FSRSの忘却曲線やアプリ解除クイズで復習できます。",
        openLexa: "LEXAで開く",
        getApp: "App Storeで入手",
        copyLink: "リンクをコピー",
        copied: "コピーしました",
        shareX: "シェア",
        troubleshoot: "アプリで開けない場合",
        pasteHint: "アプリ内の「みんなのデッキ › … › 共有デッキを追加」にこのURLを貼り付けてください。",
        fallbackNotice: isFullManifest ? "" : "※ 一部カードのみ表示しています。",
        modalKicker: "LEXAの単語帳に追加",
        modalCopy: `「${preview.title}」をLEXAアプリで開くと、この単語を含むデッキをそのまま自分のライブラリに追加し、FSRSやSNS解除クイズで復習できます。`,
        modalOpen: "LEXAで開いて単語帳に追加",
        modalGetApp: "App StoreでLEXAを入手",
        modalCopyWord: "この単語と意味をコピー",
        modalCopiedWord: "単語をコピーしました",
      }
    : {
        decks: "Decks",
        cardsCount: `${preview.card_count} cards`,
        updated: formatUpdatedDate(preview.published_at, "en"),
        tabWords: `Words (${preview.card_count})`,
        tabCards: "Flashcards",
        searchPlaceholder: "Filter words or meanings",
        hideMeanings: "Hide meanings",
        emptyFilter: "No matching cards.",
        tapHint: "Tap card to reveal",
        prev: "Prev",
        next: "Next",
        shuffle: "Shuffle",
        sidebarTitle: "Study in LEXA",
        sidebarCopy: "Save a copy to your library and review with FSRS or Screen Time unlock quizzes.",
        openLexa: "Open in LEXA",
        getApp: "Get on App Store",
        copyLink: "Copy link",
        copied: "Copied",
        shareX: "Share",
        troubleshoot: "Can't open the app?",
        pasteHint: "Paste this link into Everyone's Decks › … › Add a shared deck inside LEXA.",
        fallbackNotice: isFullManifest ? "" : "Showing preview cards only.",
        modalKicker: "Add to LEXA",
        modalCopy: `Open "${preview.title}" in the LEXA iPhone app to save this vocabulary to your library and review it with FSRS and Screen Time quizzes.`,
        modalOpen: "Open in LEXA to add",
        modalGetApp: "Download LEXA on App Store",
        modalCopyWord: "Copy this word",
        modalCopiedWord: "Copied word",
      };

  const bodyHtml = `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/${uiLocale}/">LEXA</a>
        <span aria-hidden="true">/</span>
        <a href="/decks">${escapeHtml(t.decks)}</a>
        <span aria-hidden="true">/</span>
        <a href="${pairHref}">${escapeHtml(learningName)}</a>
      </nav>

      <div class="deck-layout">
        <div>
          <header class="page-header">
            <div class="meta-line">
              <a href="${pairHref}">${escapeHtml(learningName)} × ${escapeHtml(nativeName)}</a>
              <span> · ${escapeHtml(t.cardsCount)} · ${escapeHtml(preview.author.display_name)} · ${escapeHtml(t.updated)}</span>
            </div>
            <h1 class="page-title">${escapeHtml(preview.title)}</h1>
            ${preview.description ? `<p class="page-subtitle">${escapeHtml(preview.description)}</p>` : ""}
          </header>

          <div class="mode-tabs" role="tablist" aria-label="Study mode">
            <button type="button" role="tab" aria-selected="true" class="mode-tab is-active" data-mode-tab="list">${escapeHtml(t.tabWords)}</button>
            ${
              flashcardData.length > 0
                ? `<button type="button" role="tab" aria-selected="false" class="mode-tab" data-mode-tab="cards">${escapeHtml(t.tabCards)}</button>`
                : ""
            }
          </div>

          <section id="lexa-panel-list">
            <div class="study-bar">
              <div class="search-wrap">
                <span class="search-icon">${ICON_SEARCH}</span>
                <input type="search" id="lexa-search" class="search-input" placeholder="${escapeHtml(t.searchPlaceholder)}" aria-label="${escapeHtml(t.searchPlaceholder)}">
              </div>
              <button type="button" id="lexa-redsheet-btn" class="redsheet-btn" aria-pressed="false">
                ${ICON_EYE_OFF}
                <span>${escapeHtml(t.hideMeanings)}</span>
              </button>
            </div>
            ${t.fallbackNotice ? `<p style="margin:0 0 10px;font-size:12.5px;color:var(--text-muted);">${escapeHtml(t.fallbackNotice)}</p>` : ""}
            <div class="word-sheet" id="lexa-word-list">
              ${pageCards.map((card) => renderCardRow(card, uiLocale)).join("\n")}
            </div>
            <p class="surface" id="lexa-empty-filter" hidden style="text-align:center;color:var(--text-muted);margin-top:12px;">${escapeHtml(t.emptyFilter)}</p>
            ${paginationHtml}
          </section>

          ${
            flashcardData.length > 0
              ? `<section id="lexa-panel-cards" hidden>
                  <div class="flashcard" id="lexa-flashcard" role="button" tabindex="0" aria-label="${escapeHtml(t.tapHint)}">
                    <div class="flashcard-top">
                      <span id="lexa-fc-counter">1 / ${flashcardData.length}</span>
                      <button type="button" class="speak-btn" id="lexa-fc-speak" aria-label="${ja ? "発音を聞く" : "Listen"}">${ICON_SPEAKER}</button>
                    </div>
                    <div class="flashcard-body">
                      <div class="flashcard-prompt" id="lexa-fc-prompt">${escapeHtml(flashcardData[0].prompt)}</div>
                      <div class="flashcard-pron" id="lexa-fc-pron"${flashcardData[0].pronunciation ? "" : " hidden"}>${escapeHtml(flashcardData[0].pronunciation)}</div>
                      <div class="flashcard-answer" id="lexa-fc-answer" hidden>${escapeHtml(flashcardData[0].answer)}</div>
                      <div class="flashcard-example" id="lexa-fc-example" hidden>${escapeHtml(flashcardData[0].example)}</div>
                    </div>
                    <div class="flashcard-top" style="justify-content:center;color:var(--text-muted);" id="lexa-fc-hint">${escapeHtml(t.tapHint)}</div>
                  </div>
                  <div class="flashcard-controls">
                    <div style="display:flex;gap:8px;">
                      <button type="button" class="icon-btn" id="lexa-fc-prev">${ICON_CHEVRON_LEFT}<span>${escapeHtml(t.prev)}</span></button>
                      <button type="button" class="icon-btn" id="lexa-fc-next"><span>${escapeHtml(t.next)}</span>${ICON_CHEVRON_RIGHT}</button>
                    </div>
                    <button type="button" class="icon-btn" id="lexa-fc-shuffle">${ICON_SHUFFLE}<span>${escapeHtml(t.shuffle)}</span></button>
                  </div>
                </section>`
              : ""
          }

          ${relatedHtml}
          ${crossLinksHtml}
        </div>

        <aside class="sidebar">
          <div class="surface">
            <h2 class="sidebar-title">${escapeHtml(t.sidebarTitle)}</h2>
            <p class="sidebar-copy">${escapeHtml(t.sidebarCopy)}</p>
            <div class="sidebar-stack">
              <a href="${deepLink}" class="btn btn-primary btn-block">${escapeHtml(t.openLexa)}</a>
              <a href="${escapeHtml(deckStoreUrl)}" class="btn btn-secondary btn-block">${escapeHtml(t.getApp)}</a>
            </div>
            <div class="sidebar-links">
              <button type="button" id="lexa-copy-link">${ICON_COPY}<span id="lexa-copy-label">${escapeHtml(t.copyLink)}</span></button>
              <a href="${xShareHref}" target="_blank" rel="noopener noreferrer">${ICON_SHARE}<span>${escapeHtml(t.shareX)}</span></a>
            </div>
            <details class="fallback-details">
              <summary>${escapeHtml(t.troubleshoot)}</summary>
              <p style="margin:8px 0 0;line-height:1.5;">${escapeHtml(t.pasteHint)}</p>
              <div class="code-box">${escapeHtml(shareUrl)}</div>
            </details>
          </div>
        </aside>
      </div>
    </div>

    <dialog id="scene-player" aria-label="YouTube">
      <div class="scene-dialog-head">
        <div class="scene-dialog-ctrls">
          <button type="button" class="lexa-ctrl-pill is-active" id="scene-loop-btn" aria-pressed="true">${ja ? "🔁 ループ ON" : "🔁 Loop ON"}</button>
          <button type="button" class="lexa-ctrl-pill" id="scene-speed-btn" aria-pressed="false">1.0x</button>
        </div>
        <form method="dialog"><button class="scene-play">${ja ? "閉じる" : "Close"} ×</button></form>
      </div>
      <div class="scene-frame"></div>
    </dialog>
    <dialog id="lexa-add-modal" class="add-modal" aria-labelledby="lexa-add-title">
      <div class="add-modal-head">
        <span id="lexa-add-title" class="add-modal-kicker">${escapeHtml(t.modalKicker)}</span>
        <button type="button" id="lexa-add-close" class="add-modal-close" aria-label="Close">${ICON_CLOSE}</button>
      </div>
      <div class="add-modal-word">
        <div class="add-modal-prompt" id="lexa-add-prompt"></div>
        <div class="add-modal-pron" id="lexa-add-pron" hidden></div>
        <div class="add-modal-answer" id="lexa-add-answer"></div>
      </div>
      <p class="add-modal-copy">${escapeHtml(t.modalCopy)}</p>
      <div class="add-modal-actions">
        <a href="${deepLink}" class="btn btn-primary btn-block">${escapeHtml(t.modalOpen)}</a>
        <a href="${escapeHtml(deckStoreUrl)}" class="btn btn-secondary btn-block">${escapeHtml(t.modalGetApp)}</a>
        <button type="button" id="lexa-add-copyword" class="add-modal-copyword">${escapeHtml(t.modalCopyWord)}</button>
      </div>
    </dialog>

    <div class="mobile-sticky-cta">
      <div class="mobile-sticky-inner">
        <a href="${deepLink}" class="btn btn-primary">${escapeHtml(t.openLexa)}</a>
        <a href="${escapeHtml(deckStoreUrl)}" class="btn btn-secondary">${escapeHtml(t.getApp)}</a>
      </div>
    </div>
  `;

  const clientScript = `
    <script id="lexa-deck-cards" type="application/json">${safeJsonLd({
      speechLang,
      copiedLabel: t.copied,
      copyLabel: t.copyLink,
      copyWordLabel: t.modalCopyWord,
      copiedWordLabel: t.modalCopiedWord,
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

      // Add-to-deck modal
      const modal = document.getElementById("lexa-add-modal");
      const mPrompt = document.getElementById("lexa-add-prompt");
      const mPron = document.getElementById("lexa-add-pron");
      const mAnswer = document.getElementById("lexa-add-answer");
      const mCopyWord = document.getElementById("lexa-add-copyword");
      let selectedWordLine = "";

      document.querySelectorAll(".add-btn[data-add-prompt]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const p = btn.getAttribute("data-add-prompt") || "";
          const a = btn.getAttribute("data-add-answer") || "";
          const pr = btn.getAttribute("data-add-pron") || "";
          if (mPrompt) mPrompt.textContent = p;
          if (mPron) { mPron.textContent = pr; mPron.hidden = !pr; }
          if (mAnswer) mAnswer.textContent = a;
          selectedWordLine = p + (a ? " — " + a : "");
          if (mCopyWord) mCopyWord.textContent = cfg.copyWordLabel || "Copy";
          if (modal && typeof modal.showModal === "function") {
            modal.showModal();
          } else {
            location.href = "${deepLink}";
          }
        });
      });

      document.getElementById("lexa-add-close")?.addEventListener("click", () => modal?.close());
      modal?.addEventListener("click", (e) => {
        if (e.target === modal) modal.close();
      });
      mCopyWord?.addEventListener("click", async () => {
        if (!selectedWordLine) return;
        try {
          await navigator.clipboard.writeText(selectedWordLine);
          mCopyWord.textContent = cfg.copiedWordLabel || "Copied";
        } catch {}
      });

      // Mode tabs (Words / Flashcards)
      const listPanel = document.getElementById("lexa-panel-list");
      const cardsPanel = document.getElementById("lexa-panel-cards");
      document.querySelectorAll("[data-mode-tab]").forEach((tab) => {
        tab.addEventListener("click", () => {
          const mode = tab.getAttribute("data-mode-tab");
          document.querySelectorAll("[data-mode-tab]").forEach((t) => {
            const active = t === tab;
            t.classList.toggle("is-active", active);
            t.setAttribute("aria-selected", active ? "true" : "false");
          });
          if (listPanel) listPanel.hidden = mode !== "list";
          if (cardsPanel) cardsPanel.hidden = mode !== "cards";
        });
      });

      // Flashcard preview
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

      const player = document.getElementById("scene-player");
      const loopBtn = document.getElementById("scene-loop-btn");
      const speedBtn = document.getElementById("scene-speed-btn");
      let sceneLoopOn = true;
      let sceneSlowOn = false;
      let sceneYt = null;
      let sceneTimer = null;
      let sceneStart = 0;
      let sceneEnd = 0;

      function stopSceneTimer() {
        if (sceneTimer) { clearInterval(sceneTimer); sceneTimer = null; }
      }

      function destroySceneYt() {
        stopSceneTimer();
        try { sceneYt?.destroy?.(); } catch {}
        sceneYt = null;
      }

      loopBtn?.addEventListener("click", () => {
        sceneLoopOn = !sceneLoopOn;
        loopBtn.classList.toggle("is-active", sceneLoopOn);
        loopBtn.setAttribute("aria-pressed", String(sceneLoopOn));
        loopBtn.textContent = sceneLoopOn
          ? (document.documentElement.lang === "ja" ? "🔁 ループ ON" : "🔁 Loop ON")
          : (document.documentElement.lang === "ja" ? "🔁 ループ OFF" : "🔁 Loop OFF");
      });

      speedBtn?.addEventListener("click", () => {
        sceneSlowOn = !sceneSlowOn;
        speedBtn.classList.toggle("is-active", sceneSlowOn);
        speedBtn.setAttribute("aria-pressed", String(sceneSlowOn));
        speedBtn.textContent = sceneSlowOn ? "🐢 0.75x" : "1.0x";
        try { sceneYt?.setPlaybackRate?.(sceneSlowOn ? 0.75 : 1); } catch {}
      });

      document.querySelectorAll("[data-scene-src]").forEach(button => {
        button.addEventListener("click", async () => {
          destroySceneYt();
          const frameBox = player.querySelector(".scene-frame");
          const videoId = button.dataset.videoId;
          const startMs = Number(button.dataset.startMs);
          const endMs = Number(button.dataset.endMs);

          if (videoId && Number.isFinite(startMs) && Number.isFinite(endMs) && endMs > startMs && window.LEXAPlayer?.loadYouTubeApi) {
            sceneStart = Math.max(0, startMs / 1000 - 0.12);
            sceneEnd = endMs / 1000 + 0.2;
            const mount = document.createElement("div");
            frameBox.replaceChildren(mount);
            player.showModal();
            try {
              const YT = await window.LEXAPlayer.loadYouTubeApi();
              sceneYt = new YT.Player(mount, {
                host: "https://www.youtube-nocookie.com",
                videoId,
                playerVars: { autoplay: 1, controls: 1, rel: 0, playsinline: 1, start: Math.floor(sceneStart) },
                events: {
                  onReady(ev) {
                    try {
                      ev.target.setPlaybackRate(sceneSlowOn ? 0.75 : 1);
                      ev.target.seekTo(sceneStart, true);
                      ev.target.playVideo();
                    } catch {}
                    sceneTimer = setInterval(() => {
                      if (!sceneYt || typeof sceneYt.getCurrentTime !== "function") return;
                      let t = 0;
                      try { t = sceneYt.getCurrentTime(); } catch { return; }
                      if (t >= sceneEnd - 0.12) {
                        if (sceneLoopOn) sceneYt.seekTo(sceneStart, true);
                        else sceneYt.pauseVideo();
                      }
                    }, 50);
                  },
                },
              });
              return;
            } catch {}
          }

          const frame = document.createElement("iframe");
          frame.title = button.getAttribute("aria-label");
          frame.allow = "autoplay; encrypted-media; fullscreen";
          frame.src = button.dataset.sceneSrc;
          frameBox.replaceChildren(frame);
          player.showModal();
        });
      });
      player.addEventListener("close", () => {
        destroySceneYt();
        player.querySelector(".scene-frame").replaceChildren();
      });

      // Word list search & red sheet
      const listEl = document.getElementById("lexa-word-list");
      const rows = listEl ? Array.from(listEl.querySelectorAll(".word-row")) : [];
      const searchEl = document.getElementById("lexa-search");
      const emptyEl = document.getElementById("lexa-empty-filter");
      const redSheetBtn = document.getElementById("lexa-redsheet-btn");
      let redSheetOn = false;

      searchEl?.addEventListener("input", () => {
        const q = (searchEl.value || "").trim().toLowerCase();
        let visible = 0;
        rows.forEach((row) => {
          const show = !q || (row.getAttribute("data-search") || "").includes(q);
          row.hidden = !show;
          if (show) visible++;
        });
        if (emptyEl) emptyEl.hidden = visible > 0;
      });

      redSheetBtn?.addEventListener("click", () => {
        redSheetOn = !redSheetOn;
        redSheetBtn.classList.toggle("is-active", redSheetOn);
        redSheetBtn.setAttribute("aria-pressed", redSheetOn ? "true" : "false");
        listEl?.classList.toggle("mask-answer", redSheetOn);
        rows.forEach((r) => r.classList.remove("is-revealed"));
      });

      rows.forEach((row) => {
        row.addEventListener("click", (e) => {
          if (!redSheetOn) return;
          if (e.target && e.target.closest && e.target.closest(".speak-btn, .add-btn, .scene-play")) return;
          row.classList.toggle("is-revealed");
        });
        row.addEventListener("keydown", (e) => {
          if (e.target === row && redSheetOn && (e.code === "Space" || e.key === "Enter")) {
            e.preventDefault();
            row.classList.toggle("is-revealed");
          }
        });
      });

      const copyBtn = document.getElementById("lexa-copy-link");
      const copyLabel = document.getElementById("lexa-copy-label");
      copyBtn?.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(cfg.shareUrl || location.href);
          if (copyLabel) copyLabel.textContent = cfg.copiedLabel;
          setTimeout(() => { if (copyLabel) copyLabel.textContent = cfg.copyLabel; }, 2200);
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
    ogImage,
    prevUrl,
    nextUrl,
    jsonLd,
    bodyHtml,
    scriptsHtml: `<script defer src="/lexa-player.js"></script>${clientScript}`,
    providerToken: options.providerToken,
  });
}

export function renderDeckNotFound(uiLocale: "ja" | "en", siteUrl = SITE_URL): string {
  const ja = uiLocale === "ja";
  const title = ja ? "この単語帳は見つかりませんでした｜LEXA" : "Deck not available | LEXA";
  const description = ja
    ? "作成者が公開を停止したか、URLが変更された可能性があります。"
    : "The author may have stopped sharing this deck, or the link has changed.";
  const bodyHtml = `
    <div class="container" style="max-width:560px;">
      <section class="surface" style="text-align:center;padding:44px 24px;">
        <h1 class="page-title" style="font-size:24px;">${escapeHtml(ja ? "この共有デッキは利用できません" : "This deck isn't available")}</h1>
        <p class="page-subtitle" style="margin:10px auto 0;">${escapeHtml(description)}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:22px;">
          <a href="/decks" class="btn btn-primary">${escapeHtml(ja ? "みんなの単語帳へ" : "Browse Decks")}</a>
          <a href="/${uiLocale}/" class="btn btn-secondary">${escapeHtml(ja ? "LEXAトップへ" : "Home")}</a>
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

export function renderDeckTemporarilyUnavailable(uiLocale: "ja" | "en", siteUrl = SITE_URL): string {
  const ja = uiLocale === "ja";
  const title = ja ? "ただいま単語帳を表示できません｜LEXA" : "Deck temporarily unavailable | LEXA";
  const description = ja
    ? "一時的に読み込めませんでした。しばらくしてからもう一度お試しください。"
    : "We couldn't load this deck right now. Please try again in a moment.";
  const bodyHtml = `
    <div class="container" style="max-width:560px;">
      <section class="surface" style="text-align:center;padding:44px 24px;">
        <h1 class="page-title" style="font-size:24px;">${escapeHtml(ja ? "ただいま表示できません" : "Temporarily unavailable")}</h1>
        <p class="page-subtitle" style="margin:10px auto 0;">${escapeHtml(description)}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:22px;">
          <a href="/decks" class="btn btn-primary">${escapeHtml(ja ? "みんなの単語帳へ" : "Browse Decks")}</a>
          <a href="/${uiLocale}/" class="btn btn-secondary">${escapeHtml(ja ? "LEXAトップへ" : "Home")}</a>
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

/**
 * The answer for a deck URL while the deck service is failing: a retryable
 * 503 that is never cached, so crawlers keep the URL instead of dropping it.
 */
export function deckTemporarilyUnavailableResponse(uiLocale: "ja" | "en", siteUrl = SITE_URL): Response {
  return new Response(renderDeckTemporarilyUnavailable(uiLocale, siteUrl), {
    status: 503,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "no-store",
      "Retry-After": "120",
    },
  });
}
