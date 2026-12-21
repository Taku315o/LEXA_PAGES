// Keep direct App Store links intact, including when analytics is blocked.
document.addEventListener("click", (event) => {
  if (globalThis.navigator?.globalPrivacyControl || globalThis.navigator?.doNotTrack === "1") return;
  const link = event.target.closest("a[href]");
  if (link?.hostname !== "apps.apple.com") return;
  const path = location.pathname;
  const source = /^\/d\/|^\/decks\/[^/]+\/[^/]+/.test(path) ? "deck"
    : path.startsWith("/decks") ? "catalog"
    : path === "/learn" || path.startsWith("/learn/") ? "learn"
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
