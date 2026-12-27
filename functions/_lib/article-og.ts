import { getArticleBySlug } from "./articles-data.ts";
import { LAB_ARTICLE_TYPE_LABELS, LAB_CATEGORY_META, type LabArticle } from "./articles-types.ts";
import { escapeHtml } from "./html.ts";

export function ogFallbackUrl(origin: string): string {
  return `${origin.replace(/\/+$/, "")}/assets/og-shared-deck.png`;
}

export function truncateChars(text: string, max: number): string {
  const chars = [...text.replace(/\s+/g, " ").trim()];
  return chars.length <= max ? chars.join("") : `${chars.slice(0, max - 1).join("")}…`;
}

export function uniqueChars(value: string): string {
  return Array.from(new Set([...value])).join("");
}

export function resolveArticleForOg(pair: string, rawSlug: string): LabArticle | null {
  if ((pair || "").toLowerCase() !== "en-ja") return null;
  const slug = (rawSlug || "").replace(/\.png$/i, "");
  return getArticleBySlug(slug) ?? null;
}

export function buildArticleOgMarkup(article: LabArticle): { html: string; textForFont: string } {
  const catMeta = LAB_CATEGORY_META[article.category];
  const typeLabel = LAB_ARTICLE_TYPE_LABELS[article.articleType];
  const titleText = truncateChars(article.title, 48);
  const terms = (article.featuredTerms || []).slice(0, 3).map((t) => truncateChars(t, 24));
  const textForFont = uniqueChars(
    `LEXA ENGLISH LAB lexa-learn.com 教科書の外にある英語 ${catMeta.ja} ${typeLabel} ${titleText} ${terms.join(" ")}`,
  );

  const termChips = terms
    .map(
      (term) =>
        `<div style="display:flex;padding:10px 20px;border-radius:999px;background:#FFFFFF;border:2px solid #E5E5EA;font-size:22px;font-weight:700;color:#111113;">${escapeHtml(term)}</div>`,
    )
    .join("");

  const html = `<div style="display:flex;flex-direction:column;justify-content:space-between;width:1200px;height:630px;padding:60px 68px;background:#F5F5F7;font-family:'Noto Sans JP',sans-serif;color:#111113;">
    <div style="display:flex;align-items:center;justify-content:space-between;">
      <div style="display:flex;align-items:center;gap:14px;">
        <div style="display:flex;width:14px;height:14px;border-radius:999px;background:#E62236;"></div>
        <div style="display:flex;font-size:24px;font-weight:700;letter-spacing:0.06em;color:#111113;">LEXA ENGLISH LAB</div>
      </div>
      <div style="display:flex;padding:8px 20px;border-radius:999px;background:#E62236;color:#FFFFFF;font-size:20px;font-weight:700;">${escapeHtml(catMeta.ja)}</div>
    </div>
    <div style="display:flex;flex-direction:column;gap:22px;">
      <div style="display:flex;font-size:22px;font-weight:700;color:#6E6E73;">${escapeHtml(typeLabel)} · 教科書の外にある英語</div>
      <div style="display:flex;font-size:48px;font-weight:700;line-height:1.25;color:#111113;">${escapeHtml(titleText)}</div>
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;">
      <div style="display:flex;gap:12px;">${termChips}</div>
      <div style="display:flex;font-size:22px;font-weight:700;color:#6E6E73;">lexa-learn.com</div>
    </div>
  </div>`;

  return { html, textForFont };
}
