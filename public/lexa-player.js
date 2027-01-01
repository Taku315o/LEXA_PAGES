(() => {
  "use strict";

  const STORAGE_SAVED = "lexa.web.saved.v1";
  const STORAGE_RECENT = "lexa.web.recent.v1";
  const STORAGE_SUB_MODE = "lexa.web.submode.v1";
  const detectedPt = (() => {
    try {
      const href = document
        .querySelector('.header-cta[href*="apps.apple.com"]')
        ?.getAttribute("href");
      return (href && new URL(href).searchParams.get("pt")) || "128819273";
    } catch {
      return "128819273";
    }
  })();
  const pageEl = document.querySelector("[data-lexa-page]");
  const pageSlug = pageEl?.dataset.lexaPage || "";
  const trayCt = /^[a-z0-9_-]{1,30}$/.test(pageEl?.dataset.lexaCt || "")
    ? pageEl.dataset.lexaCt
    : "web_saved_tray";
  const DEFAULT_APP_STORE = `https://apps.apple.com/app/id6772115459?pt=${encodeURIComponent(detectedPt)}&ct=${encodeURIComponent(trayCt)}&mt=8`;
  const uiLocale = document.documentElement.lang?.toLowerCase().startsWith("en") ? "en" : "ja";
  const ja = uiLocale === "ja";

  const articleSlug = pageEl?.dataset.lexaArticle || "";
  const articleCategory = pageEl?.dataset.lexaArticleCategory || "";
  const articleType = pageEl?.dataset.lexaArticleType || "";

  function trackArticle(eventName, extraProps) {
    if (!articleSlug) return;
    if (navigator.globalPrivacyControl || navigator.doNotTrack === "1") return;
    let utmSource = "";
    let utmCampaign = "";
    try {
      const sp = new URLSearchParams(location.search || "");
      utmSource = sp.get("utm_source") || "";
      utmCampaign = sp.get("utm_campaign") || "";
    } catch {}
    fetch(
      `/events/article/${encodeURIComponent(eventName)}/${encodeURIComponent(articleSlug)}`,
      {
        method: "POST",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          article_category: articleCategory,
          article_type: articleType,
          language_pair: "en-ja",
          source: "articles",
          utm_source: utmSource,
          utm_campaign: utmCampaign,
          ...(extraProps || {}),
        }),
      },
    ).catch(() => {});
  }

  function track(eventName, slugOverride) {
    if (navigator.globalPrivacyControl || navigator.doNotTrack === "1") return;
    const slug = slugOverride || pageSlug || "hub";
    fetch(`/events/learn/${encodeURIComponent(eventName)}/${encodeURIComponent(slug)}`, {
      method: "POST",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      keepalive: true,
    }).catch(() => {});
  }

  // ── Web Speech API helper ──────────────────────────────────────────────
  function speak(text, lang = "en-US", rate = 0.92) {
    if (!text || !("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/[→/]/g, ". "));
      u.lang = lang;
      u.rate = rate;
      window.speechSynthesis.speak(u);
      return true;
    } catch {
      return false;
    }
  }

  // ── Local Storage Review Tray ──────────────────────────────────────────
  function readList(key) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeList(key, items) {
    try {
      localStorage.setItem(key, JSON.stringify(items));
      return true;
    } catch {
      // Storage may be unavailable in private browsing modes.
    }
  }

  function getSaved() {
    return readList(STORAGE_SAVED).filter((x) => x && typeof x.term === "string");
  }

  function isSaved(term) {
    const key = String(term || "").trim().toLowerCase();
    return getSaved().some((x) => String(x.term || "").trim().toLowerCase() === key);
  }

  function toggleSavedItem(item) {
    const term = String(item?.term || "").trim();
    if (!term) return false;
    const key = term.toLowerCase();
    const list = getSaved();
    const previous = list.find(x => String(x.term || "").trim().toLowerCase() === key);
    const exists = previous && (!item.clipId || previous.clipId === item.clipId);
    const next = exists
      ? list.filter((x) => String(x.term || "").trim().toLowerCase() !== key)
      : [
          {
            clipId: item.clipId || "",
            slug: item.slug || "",
            term,
            meaning: item.meaning || "",
            en: item.en || "",
            ja: item.ja || "",
            deckId: item.deckId || "",
          },
          ...list.filter(x => x !== previous),
        ];
    if (!writeList(STORAGE_SAVED, next)) {
      window.alert("保存できませんでした。ブラウザのストレージ設定や空き容量をご確認ください。");
      return false;
    }
    if (typeof document.dispatchEvent === "function") document.dispatchEvent(new Event("lexa-saved"));
    if (!exists) {
      track("bookmark_added");
      trackArticle("article_phrase_saved", { phrase_id: item.slug || "" });
    }
    syncSaveButtons();
    renderReviewTray();
    return !exists;
  }

  function addSavedItem(item) {
    if (!isSaved(item.term)) toggleSavedItem(item);
  }

  function exportCsv(rows, filename) {
    const lines = rows.map((row) =>
      row.map((val) => `"${String(val ?? "").replaceAll('"', '""')}"`).join(","),
    );
    const csv = "\uFEFFterm,meaning,example,example_translation\r\n" + lines.join("\r\n") + "\r\n";
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    link.download = filename || `LEXA-${pageSlug || "saved"}.csv`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
    track("csv_requested");
  }

  function syncSaveButtons() {
    document.querySelectorAll("[data-save-term]").forEach((btn) => {
      const saved = isSaved(btn.dataset.saveTerm);
      btn.setAttribute("aria-pressed", String(saved));
      btn.classList.toggle("is-saved", saved);
      const label = btn.querySelector("[data-save-label]") || btn;
      if (btn.dataset.saveShort === "1") {
        label.textContent = saved ? (ja ? "★ 保存済" : "★ Saved") : ja ? "＋ 保存" : "+ Save";
      } else {
        label.textContent = saved
          ? ja
            ? "★ 復習トレイに保存済"
            : "★ Saved to tray"
          : ja
            ? "＋ 復習トレイに保存"
            : "+ Save to review tray";
      }
    });
  }

  function ensureTrayDom() {
    let tray = document.getElementById("lexa-review-tray");
    if (tray) return tray;
    tray = document.createElement("div");
    tray.id = "lexa-review-tray";
    tray.className = "lexa-tray";
    tray.hidden = true;
    tray.innerHTML = `
      <div class="lexa-tray-bar">
        <button type="button" class="lexa-tray-toggle" id="lexa-tray-toggle" aria-expanded="false">
          <span class="lexa-tray-dot" aria-hidden="true"></span>
          <strong id="lexa-tray-count"></strong>
          <span class="lexa-tray-hint">${ja ? "このブラウザに保存" : "Review in LEXA on iPhone"}</span>
        </button>
        <a class="lexa-tray-cta" id="lexa-tray-cta" href="${DEFAULT_APP_STORE}">${ja ? "アプリを見る →" : "Open app →"}</a>
      </div>
      <div class="lexa-tray-drawer" id="lexa-tray-drawer" hidden>
        <div class="lexa-tray-drawer-head">
          <div>
            <strong>${ja ? "保存した表現トレイ" : "Your saved review tray"}</strong>
            <p>${ja ? "保存先はこのブラウザです。アプリには自動で同期されません。" : "Bring these expressions into LEXA on iPhone to review with FSRS and Screen Time unlock quizzes."}</p>
          </div>
          <button type="button" class="lexa-icon-close" id="lexa-tray-close" aria-label="${ja ? "閉じる" : "Close"}">×</button>
        </div>
        <div class="lexa-tray-items" id="lexa-tray-items"></div>
        <div class="lexa-tray-actions">
          <a class="btn btn-primary" id="lexa-tray-open-deck" href="${DEFAULT_APP_STORE}">${ja ? "App StoreでLEXAを入手（無料）" : "Get LEXA on App Store (Free)"}</a>
          <a class="btn btn-secondary" id="lexa-tray-deep" href="" hidden>${ja ? "関連デッキをアプリで開く" : "Open deck in LEXA"}</a>
          <button type="button" class="btn btn-secondary" id="lexa-tray-csv">${ja ? "CSVで保存" : "Export CSV"}</button>
          <button type="button" class="btn btn-secondary" id="lexa-tray-copy">${ja ? "一覧をコピー" : "Copy list"}</button>
        </div>
      </div>
    `;
    document.body.append(tray);

    const drawer = tray.querySelector("#lexa-tray-drawer");
    const toggleBtn = tray.querySelector("#lexa-tray-toggle");
    const closeBtn = tray.querySelector("#lexa-tray-close");
    toggleBtn?.addEventListener("click", () => {
      const opening = drawer.hidden;
      drawer.hidden = !opening;
      toggleBtn.setAttribute("aria-expanded", String(opening));
      if (opening) track("handoff_opened");
    });
    closeBtn?.addEventListener("click", () => {
      drawer.hidden = true;
      toggleBtn?.setAttribute("aria-expanded", "false");
    });
    tray.querySelector("#lexa-tray-csv")?.addEventListener("click", () => {
      const items = getSaved();
      if (!items.length) return;
      exportCsv(
        items.map((x) => [x.term, x.meaning, x.en, x.ja]),
        "LEXA-saved-phrases.csv",
      );
    });
    tray.querySelector("#lexa-tray-copy")?.addEventListener("click", async (e) => {
      const items = getSaved();
      if (!items.length) return;
      const text = items.map((x) => `${x.term} — ${x.meaning}`).join("\n");
      try {
        await navigator.clipboard.writeText(text);
        e.currentTarget.textContent = ja ? "コピーしました" : "Copied";
        setTimeout(() => {
          e.currentTarget.textContent = ja ? "一覧をコピー" : "Copy list";
        }, 2000);
      } catch {
        // Ignore clipboard errors.
      }
    });
    return tray;
  }

  function renderReviewTray() {
    const items = getSaved();
    const tray = ensureTrayDom();
    if (!items.length) {
      tray.hidden = true;
      return;
    }
    tray.hidden = false;
    tray.querySelector("#lexa-tray-count").textContent = ja
      ? `保存中 ${items.length}語`
      : `${items.length} saved`;

    const firstDeck = items.find((x) => x.deckId)?.deckId || "";
    const deepLink = tray.querySelector("#lexa-tray-deep");
    if (firstDeck) {
      deepLink.href = `lexa://d/${firstDeck}`;
      deepLink.hidden = false;
    } else {
      deepLink.hidden = true;
    }

    const listEl = tray.querySelector("#lexa-tray-items");
    listEl.replaceChildren();
    for (const item of items) {
      const row = document.createElement("div");
      row.className = "lexa-tray-item";
      const main = document.createElement("div");
      const title = item.slug
        ? Object.assign(document.createElement("a"), {
            href: `/phrases/en-ja/${item.slug}`,
            textContent: item.term,
          })
        : Object.assign(document.createElement("strong"), { textContent: item.term });
      const mean = document.createElement("span");
      mean.textContent = item.meaning;
      main.append(title, mean);

      const rm = document.createElement("button");
      rm.type = "button";
      rm.className = "lexa-tray-rm";
      rm.textContent = "×";
      rm.setAttribute("aria-label", ja ? `${item.term} を削除` : `Remove ${item.term}`);
      rm.addEventListener("click", () => toggleSavedItem(item));

      row.append(main, rm);
      listEl.append(row);
    }
  }

  // ── Word Dictionary Bottom Sheet ───────────────────────────────────────
  let wordSheetEl = null;
  let activePlayerPauseFn = null;
  let activePlayerRoot = null;

  function ensureWordSheet() {
    if (wordSheetEl) return wordSheetEl;
    const dlg = document.createElement("dialog");
    dlg.id = "lexa-word-sheet";
    dlg.className = "lexa-word-sheet";
    dlg.innerHTML = `
      <div class="lexa-ws-head">
        <div class="lexa-ws-title-group">
          <strong id="lexa-ws-term"></strong>
          <span id="lexa-ws-meta" class="lexa-ws-meta"></span>
        </div>
        <button type="button" class="lexa-icon-close" id="lexa-ws-close" aria-label="${ja ? "閉じる" : "Close"}">×</button>
      </div>
      <p id="lexa-ws-gloss" class="lexa-ws-gloss"></p>
      <div class="lexa-ws-actions">
        <button type="button" class="btn btn-secondary" id="lexa-ws-speak">🔊 ${ja ? "発音を聞く" : "Pronounce"}</button>
        <button type="button" class="btn btn-primary" id="lexa-ws-save">＋ ${ja ? "復習トレイに保存" : "Save"}</button>
      </div>
      <a id="lexa-ws-link" class="lexa-ws-link" hidden>${ja ? "詳しいニュアンス解説と別シーンを見る →" : "See full nuance & scenes →"}</a>
    `;
    document.body.append(dlg);
    dlg.querySelector("#lexa-ws-close")?.addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
    wordSheetEl = dlg;
    return dlg;
  }

  function openWordSheet(info) {
    if (typeof activePlayerPauseFn === "function") activePlayerPauseFn();
    track("word_tapped");
    const dlg = ensureWordSheet();
    dlg.querySelector("#lexa-ws-term").textContent = info.surface;
    const metaParts = [];
    if (info.headword && info.headword.toLowerCase() !== info.surface.toLowerCase()) {
      metaParts.push(info.headword);
    }
    if (info.pos) metaParts.push(info.pos.toUpperCase());
    const metaEl = dlg.querySelector("#lexa-ws-meta");
    metaEl.textContent = metaParts.join(" · ");
    metaEl.hidden = metaParts.length === 0;
    dlg.querySelector("#lexa-ws-gloss").textContent =
      info.gloss || (ja ? "文脈の意味は字幕全体の訳をご確認ください。" : "Check the line translation for context.");

    const speakBtn = dlg.querySelector("#lexa-ws-speak");
    speakBtn.onclick = () => {
      speak(info.headword || info.surface, "en-US", 0.9);
      track("audio_requested");
    };

    const saveBtn = dlg.querySelector("#lexa-ws-save");
    const syncSheetSave = () => {
      const saved = isSaved(info.headword || info.surface);
      saveBtn.textContent = saved
        ? ja
          ? "★ 保存済み"
          : "★ Saved"
        : ja
          ? "＋ 復習トレイに保存"
          : "+ Save";
    };
    syncSheetSave();
    saveBtn.onclick = () => {
      toggleSavedItem({
        slug: info.phraseSlug || "",
        term: info.headword || info.surface,
        meaning: info.gloss || "",
        en: info.en || "",
        ja: info.ja || "",
        deckId: info.deckId || "",
      });
      syncSheetSave();
    };

    const linkEl = dlg.querySelector("#lexa-ws-link");
    if (info.phraseHref) {
      linkEl.href = info.phraseHref;
      linkEl.hidden = false;
    } else {
      linkEl.hidden = true;
    }

    if (typeof dlg.showModal === "function") dlg.showModal();
  }

  // ── YouTube IFrame JS API loader ───────────────────────────────────────
  let ytApiPromise = null;
  function loadYouTubeApi() {
    if (window.YT && typeof window.YT.Player === "function") {
      return Promise.resolve(window.YT);
    }
    if (ytApiPromise) return ytApiPromise;
    ytApiPromise = new Promise((resolve, reject) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prev === "function") prev();
        resolve(window.YT);
      };
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.async = true;
      tag.onerror = () => reject(new Error("YouTube API failed"));
      document.head.append(tag);
    });
    return ytApiPromise;
  }

  // ── Subtitle Token Renderer ────────────────────────────────────────────
  function renderTokenSpans(container, tokens, fallbackText, ctx) {
    container.replaceChildren();
    if (!Array.isArray(tokens) || tokens.length === 0) {
      container.textContent = fallbackText || "";
      return [];
    }
    const spans = [];
    const targetNorm = (ctx.targetTerm || "").trim().toLowerCase();
    tokens.forEach((tok, idx) => {
      const [surface, s, e, gloss, rawHeadword, pos, pre, post] = tok;
      const headword = rawHeadword || surface;
      if (pre) container.append(document.createTextNode(pre));
      else if (idx > 0) container.append(document.createTextNode(" "));

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lexa-tok";
      if (targetNorm && targetNorm.split(/\s+/).includes(surface.toLowerCase())) {
        btn.classList.add("is-target");
      }
      btn.textContent = surface;
      btn.dataset.s = String(s);
      btn.dataset.e = String(e);
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        openWordSheet({
          surface,
          headword,
          pos,
          gloss,
          en: ctx.en,
          ja: ctx.ja,
          deckId: ctx.deckId,
          phraseSlug: ctx.phraseSlug,
          phraseHref: ctx.phraseHref,
        });
      });
      container.append(btn);
      spans.push({ el: btn, s: Number(s), e: Number(e) });
      if (post) container.append(document.createTextNode(post));
    });
    return spans;
  }

  // ── Main Phrase / Scene Loop Player ────────────────────────────────────
  function initPlayerRoot(root) {
    if (root.dataset.lexaInit === "1") return;
    root.dataset.lexaInit = "1";

    const dataScript = root.querySelector("script.lexa-player-data");
    if (!dataScript) return;
    let payload;
    try {
      payload = JSON.parse(dataScript.textContent || "{}");
    } catch {
      return;
    }
    const scenes = Array.isArray(payload.scenes) ? payload.scenes : [];
    if (!scenes.length) return;

    let activeIdx = scenes[Number(root.dataset.startScene)] ? Number(root.dataset.startScene) : 0;
    let loopOn = true;
    let slowOn = false;
    let subMode = "both";
    try {
      const savedMode = localStorage.getItem(STORAGE_SUB_MODE);
      if (savedMode === "both" || savedMode === "en" || savedMode === "off") subMode = savedMode;
    } catch {}

    let disposed = false;
    let previewTimeout;
    let started = false;
    let retriedSeek = false;
    let correctedStart = false;
    let earlyTime = null;
    let ready = false;
    let loadRequest = 0;
    const failedScenes = new Set();
    const preview = root.closest?.("#phrase-preview");
    let ytPlayer = null;
    let pollTimer = null;
    let loopCount = 0;
    let reportedLoop = false;
    let tokenEls = [];
    let currentLineStart = scenes[0].lineStart;
    let currentLineEnd = scenes[0].lineEnd;
    let fullSceneMode = false;

    const stage = root.querySelector(".lexa-stage");
    const facade = root.querySelector(".lexa-facade");
    const mount = root.querySelector(".lexa-yt-mount");
    const subWrap = root.querySelector(".lexa-sub-wrap");
    const enEl = root.querySelector(".lexa-sub-en");
    const jaEl = root.querySelector(".lexa-sub-ja");
    const sourceEl = root.querySelector(".lexa-source-line");
    const replayBadge = root.querySelector(".lexa-replay-overlay");
    const fallbackEl = root.querySelector(".lexa-player-fallback");

    const loopBtn = root.querySelector("[data-ctrl-loop]");
    const replayBtn = root.querySelector("[data-ctrl-replay]");
    const speedBtn = root.querySelector("[data-ctrl-speed]");
    const subBtn = root.querySelector("[data-ctrl-sub]");
    const fullBtn = root.querySelector("[data-ctrl-full]");
    const sceneTabs = Array.from(root.querySelectorAll("[data-scene-idx]"));
    const lineRows = Array.from(document.querySelectorAll(`[data-player-id="${root.id}"] [data-line-idx], .lexa-transcript-row[data-line-idx]`));

    function applySubMode() {
      if (!subWrap) return;
      subWrap.classList.toggle("is-en-only", subMode === "en");
      subWrap.classList.toggle("is-hidden-subs", subMode === "off");
      if (subBtn) {
        subBtn.textContent =
          subMode === "both"
            ? ja
              ? payload.learning ? "字幕: 対訳" : "字幕: 日英"
              : "Subs: Both"
            : subMode === "en"
              ? ja
                ? payload.learning ? "字幕: 原文" : "字幕: 英語のみ"
                : payload.learning ? "Subs: Japanese" : "Subs: EN"
              : ja
                ? "字幕: OFF"
                : "Subs: Off";
      }
    }

    function updateSceneUI(scene, overrideLine) {
      const line = overrideLine || scene;
      const save = preview && document.getElementById("preview-save");
      if (save) {
        const term = document.getElementById("preview-title").textContent;
        const sync = () => {
          const old = getSaved().find(b => b.term === term);
          const selected = old?.clipId === scene.clipId;
          save.setAttribute("aria-pressed", String(selected));
          save.textContent = selected ? "✓ 保存済み" : old ? "保存をこのシーンに変更" : "＋ このシーンを保存";
        };
        save.hidden = false;
        save.onclick = () => {
          toggleSavedItem({ term, clipId: scene.clipId, slug: payload.phraseSlug,
            meaning: root.dataset.meaning, en: scene.en, ja: scene.ja, deckId: payload.deckId });
          sync();
        };
        sync();
      }
      currentLineStart = Number(line.lineStart ?? line.s ?? scene.lineStart);
      currentLineEnd = Number(line.lineEnd ?? line.e ?? scene.lineEnd);
      tokenEls = renderTokenSpans(enEl, line.tokens || [], line.en || "", {
        targetTerm: payload.targetTerm || "",
        en: line.en || "",
        ja: line.ja || "",
        deckId: payload.deckId || "",
        phraseSlug: payload.phraseSlug || "",
        phraseHref: payload.phraseHref || "",
      });
      if (jaEl) jaEl.textContent = line.ja || "";
      const hintEl = root.querySelector(".lexa-sub-hint");
      if (hintEl) hintEl.hidden = !Array.isArray(line.tokens) || line.tokens.length === 0;
      if (sourceEl) {
        const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(scene.videoId)}&t=${Math.floor(currentLineStart)}s`;
        const channel = scene.channel || "YouTube";
        sourceEl.replaceChildren();
        const span = document.createElement("span");
        span.textContent = `${ja ? "出典" : "Source"}: ${channel}`;
        const link = document.createElement("a");
        link.href = watchUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = ja ? "YouTubeで元動画を見る ↗" : "Watch on YouTube ↗";
        sourceEl.append(span, document.createTextNode(" · "), link);
      }
      const linkWrap = root.querySelector(".lexa-full-scene-link");
      if (linkWrap) {
        if (scene.sceneSlug) {
          linkWrap.href = `/scenes/en-ja/${scene.sceneSlug}`;
          linkWrap.hidden = false;
        } else {
          linkWrap.removeAttribute("href");
          linkWrap.hidden = true;
        }
      }
      sceneTabs.forEach((t, i) => {
        const active = i === activeIdx;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      if (stage) {
        stage.dataset.orientation = scene.orientation || "landscape";
      }
      if (facade) {
        const img = facade.querySelector("img");
        if (img) img.src = `https://i.ytimg.com/vi/${encodeURIComponent(scene.videoId)}/hqdefault.jpg`;
      }
      loopCount = 0;
    }

    function stopPoll() {
      if (pollTimer) {
        clearInterval(pollTimer);
        pollTimer = null;
      }
    }

    function startPoll() {
      stopPoll();
      pollTimer = setInterval(() => {
        if (!ytPlayer || typeof ytPlayer.getCurrentTime !== "function") return;
        let t = 0;
        try {
          t = ytPlayer.getCurrentTime();
        } catch {
          return;
        }

        // PLAYING can arrive at source time zero despite a requested start.
        // Only settle once the actual video clock has entered this segment.
        if (!started && !fullSceneMode) {
          if (ytPlayer.getPlayerState?.() !== window.YT.PlayerState.PLAYING) return;
          const actualId = ytPlayer.getVideoData?.()?.video_id;
          if (actualId && actualId !== scenes[activeIdx].videoId) return;
          if (t < currentLineStart - 0.08) {
            if (earlyTime === null || t < earlyTime) earlyTime = t;
            if (!correctedStart && t - earlyTime >= 0.1 && t < currentLineStart - 0.25) {
              correctedStart = true;
              ytPlayer.seekTo(currentLineStart, true);
            }
            return;
          }
          if (t < currentLineEnd) {
            started = true;
            stopWatchingPreview();
          }
        }

        // Word-level active highlight.
        for (const item of tokenEls) {
          const active = t >= item.s - 0.04 && t <= item.e + 0.07;
          item.el.classList.toggle("is-spoken", active);
        }

        // Full scene mode syncs active transcript line.
        if (fullSceneMode && Array.isArray(scenes[activeIdx].lines)) {
          const lines = scenes[activeIdx].lines;
          const curIdx = lines.findIndex((ln) => t >= ln.s - 0.15 && t <= ln.e + 0.2);
          if (curIdx >= 0) {
            const ln = lines[curIdx];
            lineRows.forEach((r, i) => r.classList.toggle("is-playing", i === curIdx));
            if (enEl && enEl.dataset.activeLine !== String(curIdx)) {
              enEl.dataset.activeLine = String(curIdx);
              tokenEls = renderTokenSpans(enEl, ln.tokens || [], ln.en || "", {
                en: ln.en,
                ja: ln.ja,
                deckId: payload.deckId || "",
              });
              if (jaEl) jaEl.textContent = ln.ja || "";
            }
          }
        }

        // Seek 120ms before segment end so YouTube never shows related-video overlays.
        const endBound = fullSceneMode ? Number(scenes[activeIdx].clipEnd) : currentLineEnd;
        const startBound = fullSceneMode ? Number(scenes[activeIdx].clipStart) : currentLineStart;
        if (endBound > startBound && t >= endBound - 0.12) {
          if (loopOn) {
            ytPlayer.seekTo(startBound, true);
            loopCount++;
            if (loopCount >= 2 && !reportedLoop) {
              reportedLoop = true;
              track("clip_looped");
            }
          } else {
            ytPlayer.pauseVideo();
            if (replayBadge) replayBadge.hidden = false;
            stopPoll();
          }
        }
      }, 45);
    }

    function watchPreviewLoad() {
      if (previewTimeout != null || disposed || fullSceneMode) return;
      previewTimeout = setTimeout(() => {
        previewTimeout = null;
        if (disposed) return;
        // A player can return to UNSTARTED after a deep seek without firing onError.
        // Reload this exact segment once. Never retry publisher restrictions.
        if (ready && !retriedSeek && (!started || scenes.length === 1)) {
          retriedSeek = true;
          correctedStart = false;
          earlyTime = null;
          const message = root.querySelector("[data-preview-message]");
          if (message) message.textContent = ja ? "指定位置から再読み込みしています…" : "Retrying this clip…";
          stopPoll();
          watchPreviewLoad();
          ytPlayer.loadVideoById({videoId: scenes[activeIdx].videoId, startSeconds: currentLineStart});
          return;
        }
        previewFailed(ja ? "動画の読み込みに時間がかかっています。" : "Video loading timed out.");
      }, 9000);
    }

    function stopWatchingPreview() {
      clearTimeout(previewTimeout);
      previewTimeout = null;
    }

    function previewFailed(reason) {
      if (disposed || failedScenes.has(activeIdx)) return;
      stopWatchingPreview();
      stopPoll();
      failedScenes.add(activeIdx);
      const next = scenes.findIndex((_, i) => !failedScenes.has(i));
      const message = root.querySelector("[data-preview-message]");
      if (ready && next !== -1 && !fullSceneMode) {
        if (message) message.textContent = reason + (ja ? " 別のシーンを再生します。" : " Trying another scene.");
        activeIdx = next;
        updateSceneUI(scenes[next]);
        bootAndPlay();
        return;
      }
      if (message) message.textContent = reason;
      showFallback(scenes[activeIdx]);
    }

    function showFallback(scene) {
      if (disposed) return;
      stopWatchingPreview();
      stopPoll();
      if (fallbackEl) {
        fallbackEl.hidden = false;
        const watch = fallbackEl.querySelector("[data-fallback-watch]");
        if (watch) watch.href = `https://www.youtube.com/watch?v=${encodeURIComponent(scene.videoId)}&t=${Math.floor(currentLineStart)}s`;
        const tts = fallbackEl.querySelector("[data-fallback-tts]");
        if (tts) tts.onclick = () => speak(enEl?.textContent || scene.en, payload.learning || "en-US", slowOn ? 0.72 : 0.92);
      }
      if (facade) facade.hidden = true;
    }

    async function bootAndPlay(seekToStart = true) {
      const scene = scenes[activeIdx];
      if (!scene || disposed) return;
      const requestId = ++loadRequest;
      started = false;
      retriedSeek = false;
      correctedStart = false;
      earlyTime = null;
      stopPoll();
      if (replayBadge) replayBadge.hidden = true;
      if (fallbackEl && !fallbackEl.hidden) failedScenes.clear();
      if (fallbackEl) fallbackEl.hidden = true;
      if (facade) facade.hidden = true;
      stopWatchingPreview();
      watchPreviewLoad();
      track("scene_requested");
      trackArticle("article_video_played", { phrase_id: payload.phraseSlug || "" });

      if (activePlayerPauseFn && activePlayerRoot && activePlayerRoot !== root) {
        activePlayerPauseFn();
      }
      activePlayerRoot = root;
      activePlayerPauseFn = () => {
        stopWatchingPreview();
        stopPoll();
        try {
          ytPlayer?.pauseVideo?.();
        } catch {}
      };

      const startSec = fullSceneMode ? Number(scene.clipStart) : currentLineStart;
      if (ytPlayer && !ready) return; // onReady will use the latest selected scene.
      if (ytPlayer && typeof ytPlayer.loadVideoById === "function") {
        if (ytPlayer.getVideoData?.()?.video_id === scene.videoId) {
          if (seekToStart) ytPlayer.seekTo(startSec, true);
          ytPlayer.playVideo();
          // A buffered replay can stay PLAYING without a new state event.
          if (fullSceneMode) stopWatchingPreview();
        } else {
          ytPlayer.loadVideoById({ videoId: scene.videoId, startSeconds: startSec });
          // The old video's clock may still be ahead of the new segment.
          // Wait for PLAYING before applying loop bounds to a different video.
          return;
        }
        try {
          ytPlayer.setPlaybackRate(slowOn ? 0.75 : 1);
        } catch {}
        startPoll();
        return;
      }

      try {
        const YT = await loadYouTubeApi();
        if (disposed || requestId !== loadRequest) return;
        ytPlayer = new YT.Player(mount, {
          host: "https://www.youtube-nocookie.com",
          videoId: scene.videoId,
          playerVars: {
            autoplay: 1,
            controls: 1,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            iv_load_policy: 3,
            start: Math.floor(startSec),
          },
          events: {
            onReady(ev) {
              if (disposed) return;
              ready = true;
              if (requestId !== loadRequest) {
                bootAndPlay();
                return;
              }
              try {
                ev.target.setPlaybackRate(slowOn ? 0.75 : 1);
                ev.target.seekTo(startSec, true);
                ev.target.playVideo();
              } catch {}
              startPoll();
            },
            onStateChange(ev) {
              if (disposed) return;
              if (ev.data === YT.PlayerState.PLAYING) {
                if (started || fullSceneMode) stopWatchingPreview();
                else watchPreviewLoad();
                if (fallbackEl) fallbackEl.hidden = true;
                const notice = root.querySelector("[data-preview-message]");
                if (notice) notice.textContent = "";
                if (slowOn && ev.target?.getPlaybackRate?.() !== 0.75) {
                  try { ev.target?.setPlaybackRate?.(0.75); } catch {}
                }
                if (replayBadge) replayBadge.hidden = true;
                startPoll();
              } else if (ev.data === YT.PlayerState.BUFFERING) {
                // A seek (including a loop) can stall after the first PLAYING event.
                stopPoll();
                watchPreviewLoad();
              } else if (ev.data === YT.PlayerState.PAUSED) {
                stopWatchingPreview();
                stopPoll();
              } else if (ev.data === YT.PlayerState.ENDED) {
                stopWatchingPreview();
                if (loopOn) {
                  ev.target.seekTo(fullSceneMode ? scenes[activeIdx].clipStart : currentLineStart, true);
                  ev.target.playVideo();
                } else {
                  stopPoll();
                  if (replayBadge) replayBadge.hidden = false;
                }
              } else {
                stopPoll();
              }
            },
            onAutoplayBlocked() {
              stopWatchingPreview();
              if (replayBadge) replayBadge.hidden = false;
            },
            onError(event) {
              if (disposed) return;

              if (event.data === 153) return showFallback(scenes[activeIdx]);
              previewFailed(!ja ? "Embedded playback is unavailable." : [101, 150].includes(event.data)
                ? "この動画は埋め込み再生が許可されていません。"
                : "この動画を読み込めませんでした。");
            },
          },
        });
      } catch {
        showFallback(scene);
      }
    }

    // Bind controls
    facade?.addEventListener("click", () => bootAndPlay(true));
    replayBadge?.addEventListener("click", () => bootAndPlay(true));
    replayBtn?.addEventListener("click", () => bootAndPlay(true));

    loopBtn?.addEventListener("click", () => {
      loopOn = !loopOn;
      loopBtn.setAttribute("aria-pressed", String(loopOn));
      loopBtn.classList.toggle("is-active", loopOn);
      loopBtn.textContent = loopOn
        ? ja
          ? "🔁 ループ ON"
          : "🔁 Loop ON"
        : ja
          ? "🔁 ループ OFF"
          : "🔁 Loop OFF";
    });

    speedBtn?.addEventListener("click", () => {
      slowOn = !slowOn;
      speedBtn.setAttribute("aria-pressed", String(slowOn));
      speedBtn.classList.toggle("is-active", slowOn);
      speedBtn.textContent = slowOn ? "🐢 0.75x" : "1.0x";
      try {
        ytPlayer?.setPlaybackRate?.(slowOn ? 0.75 : 1);
      } catch {}
      track("speed_toggled");
    });

    subBtn?.addEventListener("click", () => {
      subMode = subMode === "both" ? "en" : subMode === "en" ? "off" : "both";
      try {
        localStorage.setItem(STORAGE_SUB_MODE, subMode);
      } catch {}
      applySubMode();
    });

    fullBtn?.addEventListener("click", () => {
      fullSceneMode = !fullSceneMode;
      fullBtn.setAttribute("aria-pressed", String(fullSceneMode));
      fullBtn.classList.toggle("is-active", fullSceneMode);
      if (enEl) delete enEl.dataset.activeLine;
      bootAndPlay(true);
    });

    sceneTabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => {
        failedScenes.clear();
        const message = root.querySelector("[data-preview-message]");
        if (message) message.textContent = "";
        activeIdx = idx;
        fullSceneMode = false;
        updateSceneUI(scenes[idx]);
        if (ytPlayer || preview) bootAndPlay(true);
      });
    });

    lineRows.forEach((row) => {
      row.addEventListener("click", (e) => {
        if (e.target.closest?.("a, .lexa-tok")) return;
        const idx = Number(row.dataset.lineIdx);
        const lines = scenes[activeIdx].lines || [];
        const line = lines[idx];
        if (!line) return;
        fullSceneMode = false;
        if (fullBtn) {
          fullBtn.setAttribute("aria-pressed", "false");
          fullBtn.classList.remove("is-active");
        }
        lineRows.forEach((r, i) => r.classList.toggle("is-playing", i === idx));
        updateSceneUI(scenes[activeIdx], {
          lineStart: Math.max(scenes[activeIdx].clipStart, line.s - 0.12),
          lineEnd: Math.min(scenes[activeIdx].clipEnd, line.e + 0.22),
          en: line.en,
          ja: line.ja,
          tokens: line.tokens,
        });
        bootAndPlay(true);
      });
    });

    updateSceneUI(scenes[activeIdx]);
    applySubMode();
    return () => {
      disposed = true;
      stopWatchingPreview();
      stopPoll();
      ytPlayer?.destroy?.();
      if (activePlayerRoot === root) {
        activePlayerRoot = null;
        activePlayerPauseFn = null;
      }
    };
  }

  // ── Inline 1-Question Practice Check ───────────────────────────────────
  function initPractice() {
    const panel = document.getElementById("check");
    const dataEl = document.getElementById("practice-data");
    if (!panel || !dataEl) return;
    const optsWrap = document.getElementById("options");
    const feedback = document.getElementById("feedback");
    if (!optsWrap || !feedback) return;

    const { answer, wrong, note, saveItem } = JSON.parse(dataEl.textContent || "{}");
    const all = [answer, ...(Array.isArray(wrong) ? wrong : [])].filter(Boolean);
    // Fisher-Yates shuffle
    for (let i = all.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [all[i], all[j]] = [all[j], all[i]];
    }
    optsWrap.replaceChildren();
    all.forEach((val) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lexa-choice";
      btn.textContent = val;
      btn.addEventListener("click", () => {
        optsWrap.querySelectorAll("button").forEach((b) => {
          b.disabled = true;
          if (b.textContent === answer) b.classList.add("is-correct");
        });
        const ok = val === answer;
        btn.classList.toggle("is-wrong", !ok);
        feedback.textContent = (ok ? (ja ? "正解！ " : "Correct! ") : ja ? `正解は「${answer}」。 ` : `Answer: ${answer}. `) + (note || "");
        if (saveItem && !ok) {
          addSavedItem(saveItem);
        }
        track("practice_answered");
      });
      optsWrap.append(btn);
    });
    panel.hidden = false;
  }

  // ── 15-Question Phrase Diagnostic Quiz ─────────────────────────────────
  function initDiagnosticQuiz() {
    const startBtn = document.getElementById("start-quiz");
    const dataEl = document.getElementById("quiz-cards-data");
    const box = document.getElementById("quiz-stage");
    if (!startBtn || !dataEl || !box) return;

    const cards = JSON.parse(dataEl.textContent || "[]");
    function shuffle(arr) {
      const copy = arr.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    function runQuiz() {
      track("quiz_started");
      const groups = [0, 1, 2, 3, 4];
      const byGroup = groups.flatMap((g) => shuffle(cards.filter((c) => c.group === g)).slice(0, 3));
      const questions = byGroup.length >= 10 ? shuffle(byGroup) : shuffle(cards).slice(0, 15);
      const missed = [];
      let index = 0;

      function next() {
        box.replaceChildren();
        if (index === questions.length) {
          track("quiz_completed");
          const score = index - missed.length;
          const pct = Math.round((score / index) * 100);
          const h2 = document.createElement("h2");
          h2.textContent = ja ? `正答率 ${pct}%（${score} / ${index}）` : `Score: ${pct}% (${score} / ${index})`;
          const p = document.createElement("p");
          p.textContent = missed.length
            ? ja
              ? "間違えた表現を動画でもう一度聞き直しましょう。"
              : "Review the expressions you missed with video loops."
            : ja
              ? "全問正解です！別の組み合わせにも挑戦できます。"
              : "Perfect score! Try another round.";
          box.append(h2, p);

          if (missed.length) {
            const list = document.createElement("div");
            list.className = "lexa-quiz-missed";
            for (const item of missed) {
              const a = document.createElement("a");
              a.href = `/phrases/en-ja/${item.slug}`;
              a.innerHTML = "";
              const strong = document.createElement("strong");
              strong.textContent = item.term;
              const span = document.createElement("span");
              span.textContent = item.meaning;
              a.append(strong, span);
              list.append(a);
            }
            box.append(list);

            const saveAll = document.createElement("button");
            saveAll.type = "button";
            saveAll.className = "btn btn-secondary";
            saveAll.textContent = ja ? "間違えた表現をすべて復習トレイへ保存" : "Save missed phrases to tray";
            saveAll.onclick = () => {
              missed.forEach((m) =>
                addSavedItem({
                  slug: m.slug,
                  term: m.term,
                  meaning: m.meaning,
                  en: m.en,
                  ja: m.ja,
                  deckId: m.deckId,
                }),
              );
              saveAll.textContent = ja ? "✓ 保存しました" : "✓ Saved";
              saveAll.disabled = true;
            };
            box.append(saveAll);
          }

          const retry = document.createElement("button");
          retry.type = "button";
          retry.className = "btn btn-primary";
          retry.textContent = ja ? "もう一度挑戦する" : "Try again";
          retry.onclick = runQuiz;
          box.append(retry);
          return;
        }

        const card = questions[index++];
        const meta = document.createElement("div");
        meta.className = "lexa-quiz-meta";
        meta.textContent = `QUESTION ${index} / ${questions.length}`;
        const prog = document.createElement("progress");
        prog.max = questions.length;
        prog.value = index;
        const term = document.createElement("h2");
        term.lang = "en";
        term.textContent = card.term;
        const ex = document.createElement("p");
        ex.lang = "en";
        ex.className = "lexa-quiz-example";
        ex.textContent = card.en;
        const opts = document.createElement("div");
        opts.className = "lexa-quiz-options";
        box.append(meta, prog, term, ex, opts);

        const choices = shuffle([card.meaning, ...(card.wrong || [])]);
        const buttons = choices.map((ans) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "lexa-choice";
          b.textContent = ans;
          b.onclick = () => {
            buttons.forEach((other) => {
              other.disabled = true;
              if (other.textContent === card.meaning) other.classList.add("is-correct");
            });
            const ok = ans === card.meaning;
            if (!ok) missed.push(card);
            b.classList.toggle("is-wrong", !ok);
            const res = document.createElement("strong");
            res.className = "lexa-quiz-result";
            res.textContent = (ok ? (ja ? "正解！ " : "Correct! ") : ja ? "正解は: " : "Answer: ") + card.meaning;
            const note = document.createElement("p");
            note.textContent = card.note || "";
            const nextBtn = document.createElement("button");
            nextBtn.type = "button";
            nextBtn.className = "btn btn-primary";
            nextBtn.textContent = index === questions.length ? (ja ? "結果を見る" : "See results") : ja ? "次の問題 →" : "Next →";
            nextBtn.onclick = next;
            box.append(res, note, nextBtn);
          };
          opts.append(b);
          return b;
        });
      }
      next();
    }

    startBtn.addEventListener("click", runQuiz);
  }

  // ── Hub Search / Filter / Recent History ───────────────────────────────
  function initHubFinder() {
    const search = document.getElementById("phrase-search");
    if (!search) return;
    const genreSel = document.getElementById("phrase-genre");
    const levelSel = document.getElementById("phrase-level");
    const multiOnly = document.getElementById("phrase-multi");
    const resetBtn = document.getElementById("phrase-reset");
    const matchOut = document.getElementById("phrase-matches");
    const cards = Array.from(document.querySelectorAll("[data-phrase-card]"));
    const norm = s => String(s || "").normalize("NFKC").toLowerCase()
      .replace(/[’‘]/g, "'").replace(/[“”「」"!?.,。、…]+/g, " ").trim().replace(/\s+/g, " ");
    const grid = document.querySelector(".video-grid");
    const more = document.getElementById("phrase-more");
    const genres = Array.from(document.querySelectorAll("[data-genre]"));
    const options = document.querySelector(".library-options");
    const all = document.getElementById("phrase-all");
    const saved = document.getElementById("phrase-saved");
    if (!saved) return;
    const help = document.getElementById("finder-help");
    const articles = document.getElementById("finder-articles");
    const params = new URLSearchParams(location.hash.slice(1));
    let savedOnly = params.has("saved");
    search.value = params.get("q") || "";
    genreSel.value = params.get("genre") || "";
    levelSel.value = params.get("level") || "";
    multiOnly.checked = params.has("multi");
    const index = cards.map(card => ({
      card, term: norm(card.querySelector("strong").textContent),
      meaning: norm(card.querySelector(".tile-meaning").textContent),
      aliases: card.dataset.aliases.split("|").map(norm),
      lines: JSON.parse(card.dataset.lines),
      hay: norm(card.dataset.search), genres: card.dataset.genres.split(","),
    }));
    function match(item, q) {
      const {term, meaning, aliases, lines, hay} = item;
      if (!q || term === q || meaning === q) return [0];
      if (aliases.includes(q)) return [1];
      if (term.startsWith(q)) return [2];
      if (term.includes(q) || meaning.includes(q)) return [3];
      const alias = aliases.find(a => a.includes(q));
      if (alias) return [4, "関連語　" + alias];
      const words = q.split(" ");
      for (const [i, [en, ja]] of lines.entries()) {
        for (const line of [en, ja]) {
          const text = norm(line);
          if (text.includes(q)) return [5, "字幕　" + line, i];
        }
      }
      if (words.every(t => hay.includes(t))) return [6, "英語の定義・ジャンル"];
      if (words.length > 1) {
        const i = lines.findIndex(([en, ja]) => words.every(t => norm(en + " " + ja).includes(t)));
        if (i >= 0) return [7, "字幕に各語を含む　" + lines[i][0], i];
      }
      return null;
    }
    let limit = 24;
    function applyFilter(append = false) {
      if (append !== true) limit = 24;
      const q = norm(search.value);
      const genre = genreSel.value;
      const level = levelSel.value;
      const state = new URLSearchParams();
      if (q) state.set("q", search.value);
      if (genre) state.set("genre", genre);
      if (level) state.set("level", level);
      if (multiOnly.checked) state.set("multi", "1");
      if (savedOnly) state.set("saved", "1");
      if (location.hash.slice(1) !== state.toString()) history.replaceState(history.state, "", location.pathname + location.search + (state.size ? "#" + state : ""));
      const bookmarks = getSaved();
      const savedOrder = new Map(bookmarks.map((entry, i) => [norm(entry.term), i]));
      const results = [];
      let count = 0;
      let unfiltered = 0;
      for (const item of index) {
        const {card, term, lines} = item;
        card.hidden = true;
        const order = savedOrder.get(term) ?? -1;
        if (order >= 0) count++;
        if (savedOnly && order < 0) continue;
        const hit = match(item, q);
        if (!hit) continue;
        unfiltered++;
        if ((genre && !item.genres.includes(genre)) ||
            (level && card.dataset.level !== level) ||
            (multiOnly.checked && Number(card.dataset.clips) < 2)) continue;
        const [rank, reason, scene] = hit;
        const bookmark = bookmarks[order];
        const i = scene ?? (savedOnly ? Math.max(0, lines.findIndex(l => l[2] === bookmark?.clipId)) : 0);
        results.push({card, rank, reason, i, order, clip: lines[i]});
      }
      saved.querySelector("span").textContent = count;
      saved.setAttribute("aria-pressed", String(savedOnly));
      all.setAttribute("aria-pressed", String(!savedOnly));
      grid.classList.toggle("searching", !!q);
      for (const {card, reason, i, clip} of results.sort((a,b) => a.rank - b.rank || (savedOnly ? a.order - b.order : 0)).slice(0,limit)) {
        const line = card.querySelector(".match-line");
        line.hidden = !reason;
        line.textContent = reason || "";
        if (clip && Number(card.dataset.startScene || 0) !== i) {
          const img = card.querySelector("img");
          img.hidden = false;
          img.src = "https://i.ytimg.com/vi/" + clip[3] + "/mqdefault.jpg";
          card.querySelector(".video-time").textContent = clip[4] + "秒";
          card.querySelector("small").firstChild.textContent = "Lv." + card.dataset.level + " ・ " + clip[5];
        }
        card.dataset.startScene = i;
        grid.append(card);
        card.hidden = false;
      }
      let found = 0;
      for (const link of articles.querySelectorAll("a")) {
        link.hidden = !q || savedOnly || !q.split(" ").every(t => norm(link.textContent).includes(t));
        if (!link.hidden) found++;
      }
      articles.hidden = !found;
      document.getElementById("library-discovery").hidden = !!q || savedOnly || !results.length;
      help.hidden = !!results.length || (!!found && !unfiltered);
      help.replaceChildren();
      if (!results.length) {
        help.textContent = unfiltered ? "絞り込みを外すと " + unfiltered + " 件あります。" :
          savedOnly ? (count ? "保存済みの中にはありません。" : "動画を開き「保存」を押すと、このブラウザで見返せます。") :
          found ? "関連記事から探せます。" : "短い言葉や、別の言い方でも試してみてください。";
        for (const label of unfiltered ? ["絞り込みを外す"] : savedOnly ? ["動画を探す"] : found ? [] : ["割り勘", "要するに", "ぶっちゃけ"]) {
          const btn = document.createElement("button");
          btn.textContent = label;
          btn.onclick = () => {
            genreSel.value = levelSel.value = "";
            multiOnly.checked = false;
            if (!unfiltered) search.value = savedOnly ? "" : label;
            if (!unfiltered) savedOnly = false;
            applyFilter();
          };
          help.append(btn);
        }
      }
      more.hidden = results.length <= limit;
      resetBtn.hidden = !(q || genre || level || multiOnly.checked);
      genres.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.genre === genre)));
      matchOut.textContent = results.length
        ? results.length + "件" + (genre ? " ・ " + genreSel.selectedOptions[0].text : "") + (level ? " ・ Lv." + level : "") + (multiOnly.checked ? " ・ 2シーン以上" : "")
        : found ? "動画 0件 ・ 記事 " + found + "件" : "該当する表現が見つかりません。";
    }
    all.onclick = () => { savedOnly = false; applyFilter(); };
    saved.onclick = () => { savedOnly = true; applyFilter(); };
    document.addEventListener("lexa-saved", () => applyFilter(true));
    more.addEventListener("click", () => { limit += 24; applyFilter(true); });
    genres.forEach(button => button.addEventListener("click", () => {
      genreSel.value = button.dataset.genre;
      applyFilter();
    }));
    document.addEventListener("click", e => {
      if (!options.contains(e.target)) options.open = false;
    });
    grid.addEventListener("error", e => {
      const img = e.target;
      if (img.tagName !== "IMG") return;
      if (img.src.endsWith("/mqdefault.jpg")) img.src = img.src.replace("mqdefault", "hqdefault");
      else img.hidden = true;
    }, true);

    bindVideoPreview(grid);
    search.addEventListener("input", applyFilter);
    genreSel?.addEventListener("change", applyFilter);
    levelSel?.addEventListener("change", applyFilter);
    multiOnly?.addEventListener("change", applyFilter);
    resetBtn?.addEventListener("click", () => {
      search.value = "";
      if (genreSel) genreSel.value = "";
      if (levelSel) levelSel.value = "";
      if (multiOnly) multiOnly.checked = false;
      applyFilter();
      search.focus();
    });
    applyFilter();
  }

  function initLanguageLibrary() {
    const library = document.querySelector("[data-language-library]");
    if (!library) return;
    const input = library.querySelector("input");
    const grid = library.querySelector(".video-grid");
    const normalize = text => text.normalize("NFKC").toLowerCase().replace(/\s/g, "");
    const extras = library.querySelector("[data-audio-list]");
    const index = Array.from(library.querySelectorAll("[data-line]"), card => [card, normalize(card.textContent + card.dataset.line)]);
    function filter() {
      const query = normalize(input.value);
      let count = 0;
      for (const [card, text] of index) {
        card.hidden = !text.includes(query);
        if (!card.hidden) count++;
      }
      if (extras) extras.hidden = !extras.querySelector("a:not([hidden])");
      library.querySelector('[role="status"]').textContent = count
        ? count + (ja ? "表現" : count === 1 ? " phrase" : " phrases")
        : ja ? "見つかりませんでした。別の言葉で検索してください。" : "No matches. Try another word.";
    }
    input.addEventListener("input", filter);
    window.addEventListener("pageshow", filter);
    filter();
    bindVideoPreview(grid);
  }

  function bindVideoPreview(grid) {
    const dialog = document.getElementById("phrase-preview");
    const content = document.getElementById("preview-content");
    let request;
    let dispose;
    dialog.querySelector("button").onclick = () => dialog.close();
    dialog.addEventListener("click", e => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      request?.abort();
      dispose?.();
      dispose = null;
      content.replaceChildren();
    });
    grid.addEventListener("click", async e => {
      const card = e.target.closest("[data-play-phrase]");
      if (!card || !dialog.showModal || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
      e.preventDefault();
      const controller = new AbortController();
      request = controller;
      document.getElementById("preview-title").textContent = card.querySelector("strong").textContent;
      document.getElementById("preview-link").href = card.href;
      const status = document.createElement("p");
      status.textContent = ja ? "動画を読み込んでいます…" : "Loading video…";
      content.replaceChildren(status);
      const saveButton = document.getElementById("preview-save");
      if (saveButton) saveButton.hidden = true;
      dialog.showModal();
      dialog.scrollTop = 0;
      try {
        const response = await fetch(card.href, {signal: controller.signal});
        if (!response.ok) throw new Error("Phrase unavailable");
        const template = document.createElement("template");
        template.innerHTML = await response.text();
        if (!dialog.open || controller.signal.aborted) return;
        const player = template.content.querySelector(".lexa-player");
        if (!player) throw new Error("No video");
        const message = document.createElement("small");
        message.dataset.previewMessage = "";
        message.setAttribute("role", "status");
        player.prepend(message);
        content.replaceChildren(player);
        player.dataset.startScene = card.dataset.startScene;
        player.dataset.meaning = card.querySelector(".tile-meaning").textContent;
        dispose = initPlayerRoot(player);
        player.querySelector(".lexa-facade").click();
      } catch {
        if (!controller.signal.aborted) status.textContent = !ja ? "Could not load video. Open Usage to try again." : "読み込めませんでした。「解説を見る」からもう一度お試しください。";
      }
    });
  }

  function recordRecent() {
    if (!pageSlug || pageSlug === "hub" || pageSlug === "quiz" || pageSlug === "try") return;
    const h1 = document.querySelector("h1")?.textContent?.trim() || pageSlug;
    const recent = readList(STORAGE_RECENT).filter((x) => x && x.href !== location.pathname);
    recent.unshift({ href: location.pathname, title: h1.slice(0, 60) });
    writeList(STORAGE_RECENT, recent.slice(0, 6));
  }

  function renderRecentHub() {
    const wrap = document.getElementById("lexa-recent-wrap");
    const box = document.getElementById("lexa-recent-links");
    if (!wrap || !box) return;
    const recent = readList(STORAGE_RECENT);
    if (!recent.length) {
      wrap.hidden = true;
      return;
    }
    box.replaceChildren();
    for (const r of recent) {
      const a = document.createElement("a");
      a.href = r.href;
      a.className = "lexa-chip-link";
      a.textContent = r.title;
      box.append(a);
    }
    wrap.hidden = false;
  }

  // ── Multi-Question Article / Interactive Diagnosis Quiz ────────────────
  function initArticleQuizzes() {
    document.querySelectorAll("[data-lexa-quiz]").forEach((panel) => {
      if (panel.dataset.lexaQuizInit === "1") return;
      panel.dataset.lexaQuizInit = "1";
      const dataEl = panel.querySelector("script.lexa-quiz-json");
      const stage = panel.querySelector(".lab-quiz-stage");
      if (!dataEl || !stage) return;
      let payload;
      try {
        payload = JSON.parse(dataEl.textContent || "{}");
      } catch {
        return;
      }
      const questions = Array.isArray(payload.questions) ? payload.questions : [];
      if (!questions.length) return;
      const deckId = payload.deckId || "";

      let index = 0;
      const missed = [];

      function renderStart() {
        stage.replaceChildren();
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-primary";
        btn.textContent = ja ? `クイズを始める（全${questions.length}問） →` : `Start quiz (${questions.length} questions) →`;
        btn.addEventListener("click", () => {
          index = 0;
          missed.length = 0;
          track("quiz_started");
          trackArticle("article_quiz_started");
          renderQuestion();
        });
        stage.append(btn);
      }

      function renderQuestion() {
        stage.replaceChildren();
        if (index >= questions.length) {
          track("quiz_completed");
          trackArticle("article_quiz_completed");
          const score = questions.length - missed.length;
          const pct = Math.round((score / questions.length) * 100);
          const h3 = document.createElement("h3");
          h3.style.margin = "0 0 8px";
          h3.textContent = ja ? `結果: ${score} / ${questions.length}（${pct}%）` : `Score: ${score} / ${questions.length} (${pct}%)`;
          const msg = document.createElement("p");
          msg.style.margin = "0 0 14px";
          msg.textContent = missed.length
            ? ja
              ? "迷った・間違えた表現を復習トレイに保存して、iPhoneで定着させましょう。"
              : "Save missed expressions to your tray to review on iPhone."
            : ja
              ? "全問正解！文脈とトーンの距離感をつかめています。"
              : "Perfect score! You read the tone and context accurately.";
          stage.append(h3, msg);
          if (missed.length) {
            const saveMissed = missed.filter((q) => q.saveTerm);
            if (saveMissed.length) {
              const saveBtn = document.createElement("button");
              saveBtn.type = "button";
              saveBtn.className = "btn btn-secondary";
              saveBtn.style.marginRight = "8px";
              saveBtn.textContent = ja ? "間違えた表現を復習トレイへ保存" : "Save missed phrases";
              saveBtn.addEventListener("click", () => {
                saveMissed.forEach((q) => addSavedItem({ ...q.saveTerm, deckId }));
                saveBtn.textContent = ja ? "✓ 保存しました" : "✓ Saved";
                saveBtn.disabled = true;
              });
              stage.append(saveBtn);
            }
          }
          const retry = document.createElement("button");
          retry.type = "button";
          retry.className = "btn btn-primary";
          retry.textContent = ja ? "もう一度挑戦" : "Try again";
          retry.addEventListener("click", () => {
            index = 0;
            missed.length = 0;
            track("quiz_started");
            renderQuestion();
          });
          stage.append(retry);
          return;
        }

        const q = questions[index];
        const card = document.createElement("div");
        card.className = "lab-quiz-qcard";
        const meta = document.createElement("small");
        meta.style.fontWeight = "800";
        meta.style.color = "var(--accent)";
        meta.textContent = `Q ${index + 1} / ${questions.length}`;
        const ctx = document.createElement("p");
        ctx.style.margin = "8px 0 4px";
        ctx.style.fontSize = "13.5px";
        ctx.style.color = "var(--text-muted)";
        ctx.textContent = q.contextJa || "";
        const prompt = document.createElement("p");
        prompt.lang = "en";
        prompt.style.margin = "6px 0";
        prompt.style.fontSize = "17px";
        prompt.style.fontWeight = "800";
        prompt.textContent = q.promptEn || "";
        const ask = document.createElement("p");
        ask.style.margin = "8px 0 0";
        ask.style.fontWeight = "700";
        ask.textContent = q.question || "";
        const optsWrap = document.createElement("div");
        optsWrap.className = "lab-quiz-options";
        const feedback = document.createElement("p");
        feedback.style.margin = "12px 0 0";
        feedback.style.fontSize = "14px";
        feedback.style.fontWeight = "600";
        feedback.hidden = true;
        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "btn btn-primary";
        nextBtn.style.marginTop = "12px";
        nextBtn.hidden = true;
        nextBtn.textContent = index + 1 < questions.length ? (ja ? "次の問題へ →" : "Next →") : ja ? "結果を見る →" : "See score →";
        nextBtn.addEventListener("click", () => {
          index++;
          renderQuestion();
        });

        (q.options || []).forEach((label, optIdx) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "lexa-choice";
          b.textContent = label;
          b.addEventListener("click", () => {
            optsWrap.querySelectorAll("button").forEach((el, i) => {
              el.disabled = true;
              if (i === q.answerIndex) el.classList.add("is-correct");
            });
            const ok = optIdx === q.answerIndex;
            b.classList.toggle("is-wrong", !ok);
            if (!ok) missed.push(q);
            feedback.textContent = (ok ? (ja ? "正解！ " : "Correct! ") : ja ? `正解は「${q.options[q.answerIndex]}」。 ` : `Answer: ${q.options[q.answerIndex]}. `) + (q.explanation || "");
            feedback.hidden = false;
            nextBtn.hidden = false;
            track("practice_answered");
          });
          optsWrap.append(b);
        });

        card.append(meta, ctx, prompt, ask, optsWrap, feedback, nextBtn);
        stage.append(card);
      }

      renderStart();
    });
  }

  // ── Global Bindings & Boot ─────────────────────────────────────────────
  function boot() {
    document.querySelectorAll(".lexa-player").forEach(initPlayerRoot);
    document.querySelectorAll("[data-say-text]").forEach((btn) => {
      if (!("speechSynthesis" in window)) return;
      btn.hidden = false;
      btn.addEventListener("click", () => {
        speak(btn.dataset.sayText || "", btn.dataset.sayLang || "en-US", 0.9);
        track("audio_requested");
      });
    });
    document.querySelectorAll("[data-save-term]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleSavedItem({
          slug: btn.dataset.saveSlug || "",
          term: btn.dataset.saveTerm || "",
          meaning: btn.dataset.saveMeaning || "",
          en: btn.dataset.saveEn || "",
          ja: btn.dataset.saveJa || "",
          deckId: btn.dataset.saveDeck || "",
        });
      });
    });
    document.querySelectorAll("[data-export-single]").forEach((btn) => {
      btn.addEventListener("click", () => {
        try {
          const row = JSON.parse(btn.dataset.exportSingle || "[]");
          exportCsv([row], `LEXA-${pageSlug || "phrase"}.csv`);
        } catch {}
      });
    });
    document.querySelectorAll("[data-deck-link]").forEach((a) => {
      a.addEventListener("click", () => {
        track("deck_clicked");
        trackArticle("article_deck_opened");
      });
    });
    document.querySelectorAll("details[data-track-translation]").forEach((d) => {
      d.addEventListener("toggle", () => {
        if (d.open) track("translation_revealed");
      });
    });

    initPractice();
    initDiagnosticQuiz();
    initArticleQuizzes();
    initHubFinder();
    initLanguageLibrary();
    recordRecent();
    renderRecentHub();
    syncSaveButtons();
    renderReviewTray();

    if (pageSlug && pageSlug !== "hub" && pageSlug !== "quiz") {
      if (articleSlug) {
        trackArticle("article_viewed");
      } else {
        track("lesson_viewed");
      }
    }
  }

  window.LEXAPlayer = {
    boot,
    initPlayerRoot,
    loadYouTubeApi,
    speak,
    addSavedItem,
    toggleSavedItem,
    getSaved,
    syncSaveButtons,
    renderReviewTray,
    openWordSheet,
    track,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
