import { APP_STORE_URL, appStoreCampaignUrl, SITE_URL } from "./shared-decks.ts";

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
  providerToken?: string;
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
    display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr));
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

  /* Scene dialog loop header */
  .scene-dialog-head {
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
    margin-bottom: 10px; flex-wrap: wrap;
  }
  .scene-dialog-ctrls { display: flex; gap: 6px; flex-wrap: wrap; }

  /* ── LEXA Interactive Phrase & Scene Player ── */
  .lexa-player {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 28px; overflow: hidden; margin: 20px 0 28px;
  }
  .lexa-scene-tabs {
    display: flex; gap: 6px; padding: 14px 16px 0; flex-wrap: wrap;
  }
  .lexa-scene-tab {
    border: 1px solid var(--border); background: var(--surface-soft);
    color: var(--text-muted); border-radius: 999px; padding: 7px 14px;
    font-size: 13px; font-weight: 700; cursor: pointer;
    transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
  }
  .lexa-scene-tab.is-active {
    background: var(--text); color: var(--bg); border-color: var(--text);
  }
  .lexa-stage {
    position: relative; width: 100%; background: #0B0B0D;
    aspect-ratio: 16 / 9; overflow: hidden; margin-top: 12px;
  }
  .lexa-stage[data-orientation="portrait"] {
    max-width: 360px; aspect-ratio: 9 / 16; margin: 12px auto 0; border-radius: 20px;
  }
  .lexa-yt-mount, .lexa-yt-mount iframe {
    position: absolute; inset: 0; width: 100%; height: 100%; border: 0;
  }
  .lexa-facade {
    position: absolute; inset: 0; width: 100%; height: 100%;
    border: 0; padding: 0; background: #111113; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
  }
  .lexa-facade img {
    position: absolute; inset: 0; width: 100%; height: 100%;
    object-fit: cover; opacity: 0.72; transition: opacity 0.2s ease, transform 0.25s ease;
  }
  .lexa-facade:hover img { opacity: 0.86; transform: scale(1.02); }
  .lexa-facade-pill {
    position: relative; z-index: 2; display: inline-flex; align-items: center; gap: 8px;
    padding: 13px 24px; border-radius: 999px; background: #E62236; color: #FFFFFF;
    font-size: 15px; font-weight: 800; box-shadow: 0 12px 32px rgba(230,34,54,0.42);
  }
  .lexa-replay-overlay {
    position: absolute; inset: 0; z-index: 5; border: 0;
    background: rgba(11,11,13,0.72); color: #FFFFFF; cursor: pointer;
    font-size: 16px; font-weight: 800; display: flex; align-items: center; justify-content: center;
    backdrop-filter: blur(4px);
  }
  .lexa-player-fallback {
    position: absolute; inset: 0; z-index: 6; background: #16161A; color: #F5F5F7;
    padding: 20px; display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 12px; text-align: center;
  }
  .lexa-player-fallback p { margin: 0; font-size: 14px; color: #D1D1D6; max-width: 360px; }
  .lexa-fallback-actions { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }

  .lexa-sub-wrap {
    padding: 20px 20px 14px; border-top: 1px solid var(--border);
  }
  .lexa-sub-en {
    font-size: clamp(19px, 3vw, 24px); font-weight: 700; line-height: 1.55;
    color: var(--text); margin: 0; overflow-wrap: anywhere;
  }
  .lexa-sub-ja {
    margin: 8px 0 0; font-size: 15px; line-height: 1.6; color: var(--text-muted);
  }
  .lexa-sub-wrap.is-en-only .lexa-sub-ja { display: none; }
  .lexa-sub-wrap.is-hidden-subs .lexa-sub-en,
  .lexa-sub-wrap.is-hidden-subs .lexa-sub-ja { filter: blur(9px); user-select: none; }
  .lexa-tok {
    display: inline; border: 0; background: transparent; padding: 2px 3px; margin: 0 -1px;
    border-radius: 7px; font: inherit; color: inherit; cursor: pointer;
    transition: background-color 0.12s ease, color 0.12s ease;
  }
  .lexa-tok:hover { background: var(--surface-soft); }
  .lexa-tok.is-target { text-decoration: underline; text-decoration-color: rgba(230,34,54,0.45); text-underline-offset: 4px; }
  .lexa-tok.is-spoken { background: rgba(230,34,54,0.16); color: var(--accent); }
  .lexa-sub-hint { margin: 10px 0 0; font-size: 12px; color: var(--text-soft); }

  .lexa-ctrl-bar {
    display: flex; flex-wrap: wrap; align-items: center; gap: 8px;
    padding: 0 20px 16px;
  }
  .lexa-ctrl-pill {
    min-height: 40px; padding: 6px 14px; border-radius: 999px;
    border: 1px solid var(--border); background: var(--surface-soft);
    color: var(--text); font-size: 13px; font-weight: 700; cursor: pointer;
    transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
  }
  .lexa-ctrl-pill.is-active {
    background: var(--accent-soft); color: var(--accent); border-color: rgba(230,34,54,0.35);
  }
  .lexa-source-line {
    padding: 12px 20px; border-top: 1px solid var(--border);
    font-size: 12px; color: var(--text-soft);
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px;
  }
  .lexa-source-line a { color: var(--text-muted); font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
  .lexa-full-scene-link {
    display: inline-flex; align-items: center; gap: 6px; padding: 12px 20px 16px;
    font-size: 13.5px; font-weight: 700; color: var(--accent); text-decoration: none;
  }
  .lexa-full-scene-link:hover { text-decoration: underline; }

  /* ── Phrase / Scene Content Blocks ── */
  .lexa-article { max-width: 780px; margin: 0 auto; }
  .lexa-hero-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 28px; padding: clamp(22px, 4vw, 36px); margin-bottom: 16px;
  }
  .lexa-kicker { font-size: 12.5px; font-weight: 700; letter-spacing: 0.04em; color: var(--accent); margin-bottom: 8px; }
  .lexa-h1 {
    margin: 0; font-size: clamp(30px, 5vw, 46px); font-weight: 900;
    line-height: 1.15; letter-spacing: -0.03em; overflow-wrap: anywhere;
  }
  .lexa-meaning { margin: 10px 0 0; font-size: clamp(19px, 2.8vw, 24px); font-weight: 700; color: var(--text); }
  .lexa-summary { margin: 10px 0 0; font-size: 15px; line-height: 1.7; color: var(--text-muted); }
  .lexa-hero-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; }
  .lexa-save-btn.is-saved {
    background: #111113; color: #FFFFFF; border-color: #111113;
  }
  :root.dark .lexa-save-btn.is-saved { background: #F5F5F7; color: #111113; border-color: #F5F5F7; }

  .lexa-panel {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 24px; padding: clamp(20px, 3.5vw, 30px); margin: 18px 0;
  }
  .lexa-panel h2 { margin: 0 0 12px; font-size: 20px; font-weight: 800; letter-spacing: -0.02em; }
  .lexa-panel p { margin: 0; font-size: 15.5px; line-height: 1.8; color: var(--text-muted); }
  .lexa-panel .usage-note, .usage-contrast p { color: var(--text); font-size:16px; line-height:1.95; }
  .phrase-guide .exchange-line { display:flex; align-items:flex-start; gap:10px; margin:18px 0 10px; }
  .exchange-line b { display:grid; place-items:center; border-radius:50%; height:30px; flex:0 0 30px; font-size:13px; color:#fff; background:#343947; }
  .exchange-line > div { max-width:82%; padding:14px 18px 6px; background:var(--surface-soft); border-radius:3px 20px 20px; overflow-wrap:anywhere; }
  .exchange-line + .exchange-line { flex-direction:row-reverse; }
  .exchange-line + .exchange-line b { background:#bf1931; }
  .exchange-line + .exchange-line > div { border-radius:20px 3px 20px 20px; background:color-mix(in srgb,var(--accent) 8%,var(--surface)); }
  .exchange-line span { font-size:clamp(17px,2.4vw,20px); font-weight:700; line-height:1.45; }
  .exchange-line mark { color:inherit; background:transparent; text-decoration:underline 3px var(--accent); text-underline-offset:4px; }
  .phrase-guide .exchange-line p { margin-top:7px; font-size:15px; color:var(--text); }
  .exchange-line button { border:none; padding:0; background:none; color:var(--text-muted); cursor:pointer; min-height:40px; font-size:13px; }
  .phrase-guide small { color:var(--text-muted); }
  .usage-contrast { border-top:1px solid var(--border); padding-top:22px; margin-top:20px; }
  .usage-contrast a { display:inline-block; margin-top:12px; text-decoration:underline; text-underline-offset:4px; }
  .phrase-next { margin-top:34px; }
  .phrase-next h2 { font-size:20px; margin-bottom:14px; }
  .lexa-example-box {
    border-top: 1px solid var(--border); padding-top: 14px; margin-top: 14px;
  }
  .lexa-example-box:first-of-type { border-top: 0; padding-top: 0; margin-top: 0; }
  .lexa-example-en { font-size: 18px; font-weight: 700; color: var(--text); margin: 4px 0; }
  .lexa-choice {
    display: block; width: 100%; text-align: left; margin: 8px 0;
    padding: 13px 16px; border-radius: 16px; cursor: pointer;
    border: 1px solid var(--border-strong); background: var(--surface);
    font-size: 15px; font-weight: 600; transition: border-color 0.15s ease, background-color 0.15s ease;
  }
  .lexa-choice:hover:enabled { border-color: var(--accent); }
  .lexa-choice:disabled { cursor: default; opacity: 0.72; }
  .lexa-choice.is-correct:disabled { opacity: 1; border-color: #16a34a; background: rgba(22,163,74,0.12); color: var(--text); }
  .lexa-choice.is-wrong:disabled { opacity: 1; border-color: #E62236; background: rgba(230,34,54,0.1); }
  .lexa-quiz-result { display: block; margin-top: 14px; font-size: 16px; }
  .lexa-quiz-meta { font-size: 12.5px; font-weight: 700; letter-spacing: 0.06em; color: var(--text-muted); }
  .lexa-quiz-example { font-size: 19px; font-weight: 600; color: var(--text); margin: 8px 0 14px; }
  .lexa-quiz-missed { display: grid; gap: 8px; margin: 16px 0; }
  .lexa-quiz-missed a {
    display: flex; justify-content: space-between; gap: 12px; padding: 12px 16px;
    border-radius: 14px; border: 1px solid var(--border); background: var(--surface-soft);
    text-decoration: none; font-size: 14.5px;
  }
  .lexa-quiz-missed a:hover { border-color: var(--accent); }
  progress { width: 100%; height: 6px; margin: 8px 0 14px; accent-color: var(--accent); }

  /* ── Transcript rows on /scenes/* ── */
  .lexa-transcript { display: grid; gap: 8px; margin-top: 14px; }
  .lexa-transcript-row {
    display: grid; grid-template-columns: 52px minmax(0, 1fr); gap: 12px;
    padding: 14px 16px; border-radius: 18px; background: var(--surface);
    border: 1px solid var(--border); cursor: pointer; transition: border-color 0.15s ease;
  }
  .lexa-transcript-row:hover { border-color: var(--border-strong); }
  .lexa-transcript-row.is-playing { border-color: var(--accent); background: var(--accent-soft); }
  .lexa-transcript-time { font-size: 12.5px; font-weight: 700; color: var(--accent); padding-top: 3px; }
  .lexa-transcript-en { font-size: 16px; font-weight: 700; line-height: 1.5; }
  .lexa-transcript-ja { font-size: 13.5px; color: var(--text-muted); margin-top: 3px; }

  /* ── Hub Grid & Filter Bar ── */
  body:has(.video-library) .site-header-inner, .container.video-library { max-width: 1296px; }
  .library-head, .library-filters, .library-meta, .genre-strip, .library-search, #phrase-preview header { display: flex; align-items: center; gap: 12px; }
  .library-head { justify-content: space-between; margin: 6px 0 24px; }
  .library-head h1 { font-size: clamp(23px, 3vw, 32px); letter-spacing: -.045em; margin: 0; }
  .library-search { width: min(56%, 650px); border: 1px solid var(--border-strong); background: var(--surface); padding: 0 18px; border-radius: 30px; }
  .library-search:focus-within { outline: 2px solid var(--accent); }
  .library-search input { width: 100%; min-width: 0; background: none; border: 0; outline: none; height: 48px; font-size: 16px; color: inherit; }
  .library-filters { justify-content: space-between; position: relative; }
  .genre-strip { overflow: auto; gap: 8px; scrollbar-width: thin; }
  .genre-strip button, .library-options summary { font: inherit; font-size: 14px; font-weight: 650; white-space: nowrap; padding: 8px 15px; background: var(--surface); color: inherit; border-radius: 10px; border: 1px solid var(--border); cursor: pointer; }
  .genre-strip button[aria-pressed=true], .library-options[open] summary { background: var(--text); color: var(--bg); }
  .library-options > div { position: absolute; right: 0; top: 100%; z-index: 3; display: grid; gap: 14px; padding: 18px; box-shadow: 0 6px 32px #0002; background: var(--surface); border-radius: 14px; }
  .library-options select { font-size: 16px; padding: 10px; background: var(--bg); border: 1px solid var(--border); border-radius: 8px; color: inherit; }
  .library-meta { margin: 18px 0 12px; font-size: 13px; color: var(--text-muted); }
  #phrase-reset { color: var(--accent); background: none; border: none; cursor:pointer; font-weight: bold; }
  .video-grid { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 30px 18px; }
  .video-tile { display: block; text-decoration: none; color: var(--text); overflow-wrap: anywhere; }
  .video-cover { position: relative; background: #233849; color: white; aspect-ratio: 16/9; display: grid; place-items: center; border-radius: 13px; overflow: hidden; }
  .video-cover img { position: absolute; width: 100%; height: 100%; object-fit: cover; transition: transform .2s; }
  .video-tile:hover img { transform: scale(1.04); }
  .video-play, .video-time { position: absolute; bottom: 8px; background: #08090bc9; }
  .video-time { right: 8px; font: bold 12px/1.6 system-ui; padding: 0 6px; border-radius: 5px; }
  .video-play { left: 8px; width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; }
  .video-play::before { content:""; border: 6px solid transparent; border-left: 10px solid white; margin-left: 8px; }
  .video-tile:hover .video-play { background: var(--accent); }
  .video-tile strong { display:block; margin: 10px 0 3px; font-size: 21px; letter-spacing: -.025em; line-height: 1.25; }
  .tile-meaning { display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2; overflow:hidden; font-size:15px; }
  .video-tile small { display:block; margin-top:5px; color:var(--text-muted); font-size:12px; }
  .language-nav { display:flex; flex-wrap:wrap; gap:6px 14px; margin:0 0 20px; }
  .language-nav a { padding:9px 0; text-decoration:none; font-size:14px; font-weight:650; border-bottom:2px solid transparent; }
  .language-nav small { font-size:10px; font-weight:500; }
  .language-nav a:hover, .language-nav [aria-current] { border-color:var(--accent); }
  .localized-entry { max-width:760px; overflow-wrap:anywhere; }
  .localized-entry mark { background:none; color:inherit; border-bottom:3px solid var(--accent); }
  .localized-entry .lexa-panel p { line-height:1.8; margin-top:12px; }
  .browse-nav { display:flex; gap:4px; background:var(--surface); border:1px solid var(--border); padding:4px; border-radius:14px; margin:0 0 14px; }
  .browse-nav a { flex:1; text-align:center; text-decoration:none; border-radius:10px; font-size:clamp(11px,3vw,15px); padding:13px 0; font-weight:700; }
  .browse-nav a:last-child { flex:1.25; }
  .browse-nav a:hover, .browse-nav a[aria-current] { background:var(--text); color:var(--surface); }
  .phrase-browse h1 { font-size:clamp(24px,5vw,38px); margin:28px 0 12px; }
  .phrase-browse p { line-height:1.8; margin:0 0 20px; }
  .phrase-browse section { scroll-margin-top:90px; margin:30px 0; }
  .phrase-browse h2 { font-size:21px; margin:0 0 12px; }
  .phrase-browse small { font-size:14px; font-weight:500; }
  .browse-list { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr)); gap:1px; border:1px solid var(--border); background:var(--border); border-radius:16px; overflow:hidden; }
  .browse-list a { position:relative; padding:16px 36px 16px 18px; background:var(--surface); text-decoration:none; overflow-wrap:anywhere; }
  .browse-list a::after { content:"›"; position:absolute; right:16px; top:50%; transform:translateY(-50%); color:var(--accent); font-size:24px; }
  .browse-list a:hover strong { text-decoration:underline; text-decoration-color:var(--accent); text-underline-offset:4px; }
  .browse-list a:focus-visible { outline-offset:-3px; }
  .browse-list span { display:block; margin-top:5px; font-size:14px; line-height:1.6; }
  .phrase-browse [hidden] { display:none; }
  #reverse-search input { width:100%; border:1px solid var(--border); color:inherit; background:var(--surface); padding:15px; border-radius:12px; font-size:16px; margin-bottom:12px; }
  #reverse-search button { cursor:pointer; color:inherit; }
  #reverse-search p { margin-top:12px; }
  .finder-tabs { display:flex; gap:24px; border-bottom:1px solid var(--border); margin:0 0 14px; }
  .finder-tabs button, #preview-save, #finder-help button { background:none; font:inherit; font-weight:650; font-size:14px; color:inherit; border:0; min-height:44px; cursor:pointer; padding:0 3px; }
  .finder-tabs button { border-bottom:3px solid transparent; }
  .finder-tabs [aria-pressed=true] { border-color:var(--accent); }
  .finder-tabs span { font-variant-numeric:tabular-nums; margin-left:4px; }
  #preview-save { margin:0 16px; background:var(--surface-soft); border-radius:22px; padding:0 16px; }
  #preview-save[aria-pressed=true] { background:var(--text); color:var(--surface); }
  #finder-help { background:var(--surface-soft); border-radius:16px; padding:20px; font-size:15px; margin-bottom:16px; }
  #finder-help button { padding:0 12px; text-decoration:underline; }
  #finder-articles { margin:28px 0; }
  #finder-help::first-line { font-weight:600; }
  #finder-help button:first-of-type { display:block; }
  #finder-articles h2 { font-size:16px; }
  #finder-articles a { display:block; padding:10px 0; border-bottom:1px solid var(--border); }
  .video-grid.searching { grid-template-columns:1fr; gap:0; }
  .searching .video-tile { display:grid; grid-template-columns:clamp(100px,30%,212px) 1fr; column-gap:14px; padding:16px 0; border-bottom:1px solid var(--border); align-items:start; }
  .searching .video-cover { grid-row:1 / span 4; }
  .searching .video-tile strong { margin:0 0 3px; }
  .searching .video-tile small { font-size:12px; }
  .match-line { font-size:14px; line-height:1.55; margin:5px 0; }
  .library-filters .genre-strip button,.library-filters .library-options summary { min-height:44px; display:flex; align-items:center; }
  #preview-title { overflow-wrap:anywhere; }
  #phrase-more { display:flex; margin:30px auto; }
  #phrase-preview { border: none; width: min(680px,96vw); max-height: 94dvh; background: var(--surface); color: var(--text); padding: 0; border-radius: 18px; overscroll-behavior: contain; }
  #phrase-preview::backdrop { background: #080d18b8; }
  body:has(#phrase-preview[open]) { overflow:hidden; }
  #phrase-preview header { position:sticky; top:0; z-index:5; background: var(--surface); padding: 12px 16px; }
  #preview-title { overflow-wrap:anywhere; min-width:0; font-size:20px; margin-right:auto; }
  #preview-link { font-size:14px; white-space:nowrap; }
  #phrase-preview header button { background: var(--surface-soft); color:inherit; border:0; border-radius:50%; font-size:24px; min-width:38px; height:38px; cursor:pointer; }
  #phrase-preview .lexa-player { margin:0; border:0; border-radius:0; }
  #phrase-preview .lexa-stage { max-height:54dvh; }
  [data-preview-message]:not(:empty) { display:block; padding:6px 16px; font-size:13px; }
  #preview-content > p { padding:24px; }
  @media(max-width:980px){ .video-grid {grid-template-columns:repeat(3,minmax(0,1fr));} }
  @media(max-width:720px){
    body:has(.video-library) .site-header-inner { flex-wrap: wrap; gap: 8px; }
    body:has(.video-library) .header-nav { order: 3; width: 100%; gap: 16px; font-size: 13px; }
    body:has(.video-library) .header-nav a:nth-child(2) { display: inline; }
    .video-tile small span { white-space: nowrap; }
    .container.video-library { padding:0 14px; }
    .library-head { align-items:stretch; flex-direction:column; margin:0 0 14px; }
    .library-search { width:100%; padding:0 12px; }
    .video-grid {grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 12px;}
    .video-tile strong {font-size:18px;}
    .video-tile small {font-size:11px; color:var(--text);}
    .library-options summary {list-style:none;}
    .tile-meaning {font-size:14px;}
    .video-cover {border-radius:9px;}
    .video-play {width:24px;height:24px;}
    .genre-strip button, .library-options summary {padding:7px 10px;font-size:13px;}
  }
  .lexa-finder {
    display: flex; flex-wrap: wrap; gap: 10px; align-items: center;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 22px; padding: 14px 16px; margin: 20px 0;
  }
  .lexa-finder input[type="search"] {
    flex: 1 1 220px; min-width: 0; border: 1px solid var(--border);
    background: var(--surface-soft); color: var(--text); border-radius: 999px;
    padding: 10px 16px; font-size: 15px; outline: none;
  }
  .lexa-finder select {
    border: 1px solid var(--border); background: var(--surface-soft); color: var(--text);
    border-radius: 999px; padding: 9px 14px; font-size: 13.5px; font-weight: 600;
  }
  .lexa-finder label { display: inline-flex; align-items: center; gap: 6px; font-size: 13.5px; font-weight: 600; color: var(--text-muted); }
  .lexa-chip-row { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0; }
  .lexa-chip-link {
    display: inline-flex; align-items: center; gap: 5px; padding: 8px 14px;
    border-radius: 999px; background: var(--surface); border: 1px solid var(--border);
    font-size: 13px; font-weight: 700; text-decoration: none;
  }
  .lexa-chip-link:hover { border-color: var(--accent); color: var(--accent); }
  .lexa-card-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 12px;
  }
  .lexa-phrase-card {
    display: flex; flex-direction: column; justify-content: space-between;
    padding: 18px 20px; border-radius: 22px; background: var(--surface);
    border: 1px solid var(--border); text-decoration: none;
    transition: border-color 0.15s ease, transform 0.15s ease;
  }
  .lexa-phrase-card:hover { border-color: var(--accent); transform: translateY(-1px); }
  .lexa-phrase-card small { font-size: 11.5px; font-weight: 700; color: var(--text-soft); }
  .lexa-phrase-card strong { display: block; margin-top: 6px; font-size: 18px; font-weight: 800; line-height: 1.3; }
  .lexa-phrase-card span { display: block; margin-top: 4px; font-size: 13.5px; color: var(--text-muted); }

  /* ── Handoff Card ── */
  .lexa-handoff {
    display: flex; flex-wrap: wrap; align-items: center; gap: 18px;
    background: #111113; color: #FFFFFF; border-radius: 28px;
    padding: clamp(20px, 4vw, 30px); margin: 28px 0;
  }
  :root.dark .lexa-handoff { background: #16161A; border: 1px solid rgba(255,255,255,0.1); }
  .lexa-handoff img { border-radius: 12px; background: #FFFFFF; padding: 6px; flex-shrink: 0; }
  .lexa-handoff-copy { flex: 1 1 220px; }
  .lexa-handoff-copy strong { display: block; font-size: 18px; font-weight: 800; }
  .lexa-handoff-copy p { margin: 6px 0 0; font-size: 13.5px; color: rgba(255,255,255,0.72); line-height: 1.6; }
  .lexa-handoff-actions { display: flex; flex-direction: column; gap: 8px; min-width: 210px; }
  @media (max-width: 640px) {
    .lexa-handoff img { display: none; }
    .lexa-handoff-actions { width: 100%; }
  }

  /* ── Word Bottom Sheet Dialog ── */
  .lexa-word-sheet {
    border: 1px solid var(--border); background: var(--surface); color: var(--text);
    border-radius: 26px; padding: 22px; width: min(440px, calc(100vw - 24px));
    margin: auto auto 20px;
  }
  .lexa-word-sheet::backdrop { background: rgba(11,11,13,0.48); backdrop-filter: blur(5px); }
  .lexa-ws-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
  .lexa-ws-title-group strong { display: block; font-size: 24px; font-weight: 900; line-height: 1.2; }
  .lexa-ws-meta { display: inline-block; margin-top: 4px; font-size: 12px; font-weight: 700; color: var(--text-muted); }
  .lexa-ws-gloss { margin: 14px 0 18px; font-size: 16px; font-weight: 600; line-height: 1.6; }
  .lexa-ws-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .lexa-ws-link {
    display: block; margin-top: 14px; text-align: center; font-size: 13.5px;
    font-weight: 700; color: var(--accent); text-decoration: none;
  }
  .lexa-icon-close {
    width: 34px; height: 34px; border-radius: 999px; border: 0;
    background: var(--surface-soft); color: var(--text-muted); font-size: 18px;
    font-weight: 700; cursor: pointer; flex-shrink: 0;
  }

  /* ── Persistent Floating Saved Review Tray ── */
  .lexa-tray {
    position: fixed; left: 12px; right: 12px; bottom: max(12px, env(safe-area-inset-bottom));
    z-index: 60; max-width: 560px; margin: 0 auto;
    border-radius: 24px; border: 1px solid rgba(255,255,255,0.14);
    background: rgba(17,17,19,0.92); color: #FFFFFF;
    backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
    box-shadow: 0 20px 50px rgba(0,0,0,0.34);
  }
  .lexa-tray-bar {
    display: flex; align-items: center; justify-content: space-between; gap: 8px;
    padding: 8px 10px 8px 14px;
  }
  .lexa-tray-toggle {
    display: flex; align-items: center; gap: 8px; border: 0; background: transparent;
    color: inherit; cursor: pointer; text-align: left; flex: 1; min-width: 0;
  }
  .lexa-tray-dot { width: 8px; height: 8px; border-radius: 999px; background: #E62236; flex-shrink: 0; }
  .lexa-tray-toggle strong { font-size: 13.5px; white-space: nowrap; }
  .lexa-tray-hint { font-size: 12px; color: rgba(255,255,255,0.68); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .lexa-tray-cta {
    padding: 8px 14px; border-radius: 999px; background: #E62236; color: #FFFFFF;
    font-size: 12.5px; font-weight: 800; text-decoration: none; white-space: nowrap;
  }
  .lexa-tray-drawer {
    padding: 14px 16px 16px; border-top: 1px solid rgba(255,255,255,0.12);
    max-height: 60vh; overflow-y: auto;
  }
  .lexa-tray-drawer-head { display: flex; justify-content: space-between; gap: 10px; }
  .lexa-tray-drawer-head strong { font-size: 15px; }
  .lexa-tray-drawer-head p { margin: 4px 0 0; font-size: 12.5px; color: rgba(255,255,255,0.7); }
  .lexa-tray-items { display: grid; gap: 6px; margin: 12px 0; }
  .lexa-tray-item {
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
    padding: 8px 12px; border-radius: 12px; background: rgba(255,255,255,0.08);
  }
  .lexa-tray-item a, .lexa-tray-item strong { font-size: 13.5px; font-weight: 700; color: #FFFFFF; text-decoration: none; }
  .lexa-tray-item span { display: block; font-size: 12px; color: rgba(255,255,255,0.72); }
  .lexa-tray-rm { border: 0; background: transparent; color: rgba(255,255,255,0.6); font-size: 16px; cursor: pointer; padding: 4px 8px; }
  .lexa-tray-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .lexa-tray-actions .btn-secondary { background: rgba(255,255,255,0.12); color: #FFFFFF; }
  @media (max-width: 520px) { .lexa-tray-hint { display: none; } .lexa-tray-actions { grid-template-columns: 1fr; } }

  /* ── Sense Cards & 6-Axis Usage Chips ── */
  .lexa-sense-list { display: grid; gap: 16px; margin-top: 16px; }
  .lexa-sense-card {
    padding: 18px 20px; border-radius: 20px; background: var(--surface-soft);
    border: 1px solid var(--border);
  }
  .lexa-sense-card.is-primary { border-color: rgba(230, 34, 54, 0.28); }
  .lexa-sense-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px; }
  .lexa-sense-role { font-size: 12px; font-weight: 800; color: var(--accent); letter-spacing: 0.02em; }
  .lexa-sense-gloss { margin: 4px 0 0; font-size: 18px; font-weight: 800; line-height: 1.35; }
  .lexa-sense-id { font-size: 11px; font-weight: 600; color: var(--text-soft); font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
  .lexa-sense-note { margin: 8px 0 0; font-size: 14px; color: var(--text-muted); line-height: 1.65; }
  .lexa-sense-card .lexa-player { margin: 14px 0 0; }
  .lexa-usage-row { display: flex; flex-wrap: wrap; gap: 6px; margin: 10px 0 0; }
  .lexa-usage-chip {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 3px 10px; border-radius: 999px;
    font-size: 11.5px; font-weight: 700;
    background: var(--surface); border: 1px solid var(--border); color: var(--text-muted);
  }
  .lexa-usage-chip.is-goal-active { background: rgba(22, 163, 74, 0.1); border-color: rgba(22, 163, 74, 0.25); color: #15803D; }
  :root.dark .lexa-usage-chip.is-goal-active { color: #4ADE80; }
  .lexa-usage-chip.is-goal-receptive { background: rgba(230, 34, 54, 0.09); border-color: rgba(230, 34, 54, 0.24); color: var(--accent); }
  .lexa-usage-chip.is-tone-ironic { background: rgba(217, 119, 6, 0.11); border-color: rgba(217, 119, 6, 0.28); color: #B45309; }
  :root.dark .lexa-usage-chip.is-tone-ironic { color: #FBBF24; }
  .lexa-crafted-box {
    margin-top: 12px; padding: 14px 16px; border-radius: 16px;
    background: var(--surface); border: 1px dashed var(--border-strong);
  }
  .lexa-crafted-badge {
    display: inline-block; padding: 2px 8px; border-radius: 999px;
    font-size: 11px; font-weight: 700; background: var(--surface-soft); color: var(--text-muted);
  }
  .lexa-crafted-box .lexa-example-en { margin: 8px 0 4px; font-size: 15.5px; font-weight: 700; }
  .lexa-crafted-box p:last-child { margin: 0; font-size: 13.5px; color: var(--text-muted); }
  .lexa-topic-kind-badge {
    display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 999px;
    font-size: 11.5px; font-weight: 800; letter-spacing: 0.02em;
    background: var(--accent-soft); color: var(--accent);
  }

  /* ── LEXA English Lab Editorial Blocks ── */
  @media (max-width: 900px) {
    body:has(.issue-heading, [data-lexa-article]) .header-nav .hide-xs,
    body:has(.issue-heading, [data-lexa-article]) .header-cta { display: none; }
  }
  @media (max-width: 535px) {
    body:has(.issue-heading, [data-lexa-article]) .site-header-inner { flex-wrap: wrap; gap: 8px; }
    body:has(.issue-heading, [data-lexa-article]) .header-nav { order: 3; width: 100%; font-size: 13px; }
  }
  .issue-heading, .issue-heading nav, .issue-more {
    display: flex; align-items: baseline; flex-wrap: wrap; gap: 12px 24px;
  }
  .issue-heading { justify-content: space-between; margin-top: 28px; padding-bottom: 14px; border-bottom: 3px solid; }
  .issue-heading h1 { margin: 0; font-size: clamp(23px, 4vw, 36px); letter-spacing: -.045em; }
  .issue-heading nav, .issue-more { font-size: 14px; }
  .issue-heading a, .issue-more a, .issue-story { color: inherit; text-decoration: none; }
  .issue-heading a:hover, .issue-more a:hover, .issue-story:hover h2 { text-decoration: underline; text-underline-offset: .2em; }
  .issue-more { margin: 28px 0; }
  .issue-story {
    display: grid; grid-template-columns: 34% 1fr; align-items: center; gap: 4%;
    padding: 34px 0; border-bottom: 1px solid var(--border); scroll-margin-top: 90px;
  }
  .issue-feature { grid-template-columns: 55% 1fr; border-color: currentColor; }
  .issue-story h2, .issue-heading h1, .lexa-article .lab-h1, .lexa-article .lexa-panel h2 {
    font-family: "Hiragino Mincho ProN", "Yu Mincho", serif; text-wrap: pretty; line-break: strict;
  }
  .issue-story h2 { margin: 9px 0; font-size: clamp(21px, 2.4vw, 27px); line-height: 1.5; }
  .issue-feature h2 { font-size: clamp(26px, 3vw, 36px); line-height: 1.4; }
  .issue-story p { margin: 0; line-height: 1.85; font-size: 15px; }
  .issue-story small { font-weight: 700; color: var(--accent); }
  .issue-photo { margin: 0; }
  .issue-photo img { display: block; width: 100%; height: auto; }
  .issue-photo figcaption { text-align: right; font-size: 12px; margin-top: 6px; color: var(--text-muted); }
  .issue-quote { overflow-wrap: anywhere; font: italic 700 clamp(28px, 3.6vw, 46px)/1.05 Georgia, serif; }
  @media (max-width: 720px) {
    .issue-story { grid-template-columns: 1fr; gap: 16px; padding: 24px 0; }
  }
  [data-lexa-article] .lexa-article {
    --text-muted: var(--text);
    --text-soft: var(--text);
  }
  .study-term { color: #ac2818; background: transparent; font-weight: 700; }
  .dark .study-term { color: #ffb19b; }
  .lab-bubble:nth-child(even) .study-term { color: #ffdb83; }
  .lab-dialogue { display: flex; flex-direction: column; gap: 14px; margin: 20px 0; }
  .lab-bubble {
    position: relative; align-self: flex-start; max-width: 88%;
    background: #eef0f3; color: #111318; padding: 13px 18px; border-radius: 19px 19px 19px 4px;
    font-size: 15px; line-height: 1.55; overflow-wrap: anywhere;
  }
  .dark .lab-bubble { background: #32343b; color: #fff; }
  .lab-bubble:nth-child(even) {
    align-self: flex-end; background: #193e60; color: white; border-radius: 19px 19px 4px;
  }
  .lab-bubble::before {
    content: ""; position: absolute; left: -6px; bottom: 0; width: 14px; height: 14px;
    background: inherit; clip-path: polygon(0 100%, 100% 0, 100% 100%);
  }
  .lab-bubble:nth-child(even)::before { left: auto; right: -6px; transform: scaleX(-1); }
  .lab-bubble b { display: block; font: bold clamp(19px, 3vw, 24px)/1.3 Georgia, serif; margin-bottom: 4px; }
  [data-lexa-article="english-humor-patterns"] :is(.lab-h1, .journal-scene h3) { text-wrap: balance; }
  .journal-scene { border-top: 1px solid var(--border); padding: 30px 0 18px; scroll-margin-top: 100px; }
  .journal-scene h3 { margin: 0; display: flex; gap: 16px; line-height: 1.5; }
  .journal-scene h3 span { color: var(--accent); font: italic bold 30px/1 Georgia, serif; }
  .journal-scene .lab-bubble small { display: block; margin-bottom: 4px; font-weight: bold; }
  .journal-scene .lab-bubble:has(small):nth-child(4) { background: #7c3421; }
  .journal-scene > .lexa-save-btn { display: block; margin-left: auto; }
  .lab-scene { padding: 22px 0 30px; border-bottom: 1px solid var(--border); }
  .lab-scene h3 { margin: 0; font-size: 18px; }
  .journal-app { border-top: 2px solid; margin-top: 44px; padding: 24px 0; line-height: 1.8; }
  .journal-next a { display: block; border-top: 1px solid var(--border); padding: 15px 0; text-decoration: none; }
  .journal-next b { display: block; font: bold 22px/1.5 Georgia, serif; }
  .journal-next b::after { content: " ↗"; font-size: 15px; }
  .journal-next a:hover b { text-decoration: underline; }
  .journal-app { display: flow-root; }
  .journal-app img { float: right; margin: 0 0 12px 24px; }
  @media (max-width: 560px) {
    .journal-app img { float: none; display: block; margin: 0 0 16px; }
  }
  .journal-app strong { font-size: 20px; }
  .journal-app p { margin: 5px 0 12px; }
  .journal-app a { display: inline-block; margin-right: 20px; font-weight: 700; font-size: 14px; }
  .lab-h1 { font-size: clamp(26px, 4.2vw, 38px) !important; line-height: 1.25 !important; letter-spacing: -0.02em; }
  .lab-byline {
    display: flex; flex-wrap: wrap; gap: 6px 18px; margin-top: 14px;
    font-size: 12.5px; font-weight: 600; color: var(--text-muted);
  }
  [data-lexa-article] .lexa-article { max-width: 720px; }
  [data-lexa-article] .lexa-hero-card, [data-lexa-article] .lexa-panel,
  [data-lexa-article] .lab-pattern-card, [data-lexa-article] .lab-compare-card {
    border: 0; border-radius: 0; box-shadow: none; padding: 0; margin: 32px 0; background: transparent;
    scroll-margin-top: 90px;
  }
  [data-lexa-article] .lab-pattern-card, [data-lexa-article] .lab-compare-card {
    border-top: 1px solid var(--border); margin: 0; padding: 24px 0 10px;
  }
  [data-lexa-article] .lexa-crafted-box {
    background: transparent; border: 0; border-left: 2px solid var(--accent);
    border-radius: 0; padding: 0 0 0 18px; margin: 18px 0;
  }
  [data-lexa-article] .lexa-panel .lab-prose-p, .lab-lead-answer p {
    margin: 1em 0; font-size: 17px; line-height: 2; color: inherit; font-weight: 400;
  }
  .lab-toc { padding: 14px 0; border-block: 1px solid var(--border); }
  .lab-toc summary { cursor: pointer; font-weight: bold; }
  .lab-toc ol { margin: 8px 0 0; padding-left: 20px; display: grid; gap: 6px; }
  .lab-toc a { text-decoration: none; font-size: 14px; font-weight: 600; color: var(--text-muted); }
  .lab-toc a:hover { color: var(--accent); }
  .lab-prose-p { margin: 12px 0 0; font-size: 15.5px; line-height: 1.82; }
  .lab-callout {
    margin-top: 16px; padding: 14px 18px; border-radius: 16px;
    border: 1px solid var(--border); background: var(--surface-soft);
  }
  .lab-callout.is-caution { border-color: rgba(217, 119, 6, 0.3); background: rgba(217, 119, 6, 0.07); }
  .lab-callout strong { display: block; font-size: 13.5px; font-weight: 800; }
  .lab-callout p { margin: 4px 0 0; font-size: 14px; color: var(--text-muted); line-height: 1.65; }
  .expression-guide { scroll-margin-top: 100px; }
  .expression-table { width: 100%; table-layout: fixed; border-collapse: collapse; font-size: 15px; line-height: 1.65; overflow-wrap: anywhere; }
  .expression-table caption { margin: 24px 0 10px; text-align: left; font-weight: 750; font-size: 18px; }
  .expression-table th, .expression-table td { padding: 13px 8px; border-bottom: 1px solid var(--border); text-align: left; vertical-align: top; }
  .expression-table thead th { font-size: 13px; background: var(--border); padding-block: 6px; }
  .expression-table th:first-child { width: 34%; }
  .expression-table tbody th { font-weight: 500; font-size: 14px; }
  .expression-table a { color: inherit; text-decoration: underline; text-underline-offset: 4px; }
  .expression-table strong { display: block; line-height: 1.4; margin-bottom: 4px; font-size: 17px; }
  .lab-table-wrap { overflow-x: auto; margin-top: 14px; }
  .lab-table { width: 100%; border-collapse: collapse; min-width: 560px; font-size: 14px; }
  .lab-table th, .lab-table td { text-align: left; padding: 12px; border-bottom: 1px solid var(--border); vertical-align: top; }
  .lab-table th { font-size: 12px; font-weight: 800; color: var(--text-soft); white-space: nowrap; }
  .lab-prompt-box {
    margin-top: 14px; padding: 14px 18px; border-radius: 16px;
    background: var(--surface-soft); border: 1px solid var(--border);
  }
  .lab-compare-list, .lab-pattern-list { display: grid; gap: 14px; margin-top: 16px; }
  .lab-compare-card, .lab-pattern-card {
    padding: 18px 20px; border-radius: 20px; background: var(--surface-soft);
    border: 1px solid var(--border);
  }
  .lab-compare-head { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 10px; }
  .lab-compare-term { font-size: 19px; font-weight: 800; }
  .lab-term-link { color: var(--accent); text-decoration: none; font-weight: 800; }
  .lab-term-link:hover { text-decoration: underline; }
  .lab-compare-meta { font-size: 12.5px; font-weight: 700; color: var(--text-soft); margin-top: 2px; }
  .lab-compare-reply { margin: 10px 0 0; padding: 10px 14px; border-radius: 12px; background: var(--surface); font-size: 14.5px; }
  .lexa-save-btn.is-compact { padding: 6px 12px; font-size: 12.5px; border-radius: 999px; white-space: nowrap; }
  .lab-stat-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px; margin-top: 14px; }
  .lab-stat { padding: 14px; border-radius: 16px; background: var(--surface-soft); border: 1px solid var(--border); text-align: center; }
  .lab-stat strong { display: block; font-size: 24px; font-weight: 900; color: var(--accent); }
  .lab-stat span { display: block; font-size: 12px; font-weight: 700; color: var(--text-muted); margin-top: 2px; }
  .lab-bars { display: grid; gap: 10px; }
  .lab-bar-row { display: grid; grid-template-columns: minmax(110px, 180px) 1fr 68px; gap: 10px; align-items: center; }
  .lab-bar-label strong { display: block; font-size: 13px; }
  .lab-bar-label span { display: block; font-size: 11px; color: var(--text-soft); }
  .lab-bar-track { height: 12px; border-radius: 999px; background: var(--surface-soft); overflow: hidden; }
  .lab-bar-fill { height: 100%; border-radius: 999px; background: var(--accent); }
  .lab-bar-value { font-size: 13px; font-weight: 800; text-align: right; color: var(--text); }
  .lab-card-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: 14px; }
  .lab-article-card {
    display: flex; flex-direction: column; gap: 8px; padding: 20px; border-radius: 22px;
    background: var(--surface); border: 1px solid var(--border); text-decoration: none;
    transition: border-color 0.15s ease, transform 0.15s ease;
  }
  .lab-article-card:hover { border-color: var(--accent); transform: translateY(-1px); }
  .lab-card-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font-size: 12px; font-weight: 700; color: var(--text-soft); }
  .lab-article-card h3 { margin: 0; font-size: 17px; font-weight: 800; line-height: 1.4; }
  .lab-article-card p { margin: 0; font-size: 13.5px; color: var(--text-muted); line-height: 1.6; }
  .lab-article-card small { font-size: 12px; font-weight: 600; color: var(--text-soft); margin-top: auto; }
  .lab-sources ul { margin: 10px 0 0; padding-left: 18px; display: grid; gap: 6px; font-size: 13.5px; color: var(--text-muted); }
  .lab-sources a { color: var(--accent); text-decoration: none; font-weight: 600; }
  .lab-quiz-qcard { padding: 16px; border-radius: 16px; background: var(--surface-soft); border: 1px solid var(--border); }
  .lab-quiz-options { display: grid; gap: 8px; margin-top: 12px; }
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
  const dictionaryRoot = options.canonicalUrl.match(/\/phrases\/([a-z]{2}-[a-z]{2})(?:\/|$)/)?.[1] ?? (ja ? "en-ja" : "ja-en");
  const phrasesLabel = ja ? "フレーズ辞書" : "Phrases";
  const labLabel = ja ? "リアル英語" : "Real English";
  const tryLabel = ja ? "30秒体験" : "Try";
  const decksLabel = ja ? "みんなの単語帳" : "Decks";
  const guidesLabel = ja ? "ガイド" : "Guides";
  const appStoreLabel = ja ? "App Store" : "Get LEXA";
  const headerCtaUrl = appStoreCampaignUrl(
    `web_header_${options.uiLocale}`,
    APP_STORE_URL,
    options.providerToken,
  );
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
        <a href="/phrases/${dictionaryRoot}">${phrasesLabel}</a>
        <a href="/phrases/en-ja/articles" class="hide-xs">${labLabel}</a>
        <a href="/${options.uiLocale}/try/" class="hide-xs">${tryLabel}</a>
        <a href="/decks">${decksLabel}</a>
        <a href="/${options.uiLocale}/guides/" class="hide-xs">${guidesLabel}</a>
      </nav>
      <div class="header-actions">
        ${options.bodyClass === "learn" ? "" : /\/(phrases|scenes)(\/|$)/.test(options.canonicalUrl) ? '<a href="/phrases" class="header-pill-btn">言語・教材</a>' : `<button type="button" id="lexa-locale-toggle" class="header-pill-btn" data-next-locale="${otherLocale}">${otherLocaleLabel}</button>`}
        <button type="button" id="lexa-theme-toggle" class="header-pill-btn" aria-label="Toggle theme">Dark</button>
        <a href="${escapeHtml(headerCtaUrl)}" class="header-cta">${appStoreLabel}</a>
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
        <a href="/phrases/${dictionaryRoot}">${phrasesLabel}</a>
        <a href="/phrases/en-ja/articles">${labLabel}</a>
        <a href="/scenes/en-ja">${ja ? "動画シーン" : "Scenes"}</a>
        <a href="/${options.uiLocale}/try/">${tryLabel}</a>
        <a href="/decks">${decksLabel}</a>
        <a href="/${options.uiLocale}/guides/">${guidesLabel}</a>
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
