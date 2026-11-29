import assert from "node:assert/strict";
import test from "node:test";
import { renderCatalogPage } from "./catalog-page.ts";
import { renderDeckNotFound, renderDeckPage } from "./deck-page.ts";
import {
  CARDS_PER_PAGE,
  type DeckSummary,
  isIndexableDeck,
  isUuid,
  type ManifestCard,
  parseLanguagePair,
  type PublicDeckPayload,
} from "./shared-decks.ts";
import { buildSitemapXml } from "../sitemap.xml.ts";

function makeCard(i: number, overrides: Partial<ManifestCard> = {}): ManifestCard {
  return {
    id: `card-${i}`,
    kind: i % 3 === 0 ? "phrase" : "word",
    prompt: `term-${i}`,
    answer: `meaning-${i}`,
    pronunciation: `pron-${i}`,
    note: `note-${i}`,
    examples: [{ text: `Example sentence ${i}`, translation: `例文 ${i}` }],
    ...overrides,
  };
}

function makePayload(cardCount: number, native = "ja", learning = "en"): PublicDeckPayload {
  const cards = Array.from({ length: cardCount }, (_, idx) => makeCard(idx + 1));
  return {
    preview: {
      deck_id: "11111111-2222-3333-4444-555555555555",
      version: 2,
      title: "日常英会話フレーズ",
      description: "毎日使える自然な英語表現を集めました。",
      author: { id: "author-1", display_name: "Takuto" },
      languages: { native, learning, prompt: learning, answer: native },
      card_count: cardCount,
      fields: ["pronunciation", "note", "examples"],
      sample_cards: cards.slice(0, 5).map((c) => ({ prompt: c.prompt, answer: c.answer })),
      format_version: 1,
      manifest_sha256: "a".repeat(64),
      byte_size: 4096,
      published_at: "2026-11-29T10:00:00Z",
    },
    cards,
    isFullManifest: true,
  };
}

function makeSummary(id: string, cardCount: number): DeckSummary {
  return {
    deck_id: id,
    version: 1,
    title: `Deck ${id.slice(0, 6)}`,
    description: "Summary description",
    author: { id: "author-1", display_name: "Author" },
    languages: { native: "ja", learning: "en", prompt: "en", answer: "ja" },
    card_count: cardCount,
    fields: ["pronunciation"],
    sample_cards: [{ prompt: "hello", answer: "こんにちは" }],
    first_listed_at: "2026-11-20T00:00:00Z",
    updated_at: "2026-11-28T00:00:00Z",
  };
}

test("UUID and language-pair validators", () => {
  assert.equal(isUuid("11111111-2222-3333-4444-555555555555"), true);
  assert.equal(isUuid("not-a-uuid"), false);

  assert.deepEqual(parseLanguagePair("en-ja"), { learning: "en", native: "ja" });
  assert.deepEqual(parseLanguagePair("KO-JA"), { learning: "ko", native: "ja" });
  assert.equal(parseLanguagePair("ja-ja"), null);
  assert.equal(parseLanguagePair("fr-ja"), null);
  assert.equal(parseLanguagePair("en"), null);
});

test("quality gate controls indexability", () => {
  assert.equal(isIndexableDeck(9), false);
  assert.equal(isIndexableDeck(10), true);
  assert.equal(isIndexableDeck(120), true);
});

test("renderDeckPage outputs all cards, Japanese UI, and indexable SEO tags for >=10 cards", () => {
  const payload = makePayload(15, "ja", "en");
  const related = [makeSummary("aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee", 25)];
  const html = renderDeckPage(payload, related);

  assert.match(html, /<html lang="ja">/);
  assert.match(html, /<meta name="robots" content="index, follow">/);
  assert.match(html, /<link rel="canonical" href="https:\/\/lexa-learn\.com\/d\/11111111-2222-3333-4444-555555555555">/);
  assert.match(html, /"@type":"DefinedTermSet"/);
  assert.match(html, /"@type":"LearningResource"/);
  assert.match(html, /"@type":"BreadcrumbList"/);
  assert.ok(html.includes("term-1"));
  assert.ok(html.includes("term-15"));
  assert.ok(html.includes("meaning-15"));
  assert.ok(html.includes("Example sentence 15"));
  assert.ok(html.includes("例文 15"));
  assert.ok(html.includes("pron-15"));
  assert.ok(html.includes("note-15"));
  assert.ok(html.includes("lexa://d/11111111-2222-3333-4444-555555555555"));
  assert.ok(html.includes("/d/aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee"));
});

