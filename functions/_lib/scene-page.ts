import {
  escapeHtml,
  ICON_CLOSE,
  ICON_COPY,
  ICON_EYE_OFF,
  ICON_PLAY,
  ICON_PLUS,
  ICON_SEARCH,
  ICON_SHARE,
  ICON_SPEAKER,
  renderPageShell,
  safeJsonLd,
} from "./html.ts";
import type { SceneGuide, ScenePhrase } from "./scenes-data.ts";
import { APP_STORE_URL, languageLabel, languageSpeechCode, SITE_URL } from "./shared-decks.ts";

function formatTimestamp(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function renderPhraseRow(phrase: ScenePhrase, uiLocale: "ja" | "en"): string {
  const ja = uiLocale === "ja";
  const timeLabel = formatTimestamp(phrase.timestampSeconds);
  const searchAttr = escapeHtml(
    [
      phrase.expression,
      phrase.pronunciation ?? "",
      phrase.meaning,
      phrase.nuance,
      phrase.quote,
      phrase.quoteTranslation,
    ]
      .join(" ")
      .toLowerCase(),
  );

  return `<article class="word-row" data-search="${searchAttr}" tabindex="0">
    <div class="word-left">
      <div class="word-prompt">
        <span>${escapeHtml(phrase.expression)}</span>
        <span class="register-tag">${escapeHtml(phrase.register)}</span>
      </div>
      ${phrase.pronunciation ? `<div class="word-pron">${escapeHtml(phrase.pronunciation)}</div>` : ""}
      <button type="button" class="time-chip" data-jump-seconds="${phrase.timestampSeconds}" aria-label="${escapeHtml(ja ? `${timeLabel} から再生` : `Play from ${timeLabel}`)}">
        ${ICON_PLAY}
        <span>${timeLabel}</span>
      </button>
    </div>
    <div class="word-right">
      <div class="word-answer">${escapeHtml(phrase.meaning)}</div>
      <div class="scene-nuance">${escapeHtml(phrase.nuance)}</div>
      <div class="scene-quote">
        <strong>${escapeHtml(phrase.quote)}</strong>
        <span>${escapeHtml(phrase.quoteTranslation)}</span>
      </div>
    </div>
    <div class="word-actions">
      <button type="button" class="speak-btn" data-speak="${escapeHtml(phrase.expression)}" aria-label="${ja ? "発音を聞く" : "Listen"}" title="${ja ? "発音を聞く" : "Listen"}">${ICON_SPEAKER}</button>
      <button type="button" class="add-btn" data-add-prompt="${escapeHtml(phrase.expression)}" data-add-answer="${escapeHtml(phrase.meaning)}" data-add-pron="${escapeHtml(phrase.pronunciation ?? "")}" aria-label="${escapeHtml(ja ? `「${phrase.expression}」を追加` : `Add "${phrase.expression}"`)}">${ICON_PLUS}<span>${ja ? "追加" : "Add"}</span></button>
    </div>
  </article>`;
}

export function renderScenePage(
  scene: SceneGuide,
  otherScenes: readonly SceneGuide[],
  options: { siteUrl?: string; uiLocale?: "ja" | "en" } = {},
): string {
  const siteUrl = (options.siteUrl || SITE_URL).replace(/\/+$/, "");
  const uiLocale: "ja" | "en" = options.uiLocale ?? (scene.native === "ja" ? "ja" : "en");
  const ja = uiLocale === "ja";

  const learningName = languageLabel(scene.learning, uiLocale);
  const nativeName = languageLabel(scene.native, uiLocale);
  const speechLang = languageSpeechCode(scene.learning);
  const canonicalUrl = `${siteUrl}/scenes/${scene.slug}`;
  const youtubeWatchUrl = `https://www.youtube.com/watch?v=${scene.videoId}&t=${scene.startSeconds}s`;
  const embedSrc = `https://www.youtube.com/embed/${scene.videoId}?start=${scene.startSeconds}&rel=0`;
  const ogImage = `https://i.ytimg.com/vi/${scene.videoId}/hqdefault.jpg`;

  const title = ja
    ? `${scene.title}｜YouTube${learningName}フレーズまとめ｜LEXA`
    : `${scene.title} — ${learningName} Video Phrase Guide | LEXA`;
  const description = scene.subtitle;

  const deepLink = scene.linkedDeckId
    ? `lexa://d/${scene.linkedDeckId}`
    : APP_STORE_URL;

  const xShareText = ja
    ? `${scene.title}｜動画のフレーズ＆ニュアンスまとめ（LEXA）`
    : `${scene.title} — Video phrase breakdown on LEXA`;
  const xShareHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(xShareText)}&url=${encodeURIComponent(canonicalUrl)}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "LEXA", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: ja ? "動画フレーズ" : "Video Scenes", item: `${siteUrl}/scenes` },
        { "@type": "ListItem", position: 3, name: scene.title, item: canonicalUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: scene.sourceTitle,
      description: scene.subtitle,
      thumbnailUrl: [ogImage],
      uploadDate: scene.publishedDate,
      embedUrl: `https://www.youtube.com/embed/${scene.videoId}`,
      contentUrl: youtubeWatchUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: scene.title,
      description: scene.subtitle,
      url: canonicalUrl,
      inLanguage: [scene.learning, scene.native],
      learningResourceType: "Video phrase guide",
      isAccessibleForFree: true,
      provider: { "@type": "Organization", name: "LEXA", url: siteUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      name: scene.title,
      description: scene.subtitle,
      url: canonicalUrl,
      hasDefinedTerm: scene.phrases.map((p) => ({
        "@type": "DefinedTerm",
        name: p.expression,
        description: p.meaning,
      })),
    },
  ];

  const t = ja
    ? {
        scenes: "動画フレーズ",
        count: `${scene.phrases.length}表現`,
        watchOriginal: "YouTubeで元動画を見る",
        jumpHint: "下のタイムスタンプを押すとその場面から再生します",
        searchPlaceholder: "フレーズ・意味・解説を検索",
        hideMeanings: "意味を隠す",
        emptyFilter: "該当する表現が見つかりませんでした。",
        sidebarTitle: "この動画の表現をLEXAで復習",
        sidebarCopy: "動画のシーンごと保存して、忘却曲線（FSRS）とSNSを開く前の5問クイズで定着させられます。",
        openLexa: scene.linkedDeckId ? "関連デッキをLEXAで開く" : "LEXAアプリを開く",
        getApp: "App Storeで入手",
        viewDeckWeb: "関連の共有単語帳をWebで見る",
        copyLink: "リンクをコピー",
        copied: "コピーしました",
        shareX: "シェア",
        otherTitle: "他の動画フレーズまとめ",
        modalKicker: "LEXAの単語帳に追加",
        modalCopy: "LEXAアプリで開くと、この表現や動画シーンを自分のライブラリに保存し、FSRSやSNS解除クイズで復習できます。",
        modalOpen: scene.linkedDeckId ? "LEXAで開いて単語帳に追加" : "App StoreでLEXAを入手",
        modalGetApp: "App StoreでLEXAを入手",
        modalCopyWord: "このフレーズと意味をコピー",
        modalCopiedWord: "コピーしました",
      }
    : {
        scenes: "Video Scenes",
        count: `${scene.phrases.length} expressions`,
        watchOriginal: "Watch on YouTube",
        jumpHint: "Tap any timestamp below to jump to that exact line",
        searchPlaceholder: "Search phrases, meanings, or notes",
        hideMeanings: "Hide meanings",
        emptyFilter: "No matching phrases.",
        sidebarTitle: "Review these scenes in LEXA",
        sidebarCopy: "Save vocabulary linked to real video scenes and review with FSRS and Screen Time unlock quizzes.",
        openLexa: scene.linkedDeckId ? "Open deck in LEXA" : "Download LEXA",
        getApp: "Get on App Store",
        viewDeckWeb: "View related deck online",
        copyLink: "Copy link",
        copied: "Copied",
        shareX: "Share",
        otherTitle: "More video phrase guides",
        modalKicker: "Add to LEXA",
        modalCopy: "Open LEXA to save this expression to your library and review it with FSRS and Screen Time unlock quizzes.",
        modalOpen: scene.linkedDeckId ? "Open in LEXA to add" : "Download LEXA on App Store",
        modalGetApp: "Download LEXA on App Store",
        modalCopyWord: "Copy this phrase",
        modalCopiedWord: "Copied",
      };

  const relatedList = otherScenes.filter((s) => s.slug !== scene.slug);
  const relatedHtml =
    relatedList.length > 0
      ? `<section style="margin-top:40px;">
          <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:14px;">
            <h2 style="margin:0;font-size:18px;font-weight:800;">${escapeHtml(t.otherTitle)}</h2>
            <a href="/scenes" style="font-size:13px;font-weight:600;color:var(--text-muted);text-decoration:none;">${escapeHtml(ja ? "一覧へ" : "See all")}</a>
          </div>
          <div class="deck-grid">
            ${relatedList
              .map(
                (item) => `<a href="/scenes/${escapeHtml(item.slug)}" class="deck-card">
                  <div>
                    <img src="https://i.ytimg.com/vi/${escapeHtml(item.videoId)}/hqdefault.jpg" alt="" class="scene-thumb" loading="lazy">
                    <div class="deck-card-meta">${escapeHtml(languageLabel(item.learning, uiLocale))} · ${item.phrases.length}${ja ? "表現" : " phrases"}</div>
                    <h3 class="deck-card-title">${escapeHtml(item.title)}</h3>
                    <p class="deck-card-desc">${escapeHtml(item.subtitle)}</p>
                  </div>
                  <div class="deck-card-footer">
                    <span>${escapeHtml(item.channelName)}</span>
                    <span>${ja ? "見る" : "Open"}</span>
                  </div>
                </a>`,
              )
              .join("")}
          </div>
        </section>`
      : "";

  const bodyHtml = `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/${uiLocale}/">LEXA</a>
        <span aria-hidden="true">/</span>
        <a href="/scenes">${escapeHtml(t.scenes)}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">${escapeHtml(learningName)}</span>
      </nav>

      <div class="deck-layout">
        <div>
          <header class="page-header">
            <div class="meta-line">
              <span>${escapeHtml(learningName)} × ${escapeHtml(nativeName)} · ${escapeHtml(t.count)} · ${escapeHtml(scene.channelName)}</span>
            </div>
            <h1 class="page-title">${escapeHtml(scene.title)}</h1>
            <p class="page-subtitle">${escapeHtml(scene.subtitle)}</p>
          </header>

          <div class="scene-player-wrap${scene.orientation === "portrait" ? " is-portrait" : ""}" id="lexa-player-wrap">
            <div class="scene-player">
              <iframe
                id="lexa-yt-iframe"
                src="${escapeHtml(embedSrc)}"
                title="${escapeHtml(scene.sourceTitle)}"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
                loading="lazy"
              ></iframe>
            </div>
            <div class="scene-player-bar">
              <span>${escapeHtml(t.jumpHint)}</span>
              <a href="${escapeHtml(youtubeWatchUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.watchOriginal)} ↗</a>
            </div>
          </div>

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

          <div class="word-sheet" id="lexa-word-list">
            ${scene.phrases.map((phrase) => renderPhraseRow(phrase, uiLocale)).join("\n")}
          </div>
          <p class="surface" id="lexa-empty-filter" hidden style="text-align:center;color:var(--text-muted);margin-top:12px;">${escapeHtml(t.emptyFilter)}</p>

          ${relatedHtml}
        </div>

        <aside class="sidebar">
          <div class="surface">
            <h2 class="sidebar-title">${escapeHtml(t.sidebarTitle)}</h2>
            <p class="sidebar-copy">${escapeHtml(t.sidebarCopy)}</p>
            <div class="sidebar-stack">
              <a href="${deepLink}" class="btn btn-primary btn-block">${escapeHtml(t.openLexa)}</a>
              <a href="${APP_STORE_URL}" class="btn btn-secondary btn-block">${escapeHtml(t.getApp)}</a>
              ${
                scene.linkedDeckSlugPath
                  ? `<a href="${escapeHtml(scene.linkedDeckSlugPath)}" class="btn btn-secondary btn-block">${escapeHtml(t.viewDeckWeb)}</a>`
                  : ""
              }
            </div>
            <div class="sidebar-links">
              <button type="button" id="lexa-copy-link">${ICON_COPY}<span id="lexa-copy-label">${escapeHtml(t.copyLink)}</span></button>
              <a href="${xShareHref}" target="_blank" rel="noopener noreferrer">${ICON_SHARE}<span>${escapeHtml(t.shareX)}</span></a>
            </div>
          </div>
        </aside>
      </div>
    </div>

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
        ${scene.linkedDeckId ? `<a href="${APP_STORE_URL}" class="btn btn-secondary btn-block">${escapeHtml(t.modalGetApp)}</a>` : ""}
        <button type="button" id="lexa-add-copyword" class="add-modal-copyword">${escapeHtml(t.modalCopyWord)}</button>
      </div>
    </dialog>

    <div class="mobile-sticky-cta">
      <div class="mobile-sticky-inner">
        <a href="${deepLink}" class="btn btn-primary">${escapeHtml(t.openLexa)}</a>
        <a href="${APP_STORE_URL}" class="btn btn-secondary">${escapeHtml(t.getApp)}</a>
      </div>
    </div>
  `;

  const clientScript = `
    <script id="lexa-scene-cfg" type="application/json">${safeJsonLd({
      videoId: scene.videoId,
      speechLang,
      shareUrl: canonicalUrl,
      copiedLabel: t.copied,
      copyLabel: t.copyLink,
      copyWordLabel: t.modalCopyWord,
      copiedWordLabel: t.modalCopiedWord,
    })}</script>
    <script>
    (() => {
      const cfgEl = document.getElementById("lexa-scene-cfg");
      if (!cfgEl) return;
      const cfg = JSON.parse(cfgEl.textContent || "{}");

      // Timestamp jump inside official YouTube embed
      const iframe = document.getElementById("lexa-yt-iframe");
      const playerWrap = document.getElementById("lexa-player-wrap");
      document.querySelectorAll(".time-chip[data-jump-seconds]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const sec = Number.parseInt(btn.getAttribute("data-jump-seconds") || "0", 10);
          document.querySelectorAll(".time-chip").forEach((b) => b.classList.toggle("is-playing", b === btn));
          if (iframe && cfg.videoId) {
            iframe.src = "https://www.youtube.com/embed/" + encodeURIComponent(cfg.videoId) + "?start=" + sec + "&autoplay=1&rel=0";
          }
          if (playerWrap && window.innerWidth <= 960) {
            playerWrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        });
      });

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

      const listEl = document.getElementById("lexa-word-list");
      const rows = listEl ? Array.from(listEl.querySelectorAll(".word-row")) : [];
      const searchEl = document.getElementById("lexa-search");
      const emptyEl = document.getElementById("lexa-empty-filter");
      const redBtn = document.getElementById("lexa-redsheet-btn");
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

      redBtn?.addEventListener("click", () => {
        redSheetOn = !redSheetOn;
        redBtn.classList.toggle("is-active", redSheetOn);
        redBtn.setAttribute("aria-pressed", redSheetOn ? "true" : "false");
        listEl?.classList.toggle("mask-answer", redSheetOn);
        rows.forEach((r) => r.classList.remove("is-revealed"));
      });

      rows.forEach((row) => {
        row.addEventListener("click", (e) => {
          if (!redSheetOn) return;
          if (e.target && e.target.closest && e.target.closest(".speak-btn, .add-btn, .time-chip")) return;
          row.classList.toggle("is-revealed");
        });
      });

      const modal = document.getElementById("lexa-add-modal");
      const mPrompt = document.getElementById("lexa-add-prompt");
      const mPron = document.getElementById("lexa-add-pron");
      const mAnswer = document.getElementById("lexa-add-answer");
      const mCopyWord = document.getElementById("lexa-add-copyword");
      let selectedLine = "";

      document.querySelectorAll(".add-btn[data-add-prompt]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const p = btn.getAttribute("data-add-prompt") || "";
          const a = btn.getAttribute("data-add-answer") || "";
          const pr = btn.getAttribute("data-add-pron") || "";
          if (mPrompt) mPrompt.textContent = p;
          if (mPron) { mPron.textContent = pr; mPron.hidden = !pr; }
          if (mAnswer) mAnswer.textContent = a;
          selectedLine = p + (a ? " — " + a : "");
          if (mCopyWord) mCopyWord.textContent = cfg.copyWordLabel || "Copy";
          if (modal && typeof modal.showModal === "function") modal.showModal();
        });
      });

      document.getElementById("lexa-add-close")?.addEventListener("click", () => modal?.close());
      modal?.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
      mCopyWord?.addEventListener("click", async () => {
        if (!selectedLine) return;
        try {
          await navigator.clipboard.writeText(selectedLine);
          mCopyWord.textContent = cfg.copiedWordLabel || "Copied";
        } catch {}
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
    robots: "index, follow",
    ogType: "article",
    ogImage,
    jsonLd,
    bodyHtml,
    scriptsHtml: clientScript,
  });
}

export function renderScenesIndexPage(
  scenes: readonly SceneGuide[],
  options: { uiLocale: "ja" | "en"; siteUrl?: string },
): string {
  const { uiLocale } = options;
  const ja = uiLocale === "ja";
  const siteUrl = (options.siteUrl || SITE_URL).replace(/\/+$/, "");
  const canonicalUrl = `${siteUrl}/scenes`;

  const title = ja ? "動画フレーズまとめ｜LEXA" : "Video Phrase Guides | LEXA";
  const description = ja
    ? "YouTubeやアニメの実際の動画から、重要表現・ニュアンス解説・タイムスタンプをまとめた学習ガイド。"
    : "Real expressions, nuance notes, and timestamped clips curated from YouTube and anime.";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "LEXA", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: ja ? "動画フレーズ" : "Video Scenes", item: canonicalUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: title,
      description,
      url: canonicalUrl,
    },
  ];

  const cardsHtml = scenes
    .map((scene) => {
      const lName = languageLabel(scene.learning, uiLocale);
      const samples = scene.phrases.slice(0, 3);
      return `<a href="/scenes/${escapeHtml(scene.slug)}" class="deck-card">
        <div>
          <img src="https://i.ytimg.com/vi/${escapeHtml(scene.videoId)}/hqdefault.jpg" alt="" class="scene-thumb" loading="lazy">
          <div class="deck-card-meta">${escapeHtml(lName)} · ${scene.phrases.length}${ja ? "表現" : " phrases"}</div>
          <h2 class="deck-card-title">${escapeHtml(scene.title)}</h2>
          <p class="deck-card-desc">${escapeHtml(scene.subtitle)}</p>
          <div class="deck-card-samples">
            ${samples
              .map(
                (p) => `<div class="deck-card-sample-row">
                  <strong>${escapeHtml(p.expression)}</strong>
                  <span>${escapeHtml(p.meaning)}</span>
                </div>`,
              )
              .join("")}
          </div>
        </div>
        <div class="deck-card-footer">
          <span>${escapeHtml(scene.channelName)}</span>
          <span>${ja ? "見る" : "Open"}</span>
        </div>
      </a>`;
    })
    .join("");

  const bodyHtml = `
    <div class="container">
      <div class="page-header">
        <h1 class="page-title">${escapeHtml(ja ? "動画フレーズまとめ" : "Video Phrase Guides")}</h1>
        <p class="page-subtitle" style="margin-top:6px;">${escapeHtml(description)}</p>
      </div>
      <div class="deck-grid">
        ${cardsHtml}
      </div>
    </div>
  `;

  return renderPageShell({
    uiLocale,
    title,
    description,
    canonicalUrl,
    robots: "index, follow",
    jsonLd,
    bodyHtml,
  });
}
