// Keep direct App Store links intact, including when analytics is blocked.
document.addEventListener("click", (event) => {
  if (globalThis.navigator?.globalPrivacyControl || globalThis.navigator?.doNotTrack === "1") return;
  const link = event.target.closest("a[href]");
  if (link?.hostname !== "apps.apple.com") return;
  const path = location.pathname;

  // On article detail pages, emit only the enriched article event so
  // web_store_clicked is never counted twice with two distinct anonymous IDs.
  const articleEl = typeof document.querySelector === "function"
    ? document.querySelector("[data-lexa-article]")
    : null;
  const articleSlug = articleEl?.dataset?.lexaArticle;
  if (articleSlug && typeof globalThis.URL === "function") {
    try {
      const targetUrl = link.href ? new globalThis.URL(link.href) : null;
      const pageParams = location.search ? new globalThis.URLSearchParams(location.search) : null;
      const body = {
        article_category: articleEl.dataset.lexaArticleCategory || "",
        article_type: articleEl.dataset.lexaArticleType || "",
        language_pair: "en-ja",
        source: "articles",
        ct: targetUrl?.searchParams?.get("ct") || "",
        utm_source: pageParams?.get("utm_source") || "",
        utm_campaign: pageParams?.get("utm_campaign") || "",
      };
      fetch("/events/article/article_store_clicked/" + encodeURIComponent(articleSlug), {
        method: "POST",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }).catch(() => {});
      return;
    } catch {
      // Fall through to coarse store beacon if URL parsing fails.
    }
  }

  const source = /^\/d\/|^\/decks\/[^/]+\/[^/]+/.test(path) ? "deck"
    : path.startsWith("/decks") ? "catalog"
    : path === "/learn" || path.startsWith("/learn/") ? "learn"
    : /^\/phrases\/[^/]+\/articles(\/|$)/.test(path) ? "articles"
    : path === "/phrases" || path.startsWith("/phrases/") ? "phrases"
    : path === "/scenes" || path.startsWith("/scenes/") ? "scenes"
    : /^\/(ja|en)\/try(\/|$)/.test(path) ? "try"
    : /^\/(ja|en)\/guides(\/|$)/.test(path) ? "guides"
    : path.startsWith("/ja/") ? "ja"
    : path.startsWith("/en/") ? "en"
    : "root";
  fetch("/events/store/" + source, {
    method: "POST",
    credentials: "omit",
    referrerPolicy: "no-referrer",
    keepalive: true,
  }).catch(() => {});
}, true);
