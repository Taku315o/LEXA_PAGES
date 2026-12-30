import test from "node:test";
import assert from "node:assert/strict";
import { LAB_ARTICLES_EN_JA } from "./articles-data.ts";
import { renderArticleDetailPage, renderArticlesHubPage } from "./article-page.ts";

test("journal keeps shared anchors and separates research from conversation lessons", () => {
  const hub = renderArticlesHubPage();
  assert.match(hub, /id="cat-humor"/);
  assert.match(hub, /独自調査/);
  assert.doesNotMatch(hub, /6軸|Sense ID|語連携/);
  for (const article of LAB_ARTICLES_EN_JA) {
    const page = renderArticleDetailPage(article);
    assert.ok(hub.includes('/articles/' + article.slug));
    assert.ok(page.includes(article.title));
    assert.match(page, /BreadcrumbList/);
    assert.match(page, /"@type":"Article"/);
    assert.doesNotMatch(page, /Sense ID|インタラクティブ診断|6軸/);
    if (article.slug === "because-noun") {
      assert.match(page, /id="why-it-works"/);
      assert.ok(page.indexOf("third coffee") > 0 && page.indexOf("third coffee") < page.indexOf('id="why-it-works"'));
      assert.match(page, /読了目安 3分/);
    }
  }
});

