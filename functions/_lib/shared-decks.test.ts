import assert from "node:assert/strict";
import test from "node:test";
import { renderCatalogPage } from "./catalog-page.ts";
import { renderDeckNotFound, renderDeckPage } from "./deck-page.ts";
import { renderScenePage, renderScenesIndexPage } from "./scene-page.ts";
import { findSceneBySlug, SCENE_GUIDES } from "./scenes-data.ts";
import {
  canonicalDeckPath,
  findFeaturedByDeckId,
  findFeaturedByPairSlug,
} from "./featured-decks.ts";
import {
  CARDS_PER_PAGE,
  DeckServiceUnavailableError,
  type DeckSummary,
  fetchPublicDeck,
  isIndexableDeck,
  isUuid,
  type ManifestCard,
  parseLanguagePair,
  type PublicDeckPayload,
  resolveCatalogLocale,
} from "./shared-decks.ts";
import { buildSitemapXml } from "../sitemap.xml.ts";
import { onRequestGet as onDecksGet } from "../decks/index.ts";
import { onRequestGet as onDeckLinkGet } from "../d/[[path]].ts";
import { onRequestGet as onFeaturedDeckGet } from "../decks/[pair]/[slug].ts";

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
  assert.ok(html.includes("Words (5)"));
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

test("renderCatalogPage preserves single-language filters in search form and pagination", () => {
  const decks = [makeSummary("11111111-2222-3333-4444-555555555555", 30)];
  const htmlLearning = renderCatalogPage({
    decks,
    nextCursor: "next-cursor-1",
    learning: "en",
    native: null,
    query: "travel",
    uiLocale: "ja",
  });
  assert.match(htmlLearning, /<input type="hidden" name="learning" value="en">/);
  assert.ok(htmlLearning.includes("/decks?learning=en&amp;q=travel&amp;cursor=next-cursor-1"));

  const htmlNative = renderCatalogPage({
    decks,
    nextCursor: "next-cursor-2",
    learning: null,
    native: "ja",
    query: null,
    uiLocale: "ja",
  });
  assert.match(htmlNative, /<input type="hidden" name="native" value="ja">/);
  assert.ok(htmlNative.includes("/decks?native=ja&amp;cursor=next-cursor-2"));
});

test("decks index handler varies edge cache by Accept-Language locale", async () => {
  const store = new Map<string, Response>();
  const mockCache = {
    async match(req: RequestInfo | URL) {
      const key = typeof req === "string" ? req : req instanceof URL ? req.toString() : req.url;
      return store.get(key)?.clone();
    },
    async put(req: RequestInfo | URL, res: Response) {
      const key = typeof req === "string" ? req : req instanceof URL ? req.toString() : req.url;
      store.set(key, res);
    },
  };

  const originalCaches = (globalThis as { caches?: unknown }).caches;
  const originalFetch = globalThis.fetch;
  const pending: Promise<unknown>[] = [];

  (globalThis as { caches?: unknown }).caches = { default: mockCache };
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ decks: [], next_cursor: null }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });

  try {
    const jaRes = await onDecksGet({
      request: new Request("https://lexa-learn.com/decks", {
        headers: { "Accept-Language": "en-US,ja;q=0.9" },
      }),
      env: {},
      params: {},
      waitUntil: (p) => pending.push(p),
      next: async () => new Response(),
    });
    await Promise.all(pending.splice(0));

    assert.equal(jaRes.headers.get("Vary"), "Accept-Language, Cookie");
    assert.match(await jaRes.text(), /<html lang="ja">/);

    const enRes = await onDecksGet({
      request: new Request("https://lexa-learn.com/decks", {
        headers: { "Accept-Language": "en-US,en;q=0.9" },
      }),
      env: {},
      params: {},
      waitUntil: (p) => pending.push(p),
      next: async () => new Response(),
    });
    await Promise.all(pending.splice(0));

    assert.equal(enRes.headers.get("Vary"), "Accept-Language, Cookie");
    assert.match(await enRes.text(), /<html lang="en">/);
    assert.equal(store.size, 2);
  } finally {
    (globalThis as { caches?: unknown }).caches = originalCaches;
    globalThis.fetch = originalFetch;
  }
});

test("resolveCatalogLocale prioritizes cookie over native and Accept-Language", () => {
  assert.equal(
    resolveCatalogLocale(
      new Request("https://lexa-learn.com/decks", {
        headers: { cookie: "lexa-locale=ja", "Accept-Language": "en-US,en;q=0.9" },
      }),
      "en",
    ),
    "ja",
  );
  assert.equal(
    resolveCatalogLocale(
      new Request("https://lexa-learn.com/decks", {
        headers: { cookie: "lexa-locale=en", "Accept-Language": "ja" },
      }),
      "ja",
    ),
    "en",
  );
  assert.equal(
    resolveCatalogLocale(
      new Request("https://lexa-learn.com/decks", {
        headers: { "Accept-Language": "en-US,ja;q=0.9" },
      }),
      null,
    ),
    "ja",
  );
  assert.equal(
    resolveCatalogLocale(
      new Request("https://lexa-learn.com/decks", {
        headers: { "Accept-Language": "en-US,en;q=0.9" },
      }),
      null,
    ),
    "en",
  );
});

