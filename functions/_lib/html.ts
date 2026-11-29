import { APP_STORE_URL, SITE_URL } from "./shared-decks.ts";

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function safeJsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replaceAll("<", "\\u003c")
    .replaceAll(">", "\\u003e")
    .replaceAll("&", "\\u0026")
    .replaceAll("\u2028", "\\u2028")
    .replaceAll("\u2029", "\\u2029");
}

export interface PageShellOptions {
  uiLocale: "ja" | "en";
  title: string;
  description: string;
  canonicalUrl: string;
  robots: string;
  ogType?: "website" | "article";
  ogImage?: string;
  prevUrl?: string | null;
  nextUrl?: string | null;
  referrer?: string;
  jsonLd?: unknown[];
  bodyHtml: string;
  bodyClass?: string;
  scriptsHtml?: string;
}

const SHARED_CSS = `
  :root {
    --bg: #F5F5F7;
    --surface: #FFFFFF;
    --surface-soft: #F9F9FB;
    --surface-elevated: rgba(255, 255, 255, 0.92);
    --border: rgba(17, 17, 19, 0.09);
    --border-strong: rgba(17, 17, 19, 0.16);
    --text: #111113;
    --text-muted: #6E6E73;
    --text-soft: #8E8E93;
    --accent: #E62236;
    --accent-hover: #C81B2D;
    --accent-soft: rgba(230, 34, 54, 0.10);
    --on-accent: #FFFFFF;
    --code-bg: #ECECEE;
    --shadow-sm: 0 2px 10px rgba(17, 17, 19, 0.04);
    --shadow-md: 0 14px 36px rgba(17, 17, 19, 0.07);
    --shadow-lg: 0 22px 54px rgba(17, 17, 19, 0.11);
    --radius-lg: 24px;
    --radius-md: 18px;
    --radius-sm: 12px;
  }
  :root.dark {
    --bg: #0B0B0D;
    --surface: #141418;
    --surface-soft: #1B1B21;
    --surface-elevated: rgba(20, 20, 24, 0.92);
    --border: rgba(255, 255, 255, 0.10);
    --border-strong: rgba(255, 255, 255, 0.18);
    --text: #F5F5F7;
    --text-muted: #9A9AA3;
    --text-soft: #72727B;
    --accent: #FF4D63;
    --accent-hover: #E62236;
    --accent-soft: rgba(255, 77, 99, 0.16);
    --on-accent: #FFFFFF;
    --code-bg: #1F1F26;
    --shadow-sm: 0 2px 10px rgba(0, 0, 0, 0.25);
    --shadow-md: 0 14px 36px rgba(0, 0, 0, 0.36);
    --shadow-lg: 0 22px 54px rgba(0, 0, 0, 0.50);
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    min-height: 100vh;
    background: var(--bg);
    color: var(--text);
    font: 16px/1.6 -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", Meiryo, sans-serif;
    -webkit-font-smoothing: antialiased;
    transition: background-color 0.2s ease, color 0.2s ease;
  }
  a { color: inherit; }
  button { font: inherit; color: inherit; }
  [hidden] { display: none !important; }
  ::selection { background: rgba(230, 34, 54, 0.18); }

  .container { max-width: 1120px; margin: 0 auto; padding: 0 20px; }

  /* Header */
  .site-header {
    position: sticky; top: 0; z-index: 50;
    border-bottom: 1px solid var(--border);
    background: var(--surface-elevated);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
  }
  .site-header-inner {
    max-width: 1120px; margin: 0 auto; padding: 12px 20px;
    display: flex; align-items: center; justify-content: space-between; gap: 16px;
  }
  .brand-link {
    display: inline-flex; align-items: center; gap: 10px;
    text-decoration: none; font-weight: 800; font-size: 17px; letter-spacing: -0.02em;
  }
  .brand-logo { width: 32px; height: 32px; border-radius: 9px; display: block; }
  .header-nav {
    display: flex; align-items: center; gap: 20px;
    font-size: 14px; font-weight: 600; color: var(--text-muted);
  }
  .header-nav a { text-decoration: none; transition: color 0.15s ease; }
  .header-nav a:hover { color: var(--text); }
  .header-actions { display: flex; align-items: center; gap: 8px; }
  .theme-btn {
    border: 1px solid var(--border); background: var(--surface);
    border-radius: 999px; padding: 6px 12px; font-size: 12px; font-weight: 700;
    cursor: pointer; transition: border-color 0.15s ease, background-color 0.15s ease;
  }
  .theme-btn:hover { border-color: var(--border-strong); }
  .header-cta {
    display: inline-flex; align-items: center; justify-content: center;
    background: var(--text); color: var(--bg);
    text-decoration: none; border-radius: 999px;
    padding: 8px 15px; font-size: 13px; font-weight: 700;
    transition: background-color 0.15s ease, color 0.15s ease;
  }
  .header-cta:hover { background: var(--accent); color: var(--on-accent); }
  @media (max-width: 640px) {
    .header-nav .hide-xs { display: none; }
    .header-cta { display: none; }
  }

  /* Page Layout */
  .page-main { padding: 24px 0 96px; }
  .breadcrumbs {
    display: flex; flex-wrap: wrap; align-items: center; gap: 6px;
    font-size: 13px; color: var(--text-muted); margin-bottom: 18px;
  }
  .breadcrumbs a { text-decoration: none; }
  .breadcrumbs a:hover { color: var(--text); text-decoration: underline; }

  .deck-layout {
    display: grid; grid-template-columns: minmax(0, 1fr) 320px;
    gap: 28px; align-items: start;
  }
  @media (max-width: 960px) {
    .deck-layout { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  }

  .card-panel {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius-lg); padding: 24px;
    box-shadow: var(--shadow-sm);
  }
  @media (max-width: 640px) {
    .card-panel { padding: 18px; border-radius: 20px; }
  }

  /* Hero */
  .hero-badges { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
  .pill {
    display: inline-flex; align-items: center; gap: 6px;
    border-radius: 999px; padding: 5px 12px;
    font-size: 12px; font-weight: 700; letter-spacing: 0.01em;
    border: 1px solid var(--border); background: var(--surface-soft); color: var(--text);
  }
  .pill.accent {
    background: var(--accent-soft); color: var(--accent); border-color: transparent;
  }
  .deck-title {
    margin: 0 0 10px; font-size: clamp(24px, 3.2vw, 34px);
    line-height: 1.2; letter-spacing: -0.025em; font-weight: 800;
    overflow-wrap: anywhere;
  }
  .deck-desc {
    margin: 0 0 16px; color: var(--text-muted); font-size: 15px;
    line-height: 1.65; white-space: pre-line; overflow-wrap: anywhere;
  }
  .deck-meta {
    display: flex; flex-wrap: wrap; gap: 14px;
    font-size: 13px; color: var(--text-muted);
    padding-top: 14px; border-top: 1px solid var(--border);
  }
  .hero-mobile-actions {
    display: none; gap: 10px; margin-top: 18px;
  }
  @media (max-width: 960px) {
    .hero-mobile-actions { display: grid; grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 480px) {
    .hero-mobile-actions { grid-template-columns: 1fr; }
  }

  /* Buttons */
  .btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    border-radius: 999px; padding: 12px 18px;
    font-size: 14px; font-weight: 700; text-decoration: none;
    border: 1px solid transparent; cursor: pointer;
    transition: transform 0.12s ease, background-color 0.15s ease, border-color 0.15s ease;
  }
  .btn:active { transform: scale(0.985); }
  .btn-primary { background: var(--accent); color: var(--on-accent); }
  .btn-primary:hover { background: var(--accent-hover); }
  .btn-secondary {
    background: var(--surface-soft); color: var(--text); border-color: var(--border);
  }
  .btn-secondary:hover { border-color: var(--border-strong); }
  .btn-block { width: 100%; }

  /* Flashcard */
  .section-head {
    display: flex; align-items: center; justify-content: space-between; gap: 12px;
    margin: 22px 0 12px;
  }
  .section-head h2 {
    margin: 0; font-size: 18px; font-weight: 800; letter-spacing: -0.015em;
  }
  .section-sub { font-size: 13px; color: var(--text-muted); }

  .flashcard-stage { perspective: 1000px; }
  .flashcard {
    position: relative; width: 100%; min-height: 220px;
    border: 1px solid var(--border); border-radius: var(--radius-lg);
    background: var(--surface); box-shadow: var(--shadow-md);
    padding: 24px; cursor: pointer; user-select: none;
    display: flex; flex-direction: column; justify-content: space-between;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
  }
  .flashcard:hover { border-color: var(--border-strong); }
  .flashcard-top {
    display: flex; align-items: center; justify-content: space-between; gap: 8px;
    font-size: 12px; font-weight: 700; color: var(--text-muted);
  }
  .flashcard-body {
    text-align: center; padding: 20px 8px;
  }
  .flashcard-prompt {
    font-size: clamp(22px, 3vw, 30px); font-weight: 800;
    line-height: 1.3; letter-spacing: -0.02em; overflow-wrap: anywhere;
  }
  .flashcard-pron {
    margin-top: 6px; font-size: 14px; color: var(--text-muted);
  }
  .flashcard-answer {
    margin-top: 14px; padding-top: 14px; border-top: 1px dashed var(--border-strong);
    font-size: 18px; font-weight: 700; color: var(--accent);
    overflow-wrap: anywhere;
  }
  .flashcard-example {
    margin-top: 8px; font-size: 13px; color: var(--text-muted);
  }
  .flashcard-controls {
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
    margin-top: 12px; flex-wrap: wrap;
  }
  .flashcard-nav { display: flex; align-items: center; gap: 8px; }
  .icon-btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 6px;
    border: 1px solid var(--border); background: var(--surface);
    border-radius: 999px; padding: 7px 13px; font-size: 13px; font-weight: 700;
    cursor: pointer; transition: border-color 0.15s ease, background-color 0.15s ease;
  }
  .icon-btn:hover { border-color: var(--border-strong); background: var(--surface-soft); }
  .icon-btn.is-active {
    background: var(--text); color: var(--bg); border-color: var(--text);
  }
  .speak-btn {
    display: inline-flex; align-items: center; justify-content: center;
    width: 34px; height: 34px; border-radius: 999px;
    border: 1px solid var(--border); background: var(--surface-soft);
    cursor: pointer; flex-shrink: 0; font-size: 15px;
    transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
  }
  .speak-btn:hover { border-color: var(--accent); color: var(--accent); }

  /* Study Toolbar */
  .toolbar {
    position: sticky; top: 61px; z-index: 30;
    background: var(--surface-elevated);
    backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--border); border-radius: var(--radius-md);
    padding: 12px; margin: 16px 0 14px;
    box-shadow: var(--shadow-sm);
    display: flex; flex-direction: column; gap: 10px;
  }
  .toolbar-row {
    display: flex; flex-wrap: wrap; align-items: center; gap: 8px;
  }
  .search-input {
    flex: 1 1 200px; min-width: 0;
    border: 1px solid var(--border); background: var(--surface);
    color: var(--text); border-radius: 999px; padding: 8px 14px;
    font-size: 14px; outline: none;
  }
  .search-input:focus { border-color: var(--accent); }
  .seg-group {
    display: inline-flex; flex-wrap: wrap; gap: 4px;
    background: var(--surface-soft); border: 1px solid var(--border);
    border-radius: 999px; padding: 3px;
  }
  .seg-btn {
    border: 0; background: transparent; border-radius: 999px;
    padding: 5px 11px; font-size: 12px; font-weight: 700;
    color: var(--text-muted); cursor: pointer;
  }
  .seg-btn.is-active {
    background: var(--surface); color: var(--text); box-shadow: var(--shadow-sm);
  }
  .seg-btn.is-red.is-active {
    background: var(--accent); color: var(--on-accent);
  }

  /* Word List */
  .word-list { display: flex; flex-direction: column; gap: 10px; }
  .word-row {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius-md); padding: 16px 18px;
    display: grid; grid-template-columns: 36px minmax(0, 1fr); gap: 12px;
    transition: border-color 0.15s ease;
  }
  .word-row:hover { border-color: var(--border-strong); }
  .word-index {
    font-size: 12px; font-weight: 700; color: var(--text-soft);
    padding-top: 4px; font-variant-numeric: tabular-nums;
  }
  .word-head {
    display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;
  }
  .word-prompt-wrap { min-width: 0; flex: 1; }
  .word-prompt {
    font-size: 18px; font-weight: 800; line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .word-pron {
    font-size: 13px; color: var(--text-muted); margin-top: 2px;
  }
  .word-badges { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
  .kind-tag {
    font-size: 11px; font-weight: 700; color: var(--text-muted);
    background: var(--surface-soft); border: 1px solid var(--border);
    border-radius: 999px; padding: 2px 8px;
  }
  .word-answer {
    margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--border);
    font-size: 15px; font-weight: 600; color: var(--text);
    white-space: pre-line; overflow-wrap: anywhere;
  }
  .word-note {
    margin-top: 8px; padding: 10px 12px;
    background: var(--surface-soft); border-radius: var(--radius-sm);
    font-size: 13px; color: var(--text-muted);
    white-space: pre-line; overflow-wrap: anywhere;
  }
  .word-examples {
    margin-top: 10px; padding-left: 12px;
    border-left: 2px solid var(--accent-soft);
    display: flex; flex-direction: column; gap: 6px;
  }
  .word-example-item { font-size: 13px; }
  .word-example-text { font-weight: 600; color: var(--text); }
  .word-example-tr { color: var(--text-muted); }

  /* Red-sheet mode */
  .maskable {
    border-radius: 6px;
    transition: filter 0.18s ease, background-color 0.18s ease, color 0.18s ease;
  }
  .mask-answer .word-row:not(.is-revealed) .mask-target-answer,
  .mask-prompt .word-row:not(.is-revealed) .mask-target-prompt {
    filter: blur(7px);
    background: var(--accent-soft);
    color: transparent;
    text-shadow: 0 0 12px var(--accent);
    user-select: none;
  }
  .mask-answer .word-row,
  .mask-prompt .word-row { cursor: pointer; }
  .reveal-hint {
    font-size: 12px; color: var(--accent); font-weight: 700;
    margin-top: 6px; display: none;
  }
  .mask-answer .word-row:not(.is-revealed) .reveal-hint,
  .mask-prompt .word-row:not(.is-revealed) .reveal-hint { display: block; }

  /* Sidebar */
  .sidebar { position: sticky; top: 82px; display: flex; flex-direction: column; gap: 14px; }
  @media (max-width: 960px) { .sidebar { position: static; } }
  .sidebar-title { margin: 0 0 8px; font-size: 17px; font-weight: 800; }
  .sidebar-copy { margin: 0 0 14px; font-size: 13.5px; color: var(--text-muted); line-height: 1.55; }
  .sidebar-stack { display: flex; flex-direction: column; gap: 9px; }
  .code-box {
    background: var(--code-bg); border-radius: var(--radius-sm);
    padding: 10px 12px; font-size: 12px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    overflow-wrap: anywhere; color: var(--text-muted);
  }
  .feature-list {
    margin: 12px 0 0; padding: 12px 0 0; border-top: 1px solid var(--border);
    list-style: none; display: flex; flex-direction: column; gap: 8px;
    font-size: 13px; color: var(--text-muted);
  }
  .feature-list li::before { content: "✓ "; color: var(--accent); font-weight: 800; }

  /* Pagination */
  .pagination {
    display: flex; align-items: center; justify-content: center; gap: 8px;
    flex-wrap: wrap; margin-top: 22px;
  }
  .page-link {
    display: inline-flex; align-items: center; justify-content: center;
    min-width: 38px; height: 38px; padding: 0 12px;
    border-radius: 999px; border: 1px solid var(--border);
    background: var(--surface); text-decoration: none;
    font-size: 13px; font-weight: 700;
  }
  .page-link.is-current {
    background: var(--text); color: var(--bg); border-color: var(--text);
  }

  /* Catalog Grid */
  .catalog-hero { margin-bottom: 20px; }
  .pair-pills { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0 18px; }
  .pair-pill {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 7px 14px; border-radius: 999px;
    border: 1px solid var(--border); background: var(--surface);
    text-decoration: none; font-size: 13px; font-weight: 700;
    transition: border-color 0.15s ease, background-color 0.15s ease;
  }
  .pair-pill:hover { border-color: var(--border-strong); }
  .pair-pill.is-active {
    background: var(--text); color: var(--bg); border-color: var(--text);
  }
  .deck-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 16px;
  }
  .deck-card {
    display: flex; flex-direction: column; justify-content: space-between;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius-lg); padding: 20px;
    text-decoration: none; box-shadow: var(--shadow-sm);
    transition: transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
  }
  .deck-card:hover {
    transform: translateY(-2px); border-color: var(--border-strong); box-shadow: var(--shadow-md);
  }
  .deck-card-title {
    margin: 10px 0 6px; font-size: 18px; font-weight: 800; line-height: 1.3;
    overflow-wrap: anywhere;
  }
  .deck-card-desc {
    margin: 0 0 12px; font-size: 13.5px; color: var(--text-muted);
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  }
  .deck-card-samples {
    margin: 10px 0 0; padding: 10px 0 0; border-top: 1px solid var(--border);
    display: flex; flex-direction: column; gap: 4px; font-size: 12.5px;
  }
  .deck-card-sample-row {
    display: flex; justify-content: space-between; gap: 10px; color: var(--text-muted);
  }
  .deck-card-sample-row strong { color: var(--text); font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .deck-card-sample-row span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .deck-card-footer {
    margin-top: 14px; font-size: 12px; color: var(--text-soft);
    display: flex; justify-content: space-between; align-items: center;
  }

  /* Mobile Sticky Bottom Bar */
  .mobile-sticky-cta {
    display: none; position: fixed; left: 0; right: 0; bottom: 0; z-index: 45;
    padding: 10px 14px calc(10px + env(safe-area-inset-bottom));
    background: var(--surface-elevated);
    border-top: 1px solid var(--border);
    backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
  }
  .mobile-sticky-inner {
    display: flex; align-items: center; gap: 8px; max-width: 600px; margin: 0 auto;
  }
  .mobile-sticky-inner .btn { flex: 1; padding: 11px 14px; font-size: 13.5px; }
  @media (max-width: 960px) {
    .mobile-sticky-cta { display: block; }
  }

  /* Footer */
  .site-footer {
    border-top: 1px solid var(--border);
    padding: 36px 20px 64px;
    margin-top: 48px;
  }
  .site-footer-inner {
    max-width: 1120px; margin: 0 auto;
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px;
  }
  .footer-links {
    display: flex; flex-wrap: wrap; gap: 18px;
    font-size: 13.5px; font-weight: 600; color: var(--text-muted);
  }
  .footer-links a { text-decoration: none; }
  .footer-links a:hover { color: var(--text); }
`;