test("renderDeckPage sets noindex for thin decks (<10 cards) and English UI for native=en", () => {
  const payload = makePayload(5, "en", "ja");
  const html = renderDeckPage(payload, []);

  assert.match(html, /<html lang="en">/);
  assert.match(html, /<meta name="robots" content="noindex, follow">/);
  assert.ok(html.includes("All Vocabulary (5 cards)"));
});

test("renderDeckPage escapes HTML and JSON-LD script injection payloads", () => {
  const payload = makePayload(10, "ja", "en");
  payload.preview.title = `Test </script><script>alert("xss")</script>`;
  payload.cards[0] = makeCard(1, {
    prompt: `<img src=x onerror=alert(1)>`,
    answer: `</script><b onmouseover=alert(2)>bad</b>`,
    note: `note & "quotes"`,
  });

  const html = renderDeckPage(payload, []);
  assert.equal(html.includes("<img src=x onerror=alert(1)>"), false);
  assert.equal(html.includes("</script><script>alert"), false);
  assert.equal(html.includes("</script><b onmouseover=alert(2)>"), false);
  assert.ok(html.includes("&lt;img src=x onerror=alert(1)&gt;"));
  assert.ok(html.includes("\\u003c/script\\u003e"));
});

test("renderDeckPage paginates large decks (>200 cards) with rel=next/prev", () => {
  const payload = makePayload(CARDS_PER_PAGE + 15, "ja", "en");
  const page1 = renderDeckPage(payload, [], { page: 1 });
  assert.ok(page1.includes("term-1"));
  assert.ok(page1.includes(`term-${CARDS_PER_PAGE}`));
  assert.equal(page1.includes(`term-${CARDS_PER_PAGE + 1}`), false);
  assert.match(page1, /<link rel="next" href="https:\/\/lexa-learn\.com\/d\/11111111-2222-3333-4444-555555555555\?page=2">/);

  const page2 = renderDeckPage(payload, [], { page: 2 });
  assert.ok(page2.includes(`term-${CARDS_PER_PAGE + 1}`));
  assert.ok(page2.includes(`term-${CARDS_PER_PAGE + 15}`));
  assert.match(page2, /<link rel="prev" href="https:\/\/lexa-learn\.com\/d\/11111111-2222-3333-4444-555555555555">/);
});

test("renderCatalogPage renders language pairs, deck cards, and search noindex", () => {
  const decks = [makeSummary("11111111-2222-3333-4444-555555555555", 30)];
  const catalogHtml = renderCatalogPage({
    decks,
    nextCursor: null,
    learning: "en",
    native: "ja",
    query: null,
    uiLocale: "ja",
  });
  assert.match(catalogHtml, /<meta name="robots" content="index, follow">/);
  assert.ok(catalogHtml.includes("/decks/en-ja"));
  assert.ok(catalogHtml.includes("/d/11111111-2222-3333-4444-555555555555"));
  assert.ok(catalogHtml.includes("hello"));

  const searchHtml = renderCatalogPage({
    decks,
    nextCursor: null,
    learning: null,
    native: null,
    query: "travel",
    uiLocale: "ja",
  });
  assert.match(searchHtml, /<meta name="robots" content="noindex, follow">/);
});

test("buildSitemapXml includes >=10-card decks and excludes <10-card decks", () => {
  const xml = buildSitemapXml([
    makeSummary("11111111-1111-1111-1111-111111111111", 5),
    makeSummary("22222222-2222-2222-2222-222222222222", 10),
    makeSummary("33333333-3333-3333-3333-333333333333", 80),
  ]);

  assert.equal(xml.includes("11111111-1111-1111-1111-111111111111"), false);
  assert.ok(xml.includes("https://lexa-learn.com/d/22222222-2222-2222-2222-222222222222"));
  assert.ok(xml.includes("https://lexa-learn.com/d/33333333-3333-3333-3333-333333333333"));
  assert.ok(xml.includes("https://lexa-learn.com/decks/en-ja"));
});

test("renderDeckNotFound sets noindex", () => {
  const html = renderDeckNotFound("ja");
  assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
});