test("featured deck slug helpers resolve official slug and canonical path", () => {
  const id = "8c2a2c47-2174-4b60-b689-6c21795315ce";
  assert.equal(findFeaturedByPairSlug("en", "ja", "everyday-english-phrases")?.deckId, id);
  assert.equal(findFeaturedByPairSlug("ko", "ja", "everyday-english-phrases"), null);
  assert.equal(findFeaturedByDeckId(id.toUpperCase())?.slug, "everyday-english-phrases");
  assert.equal(canonicalDeckPath(id), "/decks/en-ja/everyday-english-phrases");
  assert.equal(
    canonicalDeckPath("11111111-2222-3333-4444-555555555555"),
    "/d/11111111-2222-3333-4444-555555555555",
  );
});

test("renderDeckPage emits per-deck OG image, Add-to-Deck button/modal, and featured canonical URL", () => {
  const payload = makePayload(12, "ja", "en");
  payload.preview.deck_id = "8c2a2c47-2174-4b60-b689-6c21795315ce";
  const html = renderDeckPage(payload, []);

  assert.match(
    html,
    /<link rel="canonical" href="https:\/\/lexa-learn\.com\/decks\/en-ja\/everyday-english-phrases">/,
  );
  assert.ok(html.includes('<div class="code-box">https://lexa-learn.com/d/8c2a2c47-2174-4b60-b689-6c21795315ce</div>'));
  assert.ok(html.includes(encodeURIComponent("https://lexa-learn.com/d/8c2a2c47-2174-4b60-b689-6c21795315ce")));
  assert.match(
    html,
    /<meta property="og:image" content="https:\/\/lexa-learn\.com\/og\/d\/8c2a2c47-2174-4b60-b689-6c21795315ce\.png\?v=2">/,
  );
  assert.ok(html.includes('id="lexa-add-modal"'));
  assert.ok(html.includes('data-add-prompt="term-1"'));
  assert.ok(html.includes("<span>追加</span>"));
});

test("buildSitemapXml uses featured slug URL instead of /d/<uuid> for featured decks", () => {
  const xml = buildSitemapXml([
    makeSummary("8c2a2c47-2174-4b60-b689-6c21795315ce", 70),
    makeSummary("22222222-2222-2222-2222-222222222222", 15),
  ]);

  assert.ok(xml.includes("https://lexa-learn.com/decks/en-ja/everyday-english-phrases"));
  assert.equal(xml.includes("https://lexa-learn.com/d/8c2a2c47-2174-4b60-b689-6c21795315ce"), false);
  assert.ok(xml.includes("https://lexa-learn.com/d/22222222-2222-2222-2222-222222222222"));
  assert.ok(xml.includes("https://lexa-learn.com/scenes"));
  assert.ok(xml.includes("https://lexa-learn.com/scenes/bob-job-interview-hire-you"));
});

test("renderScenePage renders YouTube embed, timestamps, nuance notes, and structured data", () => {
  const scene = findSceneBySlug("bob-job-interview-hire-you");
  assert.ok(scene);
  const html = renderScenePage(scene, SCENE_GUIDES);

  assert.match(html, /<html lang="ja">/);
  assert.match(html, /<meta name="robots" content="index, follow">/);
  assert.match(html, /https:\/\/www\.youtube\.com\/embed\/-AOQl94ZYn8\?start=142/);
  assert.ok(html.includes('data-jump-seconds="151"'));
  assert.ok(html.includes("in time（ギリギリ間に合う）と違い"));
  assert.ok(html.includes('"@type":"VideoObject"'));
  assert.ok(html.includes('"@type":"DefinedTermSet"'));
  assert.ok(html.includes('id="lexa-add-modal"'));
  assert.ok(html.includes("lexa://d/8c2a2c47-2174-4b60-b689-6c21795315ce"));
});

test("renderScenesIndexPage lists scene guides with YouTube thumbnails", () => {
  const html = renderScenesIndexPage(SCENE_GUIDES, { uiLocale: "ja" });
  assert.match(html, /<meta name="robots" content="index, follow">/);
  assert.ok(html.includes("/scenes/bob-job-interview-hire-you"));
  assert.ok(html.includes("/scenes/blue-box-janai-yone"));
  assert.ok(html.includes("https://i.ytimg.com/vi/-AOQl94ZYn8/hqdefault.jpg"));
});

const FEATURED_DECK_ID = "8c2a2c47-2174-4b60-b689-6c21795315ce";

function upstream(status: number, body: unknown = { error: "temporarily_unavailable" }): typeof fetch {
  return async () =>
    new Response(JSON.stringify(body), {
      status,
      headers: { "Content-Type": "application/json" },
    });
}

