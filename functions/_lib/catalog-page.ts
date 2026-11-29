import { escapeHtml, renderPageShell } from "./html.ts";
import {
  APP_STORE_URL,
  type DeckSummary,
  languageLabel,
  POPULAR_LANGUAGE_PAIRS,
  SITE_URL,
} from "./shared-decks.ts";

export interface CatalogPageOptions {
  decks: DeckSummary[];
  nextCursor: string | null;
  learning: string | null;
  native: string | null;
  query: string | null;
  uiLocale: "ja" | "en";
  siteUrl?: string;
}

export function renderCatalogPage(options: CatalogPageOptions): string {
  const { decks, nextCursor, learning, native, query, uiLocale } = options;
  const ja = uiLocale === "ja";
  const siteUrl = (options.siteUrl || SITE_URL).replace(/\/+$/, "");

  const hasPair = Boolean(learning && native);
  const pairSlug = hasPair ? `${learning}-${native}` : null;
  const learningName = learning ? languageLabel(learning, uiLocale) : null;
  const nativeName = native ? languageLabel(native, uiLocale) : null;

  const basePath = pairSlug ? `/decks/${pairSlug}` : "/decks";
  const canonicalUrl = `${siteUrl}${basePath}`;
  const isSearch = Boolean(query && query.trim().length > 0);
  const robots = isSearch ? "noindex, follow" : "index, follow";

  const title = hasPair
    ? ja
      ? `${learningName}×${nativeName}の共有単語帳一覧｜LEXA みんなの単語帳`
      : `${learningName} (${nativeName}) Shared Vocabulary Decks | LEXA`
    : ja
      ? "みんなの単語帳 — 共有デッキ一覧｜LEXA"
      : "Everyone's Decks — Shared Vocabulary Decks | LEXA";

  const description = hasPair
    ? ja
      ? `LEXAユーザーが公開した${learningName}×${nativeName}の単語帳をブラウザで全単語プレビュー。赤シート暗記・発音再生に対応し、ワンタップでLEXAアプリに取り込めます。`
      : `Browse community ${learningName} vocabulary decks for ${nativeName} speakers. Preview every word online with flashcards and audio, or import into LEXA in one tap.`
    : ja
      ? "LEXAユーザーが公開した英語・韓国語・日本語・ドイツ語・スペイン語・ロシア語の単語帳をWeb上で閲覧・検索。全単語プレビューと赤シート学習に対応。"
      : "Explore community vocabulary decks for Japanese, English, Korean, Spanish, German, and Russian. Study every word online or open in LEXA.";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "LEXA", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: ja ? "みんなの単語帳" : "Everyone's Decks", item: `${siteUrl}/decks` },
        ...(hasPair
          ? [{ "@type": "ListItem", position: 3, name: `${learningName} × ${nativeName}`, item: canonicalUrl }]
          : []),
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

  const pairPillsHtml = [
    `<a href="/decks" class="pair-pill${!hasPair ? " is-active" : ""}">${escapeHtml(ja ? "すべて" : "All")}</a>`,
    ...POPULAR_LANGUAGE_PAIRS.map((pair) => {
      const slug = `${pair.learning}-${pair.native}`;
      const active = learning === pair.learning && native === pair.native;
      const label = `${languageLabel(pair.learning, uiLocale)} × ${languageLabel(pair.native, uiLocale)}`;
      return `<a href="/decks/${slug}" class="pair-pill${active ? " is-active" : ""}">${escapeHtml(label)}</a>`;
    }),
  ].join("");

  const cardsHtml =
    decks.length > 0
      ? `<div class="deck-grid">
          ${decks
            .map((deck) => {
              const lName = languageLabel(deck.languages.learning, uiLocale);
              const nName = languageLabel(deck.languages.native, uiLocale);
              const samples = (deck.sample_cards ?? []).slice(0, 3);
              return `<a href="/d/${escapeHtml(deck.deck_id)}" class="deck-card">
                <div>
                  <div class="hero-badges" style="margin-bottom:6px;">
                    <span class="pill accent">${escapeHtml(lName)} × ${escapeHtml(nName)}</span>
                    <span class="pill">${deck.card_count}${ja ? "語" : " cards"}</span>
                  </div>
                  <h2 class="deck-card-title">${escapeHtml(deck.title)}</h2>
                  ${deck.description ? `<p class="deck-card-desc">${escapeHtml(deck.description)}</p>` : ""}
                  ${
                    samples.length > 0
                      ? `<div class="deck-card-samples">
                          ${samples
                            .map(
                              (s) => `<div class="deck-card-sample-row">
                                <strong>${escapeHtml(s.prompt)}</strong>
                                <span>${escapeHtml(s.answer)}</span>
                              </div>`,
                            )
                            .join("")}
                        </div>`
                      : ""
                  }
                </div>
                <div class="deck-card-footer">
                  <span>${escapeHtml(deck.author.display_name)}</span>
                  <span>${ja ? "すべての単語を見る →" : "View all words →"}</span>
                </div>
              </a>`;
            })
            .join("")}
        </div>`
      : `<section class="card-panel" style="text-align:center;padding:40px 20px;">
          <p style="margin:0 0 12px;font-weight:700;">${escapeHtml(ja ? "該当する公開単語帳がまだありません。" : "No public decks matched your search.")}</p>
          <a href="/decks" class="btn btn-secondary">${escapeHtml(ja ? "すべての単語帳を見る" : "View all decks")}</a>
        </section>`;

  const nextParams = new URLSearchParams();
  if (!hasPair && learning) nextParams.set("learning", learning);
  if (!hasPair && native) nextParams.set("native", native);
  if (query) nextParams.set("q", query);
  if (nextCursor) nextParams.set("cursor", nextCursor);
  const nextHref = nextCursor ? `${basePath}?${nextParams.toString()}` : null;

  const hiddenFilterInputs = !hasPair
    ? [
        learning ? `<input type="hidden" name="learning" value="${escapeHtml(learning)}">` : "",
        native ? `<input type="hidden" name="native" value="${escapeHtml(native)}">` : "",
      ].join("")
    : "";

  const heading = hasPair
    ? ja
      ? `${learningName} × ${nativeName} の単語帳`
      : `${learningName} × ${nativeName} Decks`
    : ja
      ? "みんなの単語帳"
      : "Everyone's Decks";

  const bodyHtml = `
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/${uiLocale}/">LEXA</a>
        <span aria-hidden="true">›</span>
        ${
          hasPair
            ? `<a href="/decks">${escapeHtml(ja ? "みんなの単語帳" : "Everyone's Decks")}</a>
               <span aria-hidden="true">›</span>
               <span aria-current="page">${escapeHtml(`${learningName} × ${nativeName}`)}</span>`
            : `<span aria-current="page">${escapeHtml(ja ? "みんなの単語帳" : "Everyone's Decks")}</span>`
        }
      </nav>

      <section class="card-panel catalog-hero">
        <div class="hero-badges">
          <span class="pill accent">LEXA Community</span>
          <span class="pill">${escapeHtml(ja ? "Webで全単語プレビュー対応" : "Full word list online")}</span>
        </div>
        <h1 class="deck-title">${escapeHtml(heading)}</h1>
        <p class="deck-desc" style="margin-bottom:14px;">${escapeHtml(description)}</p>
        <form method="get" action="${basePath}" style="display:flex;gap:8px;flex-wrap:wrap;max-width:540px;">
          ${hiddenFilterInputs}
          <input type="search" name="q" value="${escapeHtml(query ?? "")}" class="search-input" placeholder="${escapeHtml(ja ? "単語帳タイトルやキーワードで検索…" : "Search deck titles or keywords…")}" aria-label="Search decks">
          <button type="submit" class="btn btn-primary" style="padding:10px 18px;">${escapeHtml(ja ? "検索" : "Search")}</button>
        </form>
      </section>

      <div class="pair-pills" aria-label="Language pairs">
        ${pairPillsHtml}
      </div>

      ${cardsHtml}

      ${
        nextHref
          ? `<div class="pagination">
              <a href="${escapeHtml(nextHref)}" class="btn btn-secondary">${escapeHtml(ja ? "さらに読み込む →" : "Load more decks →")}</a>
            </div>`
          : ""
      }

      <section class="card-panel" style="margin-top:34px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;">
        <div>
          <h2 style="margin:0 0 4px;font-size:18px;font-weight:800;">${escapeHtml(ja ? "気になった単語帳を、アプリで無理なく定着。" : "Study any deck with FSRS on iPhone.")}</h2>
          <p style="margin:0;font-size:14px;color:var(--text-muted);">${escapeHtml(ja ? "SNSを開く前の5問クイズや、動画の文脈と合わせた復習ができます。" : "Turn distracting app impulses into 5 quick review cards.")}</p>
        </div>
        <a href="${APP_STORE_URL}" class="btn btn-primary">${escapeHtml(ja ? "App Storeで入手" : "Download on App Store")}</a>
      </section>
    </div>
  `;

  return renderPageShell({
    uiLocale,
    title,
    description,
    canonicalUrl,
    robots,
    jsonLd,
    bodyHtml,
  });
}