test("issue has two feature photos, preserved categories and no repeated promotional tiles", () => {
  const hub = renderArticlesHubPage();
  assert.equal((hub.match(/third-coffee.webp/g) || []).length, 1);
  assert.doesNotMatch(hub, /lab-cover" lang=/);
  for (const article of LAB_ARTICLES_EN_JA) {
    assert.ok(hub.includes('id="cat-' + article.category + '"'));
    const page = renderArticleDetailPage(article);
    assert.equal(page.includes("third-coffee.webp"), article.slug === "because-noun");
    assert.equal(page.includes("AI生成"), ["because-noun", "english-humor-patterns"].includes(article.slug));
  }
});

test("Because shows bilingual exchanges before grammar and articles end with a short app link", () => {
  for (const article of LAB_ARTICLES_EN_JA) {
    const page = renderArticleDetailPage(article);
    assert.doesNotMatch(page, /data-lexa-quiz|使い方クイズ|「オリジナル会話例」は解説/);
    assert.ok(page.indexOf('class="journal-app"') > page.indexOf('class="lexa-panel lab-sources"'));
    if (article.slug !== "because-noun") continue;
    const before = page.split('id="grammar-contrast"')[0];
    assert.ok((before.match(/class="lab-dialogue"/g) ?? []).length === 6);
    assert.match(before, /Because tired\./);
  }
});

test("Because uses three contrasting examples and links to real scenes in the humor feature", () => {
  const page = renderArticleDetailPage(LAB_ARTICLES_EN_JA.find(a => a.slug === "because-noun")!);
  const scenes = page.split('id="because-in-conversation"')[1].split('id="because-reasons"')[0];
  assert.equal(scenes.match(/class="lab-scene"/g)?.length, 3);
  for (const term of ["traffic", "tired", "sale"]) assert.ok(scenes.includes("Because " + term + "."));
  for (const reply of ["Fair enough.", "Okay, mystery solved.", "Need I say more?", "You know how it is.", "Enough said."]) assert.ok(page.includes(reply));
  assert.ok(page.indexOf("創作") > page.indexOf('class="lexa-panel lab-sources"'));
  assert.doesNotMatch(page, /waffle iron|Because people|8つの会話例|（英語教材）/);
  assert.match(page, /<title>Becauseの後ろに名詞？Because Monday. の意味と使い方 \| LEXA<\/title>/);
  assert.equal(page.match(/創作/g)?.length, 1);
  assert.doesNotMatch(page, /href="\/phrases\/en-ja\/(as-if|i-mean|kind-of|come-on)"/);
  const target = renderArticleDetailPage(LAB_ARTICLES_EN_JA.find(a => a.slug === "english-humor-patterns")!);
  for (const id of ["pat-commentary", "pat-not-me", "pat-formal", "pat-character"]) {
    assert.ok(page.includes('href="/phrases/en-ja/articles/english-humor-patterns#' + id + '"'));
    assert.ok(target.includes('id="' + id + '"'));
  }
  assert.match(page, /class="journal-app"[\s\S]*learn-store.svg/);
});

test("sandwich story has ten saveable scenes, a named third speaker and a pizza callback", () => {
  const page = renderArticleDetailPage(LAB_ARTICLES_EN_JA.find(a => a.slug === "english-humor-patterns")!);
  assert.match(page, /sandwich-counter.webp/);
  assert.equal(page.match(/class="journal-scene"/g)?.length, 10);
  assert.match(page, /本人<\/small><b lang="en">[^<]+/);
  assert.equal(page.split('id="ten-patterns"')[1].split('class="lexa-panel lab-sources"')[0].match(/data-save-term=/g)?.length, 10);
  for (const id of ["humor-intro", "pat-callback"]) {
    assert.match(page.split(`id="${id}"`)[1].split("</section>")[0], /run(?:ning)? the numbers/i);
  }
  const humor = LAB_ARTICLES_EN_JA.find(a => a.slug === "english-humor-patterns")!;
  assert.ok(humor.closing && page.includes(humor.closing));
  assert.match(page, /lexa-player-data/);
  assert.doesNotMatch(page, /スポーツ実況する|国家非常事態/);
});

test("humor chapters keep the ten scenes in order and explain wordplay after the exchange", () => {
  const page = renderArticleDetailPage(LAB_ARTICLES_EN_JA.find(a => a.slug === "english-humor-patterns")!);
  for (const id of ["ten-patterns", "wordplay", "self-commentary", "playing-along"]) {
    assert.ok(page.includes('href="#' + id + '"'));
  }
  const wordplay = page.split('id="wordplay"')[1].split('id="self-commentary"')[0];
  assert.match(wordplay, /class="lab-bubble"[^>]*><b lang="en">[^<]*date[\s\S]*class="lab-prose-p">[^<]*date/i);
  assert.deepEqual([...page.matchAll(/class="journal-scene"[^>]*>\s*<h3><span>(\d+)<\/span>/g)].map(m => m[1]),
    ["01","02","03","04","05","06","07","08","09","10"]);
});

test("each conversation feature has the promised number of bilingual, saveable examples", () => {
  const expected: Record<string, number> = {
    "english-comebacks": 30,
    "keep-conversation-going": 7,
    "cook-slang": 6,
    "friendly-banter": 6,
    "everyday-english-50": 50,
    "interview-small-talk": 7,
    "bro-meaning": 6,
    "spoken-ellipsis": 20,
    "deadpan": 5,
    "self-deprecating-humor": 6,
    "joke-reactions": 6,
    "not-me-doing": 5,
  };
  const hub = renderArticlesHubPage();
  for (const [slug, count] of Object.entries(expected)) {
    const article = LAB_ARTICLES_EN_JA.find(a => a.slug === slug);
    assert.ok(article, slug);
    assert.ok(hub.includes(`href="/phrases/en-ja/articles/${slug}"`));
    const page = renderArticleDetailPage(article);
    assert.equal(page.match(/class="journal-scene"/g)?.length, count, slug);
    assert.equal(page.match(/data-save-term=/g)?.length, count, slug);
    assert.equal(new Set(page.match(/data-save-term="[^"]+"/g)).size, count, slug);
    assert.ok(article.sources.some(s => s.url?.startsWith("https://")));
    for (const block of article.blocks) {
      if (block.kind !== "pattern_showcase") continue;
      assert.ok(block.items.length);
      for (const item of block.items) {
        assert.ok(item.story?.turns.length);
        assert.ok(item.story.turns.every(t => t.en.trim() && t.ja.trim()));
      }
    }
  }
});

test("interview small talk saves the technique even when a friend replies afterwards", () => {
  const article = LAB_ARTICLES_EN_JA.find(a => a.slug === "interview-small-talk")!;
  assert.equal(article.blocks.length, 7);
  const first = article.blocks[0];
  assert.ok(first.kind === "pattern_showcase");
  assert.match(first.items[0].term, /hibernat/i);
  assert.notEqual(first.items[0].term, first.items[0].story?.turns.at(-1)?.en);
});

test("small talk guides link each expression to its dialogue and list separate alternatives", () => {
  for (const slug of ["keep-conversation-going", "interview-small-talk"]) {
    const article = LAB_ARTICLES_EN_JA.find(a => a.slug === slug)!;
    const page = renderArticleDetailPage(article);
    assert.match(page, /href="#expressions"/);
    assert.equal(page.match(/class="expression-table"/g)?.length, 2);
    assert.equal(page.match(/<th scope="row">/g)?.length, 14);
    for (const block of article.blocks) {
      if (block.kind !== "pattern_showcase") continue;
      for (const item of block.items) {
        assert.ok(page.includes(`href="#${item.id}"`));
        assert.ok(item.story?.turns.some(t => t.en === item.term));
      }
    }
  }
});

test("article and index footers promote learning by scrolling", () => {
  for (const page of [renderArticlesHubPage(), ...LAB_ARTICLES_EN_JA.map(a => renderArticleDetailPage(a))]) {
    assert.ok(page.includes("<strong>いつものスクロールを、英語学習に。</strong>"));
    assert.ok(page.includes("<p>SNSを見るような感覚で、ネイティブが実際に使う英語を学ぼう。</p>"));
  }
});

test("joke reactions introduce twelve distinct replies across the journal", () => {
  const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const terms = (a: typeof LAB_ARTICLES_EN_JA[number]) => [
    ...a.blocks.flatMap(b => b.kind === "pattern_showcase" ? b.items.map(i => i.term) : []),
    ...(a.expressionGuide?.alternatives.map(row => row[1]) ?? []),
  ].map(normalize);
  const article = LAB_ARTICLES_EN_JA.find(a => a.slug === "joke-reactions");
  assert.ok(article);
  const prior = new Set(LAB_ARTICLES_EN_JA.filter(a => a !== article).flatMap(terms));
  assert.equal(new Set(terms(article)).size, 12);
  for (const reply of terms(article)) assert.ok(!prior.has(reply), reply);
});

test("everyday and social features pair five scenes with five additional expressions", () => {
  const slugs = [
    "side-quest",
    "aura-points",
    "what-do-you-do",
    "sorena",
    "reply-to-invitations",
    "whatever-tone",
    "you-do-you",
    "split-the-bill",
    "fell-asleep",
    "just-because"
  ];
  const terms = new Set<string>();
  for (const slug of slugs) {
    const article = LAB_ARTICLES_EN_JA.find(a => a.slug === slug);
    assert.ok(article?.expressionGuide, slug);
    const page = renderArticleDetailPage(article);
    assert.equal(page.match(/class="journal-scene"/g)?.length, 5, slug);
    assert.equal(page.match(/<th scope="row">/g)?.length, 10, slug);
    const guide = article.expressionGuide;
    assert.equal(guide.scenes.length, 5);
    assert.equal(guide.alternatives.length, 5);
    const examples = article.blocks.flatMap(b => b.kind === "pattern_showcase" ? b.items : []);
    for (const item of examples) {
      assert.ok(page.includes(`href="#${item.id}"`));
      assert.ok(item.story?.turns.some(t => t.en === item.term && t.ja.trim()));
    }
    for (const text of [...examples.map(i => i.term), ...guide.alternatives.map(t => t[1])]) {
      const normalized = text.toLowerCase().replace(/[^a-z0-9]/g, "");
      assert.ok(normalized && !terms.has(normalized), text);
      terms.add(normalized);
    }
  }
});

test("study highlights isolate key expressions without markup in saved text", () => {
  const page = renderArticleDetailPage(LAB_ARTICLES_EN_JA.find(a => a.slug === "fell-asleep")!);
  assert.ok(page.includes('I <mark class="study-term">fell asleep</mark> with my phone'));
  assert.ok(page.includes('data-save-term="I fell asleep with my phone still in my hand."'));
  assert.ok(page.includes('<mark class="study-term">drift off</mark>'));
});