test("fetchPublicDeck returns null only when the service answers 404", async () => {
  assert.equal(await fetchPublicDeck(FEATURED_DECK_ID, {}, upstream(404, { error: "unavailable" })), null);

  for (const status of [401, 429, 500, 503]) {
    await assert.rejects(
      fetchPublicDeck(FEATURED_DECK_ID, {}, upstream(status)),
      (error: unknown) => error instanceof DeckServiceUnavailableError && error.status === status,
      `HTTP ${status}`,
    );
  }

  await assert.rejects(
    fetchPublicDeck(FEATURED_DECK_ID, {}, async () => {
      throw new TypeError("network down");
    }),
    (error: unknown) => error instanceof DeckServiceUnavailableError && error.status === null,
  );

  await assert.rejects(
    fetchPublicDeck(FEATURED_DECK_ID, {}, async () => new Response("<html>bad gateway</html>", { status: 200 })),
    DeckServiceUnavailableError,
  );
});

test("deck handlers answer a service outage with an uncached 503, and a missing deck with 404", async () => {
  const originalFetch = globalThis.fetch;
  const handlers = [
    {
      name: "/d/<uuid>",
      run: () =>
        onDeckLinkGet({
          request: new Request(`https://lexa-learn.com/d/${FEATURED_DECK_ID}`),
          env: {},
          params: { path: [FEATURED_DECK_ID] },
          waitUntil: () => {},
          next: async () => new Response(),
        }),
    },
    {
      name: "/decks/<pair>/<slug>",
      run: () =>
        onFeaturedDeckGet({
          request: new Request("https://lexa-learn.com/decks/en-ja/everyday-english-phrases"),
          env: {},
          params: { pair: "en-ja", slug: "everyday-english-phrases" },
          waitUntil: () => {},
          next: async () => new Response(),
        }),
    },
  ];

  try {
    for (const handler of handlers) {
      for (const status of [429, 503]) {
        globalThis.fetch = upstream(status);
        const res = await handler.run();
        assert.equal(res.status, 503, `${handler.name} upstream ${status}`);
        assert.equal(res.headers.get("Cache-Control"), "no-store");
        assert.ok(res.headers.get("Retry-After"));
        assert.equal((await res.text()).includes("この共有デッキは利用できません"), false);
      }

      globalThis.fetch = upstream(404, { error: "unavailable" });
      const missing = await handler.run();
      assert.equal(missing.status, 404, `${handler.name} upstream 404`);
      assert.equal(missing.headers.get("X-Robots-Tag"), "noindex, nofollow");
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("empty language catalogs stay navigable but out of search", () => {
  assert.ok(!buildSitemapXml([]).includes("/decks/ko-ja"));
  assert.ok(!buildSitemapXml([makeSummary("a", 9)]).includes("/decks/en-ja"));
  const html = renderCatalogPage({ decks: [], nextCursor: null, learning: "ko", native: "ja", query: null, uiLocale: "ja" });
  assert.ok(html.includes('content="noindex, follow"'));
});

test("related decks prefer the same topic over the first four results", () => {
  const payload = makePayload(20);
  payload.preview.title = "英語面接で話す";
  const candidates = ["a","b","c","d","e"].map(id => makeSummary(id, 20));
  candidates[4].title = "面接の表現";
  assert.ok(renderDeckPage(payload, candidates).includes("面接の表現"));
});

test("video embeds require interaction and a valid interval and ID", () => {
  const payload = makePayload(10);
  const scene = {source:"youtube", video_id:"-2UHU93KF9k", start_ms:522839, end_ms:527659};
  payload.cards[0].scenes = [scene];
  payload.cards[1].scenes = [{...scene, video_id:'bad"'}];
  payload.cards[2].scenes = [{...scene, end_ms:1}];
  const html = renderDeckPage(payload, []);
  assert.equal(html.match(/data-scene-src=/g)?.length, 1);
  assert.ok(html.includes("youtube-nocookie.com/embed/-2UHU93KF9k?start=522&amp;end=528"));
  assert.ok(!html.includes("<iframe"));
});

test("catalog and sitemap outages are not cached empty listings", async () => {
  const {onRequestGet} = await import("../sitemap.xml.ts");
  const original = globalThis.fetch;
  try {
    globalThis.fetch = upstream(503);
    for (const handler of [onRequestGet, onDecksGet]) {
      const res = await handler({ request: new Request("https://lexa-learn.com/decks"), params:{}, env:{}, waitUntil(){}, async next(){return new Response()} });
      assert.equal(res.status,503);
    }
  } finally { globalThis.fetch = original; }
});

test("related links reach every deck in the language pair", async () => {
  const { relatedDecksFor } = await import("./related.ts");
  const decks = Array.from({ length: 18 }, (_, i) => makeSummary(String(i), 20));
  const links = decks.flatMap(deck => {
    const preview = {...makePayload(20).preview, ...deck};
    const related = relatedDecksFor(preview, decks);
    assert.equal(new Set(related).size, 4);
    assert.ok(!related.includes(deck));
    return related;
  });
  assert.equal(new Set(links).size, decks.length);
});
