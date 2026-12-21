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

export const ICON_SPEAKER = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
export const ICON_EYE_OFF = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
export const ICON_SEARCH = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`;
export const ICON_SHUFFLE = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>`;
export const ICON_CHEVRON_LEFT = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>`;
export const ICON_CHEVRON_RIGHT = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>`;
export const ICON_COPY = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
export const ICON_SHARE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>`;
export const ICON_PLUS = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
export const ICON_CLOSE = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
export const ICON_PLAY = `<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;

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
    --surface-soft: #F2F2F5;
    --surface-elevated: rgba(245, 245, 247, 0.88);
    --border: rgba(17, 17, 19, 0.08);
    --border-strong: rgba(17, 17, 19, 0.16);
    --text: #111113;
    --text-muted: #6E6E73;
    --text-soft: #8E8E93;
    --accent: #E62236;
    --accent-hover: #CC1C2E;
    --accent-soft: rgba(230, 34, 54, 0.09);
    --on-accent: #FFFFFF;
    --code-bg: #EFEFF2;
    --radius-lg: 24px;
    --radius-md: 16px;
    --radius-sm: 10px;
  }
  :root.dark {
    --bg: #0B0B0D;
    --surface: #16161A;
    --surface-soft: #1E1E24;
    --surface-elevated: rgba(11, 11, 13, 0.88);
    --border: rgba(255, 255, 255, 0.09);
    --border-strong: rgba(255, 255, 255, 0.18);
    --text: #F5F5F7;
    --text-muted: #9A9AA3;
    --text-soft: #6E6E77;
    --accent: #FF4D63;
    --accent-hover: #E62236;
    --accent-soft: rgba(255, 77, 99, 0.15);
    --on-accent: #FFFFFF;
    --code-bg: #1E1E24;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    min-height: 100vh;
    background: var(--bg);
    color: var(--text);
    font: 15px/1.6 -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", Meiryo, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  a { color: inherit; }
  button { font: inherit; color: inherit; }
  [hidden] { display: none !important; }
  ::selection { background: rgba(230, 34, 54, 0.18); }

  .container { max-width: 1080px; margin: 0 auto; padding: 0 20px; }

  /* Header */
  .site-header {
    position: sticky; top: 0; z-index: 50;
    border-bottom: 1px solid var(--border);
    background: var(--surface-elevated);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
  }
  .site-header-inner {
    max-width: 1080px; margin: 0 auto; padding: 12px 20px;
    display: flex; align-items: center; justify-content: space-between; gap: 16px;
  }
  .brand-link {
    display: inline-flex; align-items: center; gap: 10px;
    text-decoration: none; font-weight: 800; font-size: 16px; letter-spacing: -0.02em;
  }
  .brand-logo { width: 30px; height: 30px; border-radius: 8px; display: block; }
  .header-nav {
    display: flex; align-items: center; gap: 22px;
    font-size: 14px; font-weight: 600; color: var(--text-muted);
  }
  .header-nav a { text-decoration: none; transition: color 0.15s ease; }
  .header-nav a:hover { color: var(--text); }
  .header-actions { display: flex; align-items: center; gap: 8px; }
  .header-pill-btn {
    border: 1px solid var(--border); background: transparent;
    border-radius: 999px; padding: 6px 12px; font-size: 12.5px; font-weight: 600;
    color: var(--text-muted); cursor: pointer;
    transition: border-color 0.15s ease, color 0.15s ease;
  }
  .header-pill-btn:hover { border-color: var(--border-strong); color: var(--text); }
  .header-cta {
    display: inline-flex; align-items: center; justify-content: center;
    background: var(--text); color: var(--bg);
    text-decoration: none; border-radius: 999px;
    padding: 7px 14px; font-size: 13px; font-weight: 700;
    transition: background-color 0.15s ease, color 0.15s ease;
  }
  .header-cta:hover { background: var(--accent); color: var(--on-accent); }
  @media (max-width: 640px) {
    .header-nav .hide-xs { display: none; }
    .header-cta { display: none; }
  }

  /* Page Layout */
  .page-main { padding: 28px 0 96px; }
  .breadcrumbs {
    display: flex; flex-wrap: wrap; align-items: center; gap: 6px;
    font-size: 13px; color: var(--text-muted); margin-bottom: 16px;
  }
  .breadcrumbs a { text-decoration: none; }
  .breadcrumbs a:hover { color: var(--text); text-decoration: underline; }

  .deck-layout {
    display: grid; grid-template-columns: minmax(0, 1fr) 296px;
    gap: 32px; align-items: start;
  }
  @media (max-width: 960px) {
    .deck-layout { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  }

  .surface {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius-lg); padding: 24px;
  }

  /* Open Page Header */
  .page-header { margin-bottom: 24px; }
  .meta-line {
    font-size: 13px; font-weight: 600; color: var(--text-muted);
    margin-bottom: 8px;
  }
  .meta-line a { text-decoration: none; color: var(--accent); }
  .meta-line a:hover { text-decoration: underline; }
  .page-title {
    margin: 0; font-size: clamp(26px, 3.6vw, 38px);
    line-height: 1.15; letter-spacing: -0.03em; font-weight: 800;
    overflow-wrap: anywhere;
  }
  .page-subtitle {
    margin: 10px 0 0; color: var(--text-muted); font-size: 15px;
    line-height: 1.65; white-space: pre-line; overflow-wrap: anywhere;
    max-width: 640px;
  }

  /* Buttons */
  .btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 7px;
    border-radius: 999px; padding: 11px 18px;
    font-size: 14px; font-weight: 700; text-decoration: none;
    border: 1px solid transparent; cursor: pointer;
    transition: background-color 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;
  }
  .btn-primary { background: var(--accent); color: var(--on-accent); }
  .btn-primary:hover { background: var(--accent-hover); }
  .btn-secondary {
    background: var(--surface-soft); color: var(--text); border-color: transparent;
  }
  .btn-secondary:hover { background: var(--border); }
  .btn-block { width: 100%; }

  /* Mode Tabs */
  .mode-tabs {
    display: inline-flex; gap: 4px;
    background: var(--surface-soft); padding: 4px;
    border-radius: 999px; margin-bottom: 14px;
  }
  .mode-tab {
    border: 0; background: transparent; border-radius: 999px;
    padding: 7px 16px; font-size: 13.5px; font-weight: 700;
    color: var(--text-muted); cursor: pointer;
    transition: background-color 0.15s ease, color 0.15s ease;
  }
  .mode-tab.is-active {
    background: var(--surface); color: var(--text);
  }

  /* Study Toolbar */
  .study-bar {
    display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
    margin-bottom: 14px;
  }
  .search-wrap {
    position: relative; flex: 1 1 220px; min-width: 0;
  }
  .search-icon {
    position: absolute; left: 14px; top: 50%; transform: translateY(-50%);
    color: var(--text-soft); pointer-events: none; display: flex;
  }
  .search-input {
    width: 100%;
    border: 1px solid var(--border); background: var(--surface);
    color: var(--text); border-radius: 999px; padding: 9px 14px 9px 38px;
    font-size: 14px; outline: none;
    transition: border-color 0.15s ease;
  }
  .search-input:focus { border-color: var(--border-strong); }
  .redsheet-btn {
    display: inline-flex; align-items: center; gap: 6px;
    border: 1px solid var(--border); background: var(--surface);
    color: var(--text-muted); border-radius: 999px;
    padding: 8px 14px; font-size: 13px; font-weight: 700; cursor: pointer;
    transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
  }
  .redsheet-btn:hover { color: var(--text); border-color: var(--border-strong); }
  .redsheet-btn.is-active {
    background: var(--accent); color: var(--on-accent); border-color: var(--accent);
  }

  /* Dictionary Sheet Word List */
  .word-sheet {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius-lg); overflow: hidden;
  }
  .word-row {
    display: grid;
    grid-template-columns: minmax(150px, 0.9fr) minmax(0, 1.3fr) auto;
    gap: 16px; align-items: start;
    padding: 15px 20px;
    border-top: 1px solid var(--border);
    transition: background-color 0.12s ease;
  }
  .scene-play { display: block; cursor: pointer; font: inherit; font-size: 13px; color: inherit; padding: 8px 0; background: none; border: 0; text-decoration: underline; }
  #scene-player { margin: auto; width: min(92vw, 720px); border: 0; border-radius: 16px; padding: 12px; }
  #scene-player::backdrop { background: rgba(0,0,0,.65); }
  #scene-player button { margin-left: auto; }
  #scene-player iframe { display: block; border: 0; width: 100%; aspect-ratio: 16/9; }
  .word-row:first-child { border-top: 0; }
  .word-row:hover { background: var(--surface-soft); }
  @media (max-width: 640px) {
    .word-row {
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 6px 10px;
      padding: 14px 16px;
    }
    .word-right { grid-column: 1 / -1; }
  }
  .word-prompt {
    font-size: 16px; font-weight: 700; line-height: 1.4;
    overflow-wrap: anywhere;
  }
  .word-pron {
    font-size: 12.5px; color: var(--text-muted); margin-top: 2px;
  }
  .word-answer {
    font-size: 15px; font-weight: 500; line-height: 1.5;
    white-space: pre-line; overflow-wrap: anywhere;
    border-radius: 6px; transition: filter 0.16s ease, background-color 0.16s ease, color 0.16s ease;
  }
  .word-note {
    margin-top: 6px; font-size: 12.5px; color: var(--text-muted);
    white-space: pre-line; overflow-wrap: anywhere;
  }
  .word-examples {
    margin-top: 6px; padding-left: 10px;
    border-left: 2px solid var(--border);
    display: flex; flex-direction: column; gap: 4px;
    font-size: 12.5px; color: var(--text-muted);
  }
  .word-example-text { color: var(--text); font-weight: 500; }
  .word-actions {
    display: inline-flex; align-items: center; gap: 4px; flex-shrink: 0;
  }
  .speak-btn {
    display: inline-flex; align-items: center; justify-content: center;
    width: 32px; height: 32px; border-radius: 999px;
    border: 0; background: transparent; color: var(--text-soft);
    cursor: pointer; transition: background-color 0.15s ease, color 0.15s ease;
  }
  .speak-btn:hover { background: var(--surface-soft); color: var(--accent); }
  .add-btn {
    display: inline-flex; align-items: center; gap: 4px;
    height: 30px; padding: 0 10px; border-radius: 999px;
    border: 1px solid var(--border); background: var(--surface);
    color: var(--text-muted); font-size: 12px; font-weight: 700;
    cursor: pointer; white-space: nowrap;
    transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
  }
  .add-btn:hover {
    background: var(--accent); color: var(--on-accent); border-color: var(--accent);
  }

  /* Add-to-Deck Modal */
  .add-modal {
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--text);
    border-radius: var(--radius-lg);
    padding: 24px;
    width: min(440px, calc(100vw - 32px));
    margin: auto;
  }
  .add-modal::backdrop {
    background: rgba(11, 11, 13, 0.52);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
  }
  .add-modal-head {
    display: flex; align-items: center; justify-content: space-between; gap: 12px;
    margin-bottom: 14px;
  }
  .add-modal-kicker {
    font-size: 12px; font-weight: 700; color: var(--accent); letter-spacing: 0.02em;
  }
  .add-modal-close {
    display: inline-flex; align-items: center; justify-content: center;
    width: 32px; height: 32px; border-radius: 999px; border: 0;
    background: var(--surface-soft); color: var(--text-muted); cursor: pointer;
  }
  .add-modal-close:hover { color: var(--text); }
  .add-modal-word {
    background: var(--surface-soft); border-radius: var(--radius-md);
    padding: 14px 16px; margin-bottom: 16px;
  }
  .add-modal-prompt { font-size: 20px; font-weight: 800; line-height: 1.3; overflow-wrap: anywhere; }
  .add-modal-pron { font-size: 12.5px; color: var(--text-muted); margin-top: 2px; }
  .add-modal-answer { font-size: 14.5px; font-weight: 600; color: var(--text-muted); margin-top: 8px; }
  .add-modal-copy { margin: 0 0 16px; font-size: 13.5px; color: var(--text-muted); line-height: 1.55; }
  .add-modal-actions { display: flex; flex-direction: column; gap: 8px; }
  .add-modal-copyword {
    background: none; border: 0; padding: 6px 0 0; font-size: 12.5px;
    font-weight: 600; color: var(--text-muted); cursor: pointer; text-align: center;
  }
  .add-modal-copyword:hover { color: var(--text); }

  /* Red-sheet mode */
  .mask-answer .word-row { cursor: pointer; }
  .mask-answer .word-row:not(.is-revealed) .word-answer {
    filter: blur(7px);
    background: var(--accent-soft);
    color: transparent;
    text-shadow: 0 0 12px var(--accent);
    user-select: none;
  }

  /* Flashcard */
  .flashcard {
    min-height: 250px;
    border: 1px solid var(--border); border-radius: var(--radius-lg);
    background: var(--surface);
    padding: 24px; cursor: pointer; user-select: none;
    display: flex; flex-direction: column; justify-content: space-between;
  }
  .flashcard-top {
    display: flex; align-items: center; justify-content: space-between;
    font-size: 12.5px; font-weight: 600; color: var(--text-muted);
  }
  .flashcard-body { text-align: center; padding: 24px 8px; }
  .flashcard-prompt {
    font-size: clamp(24px, 3.2vw, 32px); font-weight: 800;
    line-height: 1.25; letter-spacing: -0.02em; overflow-wrap: anywhere;
  }
  .flashcard-pron { margin-top: 6px; font-size: 14px; color: var(--text-muted); }
  .flashcard-answer {
    margin-top: 18px; padding-top: 16px; border-top: 1px solid var(--border);
    font-size: 19px; font-weight: 700; color: var(--accent);
    overflow-wrap: anywhere;
  }
  .flashcard-example { margin-top: 8px; font-size: 13px; color: var(--text-muted); }
  .flashcard-controls {
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
    margin-top: 12px;
  }
  .icon-btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 6px;
    border: 1px solid var(--border); background: var(--surface);
    border-radius: 999px; padding: 8px 14px; font-size: 13px; font-weight: 600;
    cursor: pointer; transition: border-color 0.15s ease;
  }
  .icon-btn:hover { border-color: var(--border-strong); }

  /* Sidebar */
  .sidebar { position: sticky; top: 82px; }
  @media (max-width: 960px) { .sidebar { position: static; } }
  .sidebar-title { margin: 0 0 6px; font-size: 17px; font-weight: 800; letter-spacing: -0.01em; }
  .sidebar-copy { margin: 0 0 16px; font-size: 13.5px; color: var(--text-muted); line-height: 1.55; }
  .sidebar-stack { display: flex; flex-direction: column; gap: 8px; }
  .sidebar-links {
    display: flex; gap: 14px; margin-top: 14px; padding-top: 14px;
    border-top: 1px solid var(--border);
    font-size: 12.5px; font-weight: 600; color: var(--text-muted);
  }
  .sidebar-links button, .sidebar-links a {
    display: inline-flex; align-items: center; gap: 5px;
    background: none; border: 0; padding: 0; cursor: pointer; text-decoration: none;
  }
  .sidebar-links button:hover, .sidebar-links a:hover { color: var(--text); }
  .fallback-details {
    margin-top: 12px; font-size: 12px; color: var(--text-muted);
  }
  .fallback-details summary { cursor: pointer; font-weight: 600; }
  .code-box {
    margin-top: 8px; background: var(--code-bg); border-radius: var(--radius-sm);
    padding: 8px 10px; font-size: 11.5px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    overflow-wrap: anywhere;
  }

  /* Catalog */
  .lang-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin: 18px 0 20px; }
  .lang-tab {
    display: inline-flex; align-items: center;
    padding: 7px 14px; border-radius: 999px;
    background: var(--surface); border: 1px solid var(--border);
    text-decoration: none; font-size: 13px; font-weight: 600; color: var(--text-muted);
    transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
  }
  .lang-tab:hover { border-color: var(--border-strong); color: var(--text); }
  .lang-tab.is-active {
    background: var(--text); color: var(--bg); border-color: var(--text);
  }
  .deck-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
    gap: 14px;
  }
  .deck-card {
    display: flex; flex-direction: column; justify-content: space-between;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius-lg); padding: 20px;
    text-decoration: none;
    transition: border-color 0.15s ease, transform 0.15s ease;
  }
  .deck-card:hover { border-color: var(--border-strong); transform: translateY(-1px); }
  .deck-card-meta { font-size: 12px; font-weight: 600; color: var(--text-muted); }
  .deck-card-title {
    margin: 6px 0 0; font-size: 17px; font-weight: 800; line-height: 1.3;
    letter-spacing: -0.01em; overflow-wrap: anywhere;
  }
  .deck-card-desc {
    margin: 6px 0 0; font-size: 13px; color: var(--text-muted);
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  }
  .deck-card-samples {
    margin-top: 14px; padding-top: 10px; border-top: 1px solid var(--border);
    display: flex; flex-direction: column; gap: 5px; font-size: 12.5px;
  }
  .deck-card-sample-row {
    display: flex; justify-content: space-between; gap: 12px; color: var(--text-muted);
  }
  .deck-card-sample-row strong {
    color: var(--text); font-weight: 600;
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }
  .deck-card-sample-row span {
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }
  .deck-card-footer {
    margin-top: 14px; font-size: 12px; color: var(--text-soft);
    display: flex; justify-content: space-between;
  }

  /* Pagination */
  .pagination {
    display: flex; align-items: center; justify-content: center; gap: 8px;
    flex-wrap: wrap; margin-top: 24px;
  }
  .page-link {
    display: inline-flex; align-items: center; justify-content: center;
    min-width: 36px; height: 36px; padding: 0 12px;
    border-radius: 999px; border: 1px solid var(--border);
    background: var(--surface); text-decoration: none;
    font-size: 13px; font-weight: 600;
  }
  .page-link.is-current {
    background: var(--text); color: var(--bg); border-color: var(--text);
  }

  /* Mobile Sticky Bar */
  .mobile-sticky-cta {
    display: none; position: fixed; left: 0; right: 0; bottom: 0; z-index: 45;
    padding: 10px 16px calc(10px + env(safe-area-inset-bottom));
    background: var(--surface-elevated);
    border-top: 1px solid var(--border);
    backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
  }
  .mobile-sticky-inner {
    display: flex; align-items: center; gap: 8px; max-width: 560px; margin: 0 auto;
  }
  .mobile-sticky-inner .btn { flex: 1; padding: 10px 14px; font-size: 13.5px; }
  @media (max-width: 960px) { .mobile-sticky-cta { display: block; } }

  /* Footer */
  .site-footer {
    border-top: 1px solid var(--border);
    padding: 32px 20px 64px; margin-top: 56px;
  }
  .site-footer-inner {
    max-width: 1080px; margin: 0 auto;
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px;
  }
  .footer-links {
    display: flex; flex-wrap: wrap; gap: 18px;
    font-size: 13px; font-weight: 600; color: var(--text-muted);
  }
  .footer-links a { text-decoration: none; }
  .footer-links a:hover { color: var(--text); }

  /* Scenes (Video Phrase Guides) */
  .scene-player-wrap {
    background: #0B0B0D; border-radius: var(--radius-lg); overflow: hidden;
    border: 1px solid var(--border); margin-bottom: 20px;
  }
  .scene-player-wrap.is-portrait {
    max-width: 380px;
  }
  .scene-player {
    position: relative; width: 100%; aspect-ratio: 16 / 9;
  }
  .scene-player-wrap.is-portrait .scene-player {
    aspect-ratio: 9 / 16;
  }
  .scene-player iframe {
    position: absolute; inset: 0; width: 100%; height: 100%; border: 0;
  }
  .scene-player-bar {
    display: flex; align-items: center; justify-content: space-between; gap: 12px;
    padding: 10px 16px; background: var(--surface); border-top: 1px solid var(--border);
    font-size: 12.5px; color: var(--text-muted);
  }
  .scene-player-bar a { color: var(--text); font-weight: 600; text-decoration: none; }
  .scene-player-bar a:hover { text-decoration: underline; }
  .time-chip {
    display: inline-flex; align-items: center; gap: 5px;
    margin-top: 8px; padding: 3px 9px; border-radius: 999px;
    border: 1px solid var(--border); background: var(--surface-soft);
    font-size: 11.5px; font-weight: 700; color: var(--text-muted);
    cursor: pointer; font-variant-numeric: tabular-nums;
    transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
  }
  .time-chip:hover, .time-chip.is-playing {
    border-color: var(--accent); color: var(--accent); background: var(--accent-soft);
  }
  .register-tag {
    display: inline-block; margin-left: 8px; padding: 2px 8px;
    border-radius: 999px; background: var(--surface-soft);
    font-size: 11px; font-weight: 700; color: var(--text-muted); vertical-align: middle;
  }
  .scene-nuance {
    margin-top: 8px; padding: 8px 12px; border-radius: var(--radius-sm);
    background: var(--surface-soft); font-size: 13px; color: var(--text);
    line-height: 1.55;
  }
  .scene-quote {
    margin-top: 8px; padding-left: 10px; border-left: 2px solid var(--border);
    font-size: 12.5px; color: var(--text-muted);
  }
  .scene-quote strong { display: block; color: var(--text); font-weight: 500; }
  .scene-thumb {
    width: 100%; aspect-ratio: 16 / 9; object-fit: cover;
    border-radius: 14px; display: block; margin-bottom: 12px; background: var(--surface-soft);
  }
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

