import { catalogRobots } from "./catalog-policy.ts";
import { canonicalDeckPath } from "./featured-decks.ts";
import { escapeHtml, ICON_SEARCH, renderPageShell } from "./html.ts";
import { type DeckSummary, languageLabel, SITE_URL } from "./shared-decks.ts";

export interface CatalogPageOptions {
  decks: DeckSummary[];
  nextCursor: string | null;
  learning: string | null;
  native: string | null;
  query: string | null;
  uiLocale: "ja" | "en";
  siteUrl?: string;
  providerToken?: string;
}

const JA_TABS = [
  { slug: "en-ja", learning: "en", native: "ja", label: "英語" },
  { slug: "ko-ja", learning: "ko", native: "ja", label: "韓国語" },
  { slug: "de-ja", learning: "de", native: "ja", label: "ドイツ語" },
  { slug: "es-ja", learning: "es", native: "ja", label: "スペイン語" },
  { slug: "ru-ja", learning: "ru", native: "ja", label: "ロシア語" },
  { slug: "ja-en", learning: "ja", native: "en", label: "日本語 (英語)" },
] as const;

const EN_TABS = [
  { slug: "ja-en", learning: "ja", native: "en", label: "Japanese" },
  { slug: "en-ja", learning: "en", native: "ja", label: "English (JA)" },
  { slug: "ko-ja", learning: "ko", native: "ja", label: "Korean" },
  { slug: "de-ja", learning: "de", native: "ja", label: "German" },
  { slug: "es-ja", learning: "es", native: "ja", label: "Spanish" },
  { slug: "ru-ja", learning: "ru", native: "ja", label: "Russian" },
] as const;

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
  const robots = catalogRobots(decks, query);

  const title = hasPair
    ? ja
      ? `${learningName}の単語・フレーズ集｜${nativeName}訳付きフラッシュカード｜LEXA`
      : `${learningName} Vocabulary Decks (${nativeName}) | LEXA`
    : ja
      ? "みんなの単語帳｜LEXA"
      : "Everyone's Decks | LEXA";

  const description = hasPair
    ? ja
      ? `${learningName}（${nativeName}解説）の公開単語帳一覧。全単語の確認や赤シート暗記に対応し、ワンタップでLEXAに取り込めます。`
      : `Browse shared ${learningName} vocabulary decks for ${nativeName} speakers. Preview every word online or open in LEXA.`
    : ja
      ? "LEXAユーザーが公開した単語帳をWeb上で閲覧・検索。全単語の確認や赤シート暗記に対応しています。"
      : "Browse shared vocabulary decks from LEXA learners. Preview every word online or open directly in the app.";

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

  const tabs = ja ? JA_TABS : EN_TABS;
  const langTabsHtml = [
    `<a href="/decks" class="lang-tab${!hasPair && !learning && !native ? " is-active" : ""}">${escapeHtml(ja ? "すべて" : "All")}</a>`,
    ...tabs.map((tab) => {
      const active = learning === tab.learning && native === tab.native;
      return `<a href="/decks/${tab.slug}" class="lang-tab${active ? " is-active" : ""}">${escapeHtml(tab.label)}</a>`;
    }),
  ].join("");

  const cardsHtml =
    decks.length > 0
      ? `<div class="deck-grid">
          ${decks
            .map((deck) => {
              const lName = languageLabel(deck.languages.learning, uiLocale);
              const samples = (deck.sample_cards ?? []).slice(0, 3);
              return `<a href="${escapeHtml(canonicalDeckPath(deck.deck_id))}" class="deck-card">
                <div>
                  <div class="deck-card-meta">${escapeHtml(lName)} · ${deck.card_count}${ja ? "語" : " cards"}</div>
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
                  <span>${ja ? "開く" : "Open"}</span>
                </div>
              </a>`;
            })
            .join("")}
        </div>`
      : `<section class="surface" style="text-align:center;padding:44px 20px;">
          <p style="margin:0 0 14px;font-weight:700;">${escapeHtml(ja ? "該当する単語帳が見つかりませんでした。" : "No matching decks found.")}</p>
          <a href="/decks" class="btn btn-secondary">${escapeHtml(ja ? "すべて表示" : "View all decks")}</a>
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
      ? `${learningName}の単語帳`
      : `${learningName} Decks`
    : ja
      ? "みんなの単語帳"
      : "Everyone's Decks";

  const subtitle = hasPair
    ? ja
      ? `${nativeName}解説の公開デッキ`
      : `For ${nativeName} learners`
    : ja
      ? "公開されている単語帳をそのまま閲覧・復習できます。"
      : "Community vocabulary decks you can browse online or open in LEXA.";

  const bodyHtml = `
    <div class="container">
      <div class="page-header" style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px;">
        <div>
          <h1 class="page-title">${escapeHtml(heading)}</h1>
          <p class="page-subtitle" style="margin-top:6px;">${escapeHtml(subtitle)}</p>
        </div>
        <form method="get" action="${basePath}" class="search-wrap" style="max-width:340px;flex:1 1 240px;">
          ${hiddenFilterInputs}
          <span class="search-icon">${ICON_SEARCH}</span>
          <input type="search" name="q" value="${escapeHtml(query ?? "")}" class="search-input" placeholder="${escapeHtml(ja ? "単語帳を検索" : "Search decks")}" aria-label="${escapeHtml(ja ? "単語帳を検索" : "Search decks")}">
        </form>
      </div>

      <div class="lang-tabs" aria-label="${escapeHtml(ja ? "言語で絞り込む" : "Filter by language")}">
        ${langTabsHtml}
      </div>

      ${cardsHtml}

      ${
        nextHref
          ? `<div class="pagination">
              <a href="${escapeHtml(nextHref)}" class="btn btn-secondary">${escapeHtml(ja ? "もっと見る" : "Load more")}</a>
            </div>`
          : ""
      }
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
    providerToken: options.providerToken,
  });
}