const THEME_BOOT_SCRIPT = `
(() => {
  try {
    const saved = localStorage.getItem("lexa-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved === "light" || saved === "dark" ? saved : (prefersDark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.dataset.theme = theme;
  } catch {
    document.documentElement.dataset.theme = "light";
  }
})();
`;

const THEME_TOGGLE_SCRIPT = `
(() => {
  const btn = document.getElementById("lexa-theme-toggle");
  if (!btn) return;
  const syncLabel = () => {
    const dark = document.documentElement.classList.contains("dark");
    btn.textContent = dark ? "Light" : "Dark";
    btn.setAttribute("aria-pressed", dark ? "true" : "false");
  };
  syncLabel();
  btn.addEventListener("click", () => {
    const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("lexa-theme", next); } catch {}
    syncLabel();
  });
})();
`;

export function renderPageShell(options: PageShellOptions): string {
  const ja = options.uiLocale === "ja";
  const ogImage = options.ogImage || `${SITE_URL}/assets/og-shared-deck.png`;
  const jsonLdScripts = (options.jsonLd ?? [])
    .map((entry) => `<script type="application/ld+json">${safeJsonLd(entry)}</script>`)
    .join("\n  ");

  const referrerMeta = options.referrer
    ? `<meta name="referrer" content="${escapeHtml(options.referrer)}">`
    : "";
  const prevLink = options.prevUrl
    ? `<link rel="prev" href="${escapeHtml(options.prevUrl)}">`
    : "";
  const nextLink = options.nextUrl
    ? `<link rel="next" href="${escapeHtml(options.nextUrl)}">`
    : "";

  const homeHref = `/${options.uiLocale}/`;
  const decksLabel = ja ? "みんなの単語帳" : "Decks";
  const homeLabel = ja ? "ホーム" : "Home";
  const appStoreLabel = ja ? "App Storeで入手" : "Get LEXA";
  const tagline = ja
    ? "必要なのは、スクロールだけ。動画×記憶アルゴリズムのiPhone語学アプリ。"
    : "All you need is scrolling. Video-powered FSRS vocabulary on iPhone.";
  const privacyLabel = ja ? "プライバシーポリシー" : "Privacy";
  const termsLabel = ja ? "利用規約" : "Terms";
  const supportLabel = ja ? "サポート" : "Support";

  return `<!doctype html>
<html lang="${options.uiLocale}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${escapeHtml(options.title)}</title>
  <meta name="description" content="${escapeHtml(options.description)}">
  <meta name="robots" content="${escapeHtml(options.robots)}">
  ${referrerMeta}
  <meta name="apple-itunes-app" content="app-id=6772115459">
  <link rel="canonical" href="${escapeHtml(options.canonicalUrl)}">
  ${prevLink}
  ${nextLink}
  <link rel="icon" href="/assets/lexa-logo.png">
  <link rel="apple-touch-icon" href="/assets/lexa-logo.png">
  <meta property="og:type" content="${options.ogType || "website"}">
  <meta property="og:site_name" content="LEXA">
  <meta property="og:title" content="${escapeHtml(options.title)}">
  <meta property="og:description" content="${escapeHtml(options.description)}">
  <meta property="og:url" content="${escapeHtml(options.canonicalUrl)}">
  <meta property="og:image" content="${escapeHtml(ogImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(options.title)}">
  <meta name="twitter:description" content="${escapeHtml(options.description)}">
  <meta name="twitter:image" content="${escapeHtml(ogImage)}">
  ${jsonLdScripts}
  <script>${THEME_BOOT_SCRIPT}</script>
  <style>${SHARED_CSS}</style>
</head>
<body${options.bodyClass ? ` class="${escapeHtml(options.bodyClass)}"` : ""}>
  <header class="site-header">
    <div class="site-header-inner">
      <a href="${homeHref}" class="brand-link" aria-label="LEXA home">
        <img src="/assets/lexa-logo.png" alt="" width="32" height="32" class="brand-logo">
        <span>LEXA</span>
      </a>
      <nav class="header-nav" aria-label="Primary">
        <a href="${homeHref}" class="hide-xs">${homeLabel}</a>
        <a href="/decks">${decksLabel}</a>
        <a href="/${options.uiLocale}/support/" class="hide-xs">${supportLabel}</a>
      </nav>
      <div class="header-actions">
        <button type="button" id="lexa-theme-toggle" class="theme-btn" aria-label="Toggle theme">Dark</button>
        <a href="${APP_STORE_URL}" class="header-cta">${appStoreLabel}</a>
      </div>
    </div>
  </header>

  <main class="page-main">
    ${options.bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="site-footer-inner">
      <div>
        <a href="${homeHref}" class="brand-link">
          <img src="/assets/lexa-logo.png" alt="" width="28" height="28" class="brand-logo" style="width:28px;height:28px;">
          <span>LEXA</span>
        </a>
        <p style="margin:8px 0 0;font-size:13px;color:var(--text-muted);max-width:420px;">${escapeHtml(tagline)}</p>
      </div>
      <nav class="footer-links" aria-label="Footer">
        <a href="/decks">${decksLabel}</a>
        <a href="/${options.uiLocale}/privacy/">${privacyLabel}</a>
        <a href="/${options.uiLocale}/terms/">${termsLabel}</a>
        <a href="/${options.uiLocale}/support/">${supportLabel}</a>
        <a href="mailto:support@lexa-learn.com">support@lexa-learn.com</a>
      </nav>
    </div>
  </footer>

  <script>${THEME_TOGGLE_SCRIPT}</script>
  ${options.scriptsHtml ?? ""}
</body>
</html>`;
}