const HEADER_CONTROLS_SCRIPT = `
(() => {
  const themeBtn = document.getElementById("lexa-theme-toggle");
  if (themeBtn) {
    const syncLabel = () => {
      const dark = document.documentElement.classList.contains("dark");
      themeBtn.textContent = dark ? "Light" : "Dark";
      themeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
    };
    syncLabel();
    themeBtn.addEventListener("click", () => {
      const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("lexa-theme", next); } catch {}
      syncLabel();
    });
  }
  const langBtn = document.getElementById("lexa-locale-toggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      const next = langBtn.getAttribute("data-next-locale") === "en" ? "en" : "ja";
      try { document.cookie = "lexa-locale=" + next + "; Path=/; Max-Age=31536000; SameSite=Lax"; } catch {}
      location.reload();
    });
  }
})();
`;

export function renderPageShell(options: PageShellOptions): string {
  const ja = options.uiLocale === "ja";
  const otherLocale = ja ? "en" : "ja";
  const otherLocaleLabel = ja ? "EN" : "日本語";
  const ogImage = options.ogImage || `${SITE_URL}/assets/og-shared-deck.png`;
  const jsonLdScripts = (options.jsonLd ?? [])
    .map((entry) => `<script type="application/ld+json">${safeJsonLd(entry)}</script>`)
    .join("\n  ");

  const referrerMeta = options.referrer
    ? `<meta name="referrer" content="${escapeHtml(options.referrer)}">`
    : "";
  const prevLink = options.prevUrl ? `<link rel="prev" href="${escapeHtml(options.prevUrl)}">` : "";
  const nextLink = options.nextUrl ? `<link rel="next" href="${escapeHtml(options.nextUrl)}">` : "";

  const homeHref = `/${options.uiLocale}/`;
  const decksLabel = ja ? "みんなの単語帳" : "Decks";
  const scenesLabel = ja ? "動画フレーズ" : "Scenes";
  const homeLabel = ja ? "ホーム" : "Home";
  const appStoreLabel = ja ? "App Store" : "Get LEXA";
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
        <img src="/assets/lexa-logo.png" alt="" width="30" height="30" class="brand-logo">
        <span>LEXA</span>
      </a>
      <nav class="header-nav" aria-label="Primary">
        <a href="${homeHref}" class="hide-xs">${homeLabel}</a>
        <a href="/decks">${decksLabel}</a>
        <a href="/scenes">${scenesLabel}</a>
        <a href="/${options.uiLocale}/support/" class="hide-xs">${supportLabel}</a>
      </nav>
      <div class="header-actions">
        ${options.bodyClass === "learn" ? "" : `<button type="button" id="lexa-locale-toggle" class="header-pill-btn" data-next-locale="${otherLocale}">${otherLocaleLabel}</button>`}
        <button type="button" id="lexa-theme-toggle" class="header-pill-btn" aria-label="Toggle theme">Dark</button>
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
          <img src="/assets/lexa-logo.png" alt="" width="26" height="26" class="brand-logo" style="width:26px;height:26px;">
          <span>LEXA</span>
        </a>
        <p style="margin:8px 0 0;font-size:13px;color:var(--text-muted);max-width:420px;">${escapeHtml(tagline)}</p>
      </div>
      <nav class="footer-links" aria-label="Footer">
        ${ja ? '<a href="/learn">英会話レッスン</a>' : ""}
        <a href="/decks">${decksLabel}</a>
        <a href="/scenes">${scenesLabel}</a>
        <a href="/${options.uiLocale}/privacy/">${privacyLabel}</a>
        <a href="/${options.uiLocale}/terms/">${termsLabel}</a>
        <a href="/${options.uiLocale}/support/">${supportLabel}</a>
        <a href="mailto:support@lexa-learn.com">support@lexa-learn.com</a>
      </nav>
    </div>
  </footer>

  <script src="/store-click.js" defer></script>
  <script>${HEADER_CONTROLS_SCRIPT}</script>
  ${options.scriptsHtml ?? ""}
</body>
</html>`;
}
