import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import { onRequestGet as onPhrasesGet } from "../phrases/[[path]].ts";
import { onRequestGet as onScenesGet } from "../scenes/[[path]].ts";
import { buildSitemapXml } from "../sitemap.xml.ts";
import { WEB_CORPUS_EN_JA } from "./corpus-generated.ts";
import { FEATURED_DECKS } from "./featured-decks.ts";
import { appStoreCampaignUrl } from "./shared-decks.ts";

function call(
  handler: typeof onPhrasesGet,
  path: string,
  segments: string[] = [],
) {
  return handler({
    request: new Request(`https://lexa-learn.com${path}`),
    params: segments.length ? { path: segments } : {},
    env: {},
    waitUntil() {},
    async next() {
      throw new Error("unexpected next()");
    },
  });
}

test("appStoreCampaignUrl attaches default pt=128819273, ct, and mt=8 and supports overrides", () => {
  assert.equal(
    appStoreCampaignUrl("web_phrase_en_ja"),
    "https://apps.apple.com/app/id6772115459?pt=128819273&ct=web_phrase_en_ja&mt=8",
  );
  assert.equal(
    appStoreCampaignUrl("web_lp_ja", "https://apps.apple.com/app/id6772115459", "999999"),
    "https://apps.apple.com/app/id6772115459?pt=999999&ct=web_lp_ja&mt=8",
  );
  assert.equal(
    appStoreCampaignUrl("web_lp_ja", "https://apps.apple.com/app/id6772115459", ""),
    "https://apps.apple.com/app/id6772115459?ct=web_lp_ja&mt=8",
  );
});

test("exported static HTML pages include pt=128819273 and ct= on App Store links", () => {
  for (const rel of [
    "../../out/ja/index.html",
    "../../out/en/index.html",
    "../../out/ja/try/index.html",
    "../../out/ja/guides/youtube-captions-iphone/index.html",
  ]) {
    const html = readFileSync(new URL(rel, import.meta.url), "utf8");
    assert.ok(html.includes("pt=128819273"), `missing pt=128819273 in ${rel}`);
    assert.ok(html.includes("ct="), `missing ct= in ${rel}`);
  }
});

test("featured decks include everyday-english-phrases and all 9 official en-ja slugs", () => {
  assert.ok(FEATURED_DECKS.length >= 9);
  assert.equal(FEATURED_DECKS[0].slug, "everyday-english-phrases");
  assert.equal(new Set(FEATURED_DECKS.map((d) => d.slug)).size, FEATURED_DECKS.length);
  assert.equal(new Set(FEATURED_DECKS.map((d) => d.deckId)).size, FEATURED_DECKS.length);
});

test("phrase directory, hub, quiz, compares, topics, and phrase pages render valid SEO HTML with facade player", async () => {
  const dirRes = await call(onPhrasesGet, "/phrases", []);
  assert.equal(dirRes.status, 200);
  assert.match(await dirRes.text(), /<h1[^>]*>動画フレーズ辞書<\/h1>/);

  const hubRes = await call(onPhrasesGet, "/phrases/en-ja", ["en-ja"]);
  assert.equal(hubRes.status, 200);
  const hubHtml = await hubRes.text();
  assert.equal(hubHtml.match(/<h1/g)?.length, 1);
  assert.ok(hubHtml.includes('id="phrase-search"'));
  assert.ok(hubHtml.includes('id="phrase-saved"'));
  assert.ok(hubHtml.includes('id="preview-save"'));
  assert.ok(hubHtml.includes('data-aliases="割り勘'));
  assert.ok(hubHtml.includes('要するに、コーヒー'));
  assert.ok(!hubHtml.includes('id="lexa-locale-toggle"'));
  assert.ok(hubHtml.indexOf('id="phrase-search"') < hubHtml.indexOf('data-phrase-card'));
  assert.equal(hubHtml.match(/data-phrase-card/g)?.length, WEB_CORPUS_EN_JA.phrases.length);
  assert.equal(hubHtml.match(/data-play-phrase/g)?.length, WEB_CORPUS_EN_JA.phrases.filter(p => p.clips.length).length);
  assert.ok(!hubHtml.includes("<iframe"));
  assert.ok(hubHtml.includes('id="phrase-preview"'));
  assert.ok(hubHtml.includes('pt=128819273'));
  assert.ok(hubHtml.includes('ct=web_phrase_hub'));

  const quizRes = await call(onPhrasesGet, "/phrases/en-ja/quiz", ["en-ja", "quiz"]);
  assert.equal(quizRes.status, 200);
  assert.ok((await quizRes.text()).includes('id="quiz-cards-data"'));

  // Spot-check all compares, all topics, and a broad sample + all legacy phrases.
  for (const c of WEB_CORPUS_EN_JA.compares) {
    const res = await call(onPhrasesGet, `/phrases/en-ja/compare/${c.slug}`, ["en-ja", "compare", c.slug]);
    assert.equal(res.status, 200, c.slug);
    const html = await res.text();
    assert.equal(html.match(/<h1/g)?.length, 1, c.slug);
    assert.ok(!html.includes("<iframe"), `no raw iframe on ${c.slug}`);
    assert.ok(html.includes(`rel="canonical" href="https://lexa-learn.com/phrases/en-ja/compare/${c.slug}"`));
  }

  for (const t of WEB_CORPUS_EN_JA.topics) {
    const res = await call(onPhrasesGet, `/phrases/en-ja/topic/${t.slug}`, ["en-ja", "topic", t.slug]);
    assert.equal(res.status, 200, t.slug);
    const html = await res.text();
    assert.equal(html.match(/<h1/g)?.length, 1, t.slug);
    assert.ok(html.includes(`rel="canonical" href="https://lexa-learn.com/phrases/en-ja/topic/${t.slug}"`));
  }

  const phraseSample = WEB_CORPUS_EN_JA.phrases.filter((p, i) => i < 70 || i % 25 === 0);
  assert.ok(WEB_CORPUS_EN_JA.phrases.length >= 500);
  for (const p of phraseSample) {
    const res = await call(onPhrasesGet, `/phrases/en-ja/${p.slug}`, ["en-ja", p.slug]);
    assert.equal(res.status, 200, p.slug);
    const html = await res.text();
    assert.equal(html.match(/<h1/g)?.length, 1, p.slug);
    assert.ok(html.includes(`rel="canonical" href="https://lexa-learn.com/phrases/en-ja/${p.slug}"`), p.slug);
    assert.ok(html.includes('"@type":"DefinedTerm"'), p.slug);
    assert.ok(html.includes('"@type":"LearningResource"'), p.slug);
    assert.ok(!html.includes("<iframe"), `no raw iframe on ${p.slug}`);
    assert.ok(!html.includes("undefined"), `undefined text leaked on ${p.slug}`);
    assert.ok(html.includes("pt=128819273"), p.slug);
    assert.ok(html.includes("ct=web_phrase_en_ja"), p.slug);
  }
});

test("scenes hub and detail pages render clickable looping transcripts with facade player", async () => {
  const redir = await call(onScenesGet, "/scenes", []);
  assert.equal(redir.status, 301);
  assert.equal(redir.headers.get("location"), "https://lexa-learn.com/scenes/en-ja");

  const hubRes = await call(onScenesGet, "/scenes/en-ja", ["en-ja"]);
  assert.equal(hubRes.status, 200);
  assert.ok(WEB_CORPUS_EN_JA.scenes.length >= 70);

  for (const s of WEB_CORPUS_EN_JA.scenes.slice(0, 15)) {
    const res = await call(onScenesGet, `/scenes/en-ja/${s.slug}`, ["en-ja", s.slug]);
    assert.equal(res.status, 200, s.slug);
    const html = await res.text();
    assert.equal(html.match(/<h1/g)?.length, 1, s.slug);
    assert.ok(html.includes('"@type":"VideoObject"'), s.slug);
    assert.ok(html.includes("data-line-idx=\"0\""), s.slug);
    assert.ok(!html.includes("<iframe"), `no raw iframe on ${s.slug}`);
    assert.ok(html.includes("pt=128819273"), s.slug);
    assert.ok(html.includes("ct=web_scene_en_ja"), s.slug);
  }
});

test("sitemap excludes legacy /learn URLs, has zero duplicates, and includes new canonical pages", () => {
  const xml = buildSitemapXml([]);
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.equal(new Set(locs).size, locs.length, "sitemap must not contain duplicate <loc> entries");
  assert.ok(
    !locs.some((u) => {
      const p = new URL(u).pathname;
      return p === "/learn" || p.startsWith("/learn/");
    }),
    "sitemap must not list redirected /learn URLs",
  );
  for (const required of [
    "https://lexa-learn.com/",
    "https://lexa-learn.com/ja/",
    "https://lexa-learn.com/en/",
    "https://lexa-learn.com/ja/try/",
    "https://lexa-learn.com/en/try/",
    "https://lexa-learn.com/ja/guides/",
    "https://lexa-learn.com/en/guides/",
    "https://lexa-learn.com/phrases",
    "https://lexa-learn.com/phrases/en-ja",
    "https://lexa-learn.com/phrases/en-ja/quiz",
    "https://lexa-learn.com/scenes/en-ja",
  ]) {
    assert.ok(locs.includes(required), `missing ${required}`);
  }
  assert.ok(existsSync(new URL("../../out/ja/try/index.html", import.meta.url)));
  assert.ok(existsSync(new URL("../../out/en/try/index.html", import.meta.url)));
});

test("Wave 1A quality: sensitive auto-phrases removed, senses aligned, comedy hub curated", async () => {
  const bySlug = new Map(WEB_CORPUS_EN_JA.phrases.map((p) => [p.slug, p]));
  assert.ok(!bySlug.has("have-sex"), "have-sex must not be published");
  assert.ok(!bySlug.has("damn-it"), "damn-it must not be published");
  assert.ok(bySlug.has("fair-enough"), "fair-enough should be included");
  assert.ok(bySlug.has("lock-in"), "lock-in should be included");

  const comeOn = bySlug.get("come-on");
  assert.ok(comeOn);
  assert.equal(comeOn.primarySenseId, "en.x.come_on.1");
  assert.ok(comeOn.clips.length >= 1);
  assert.ok(comeOn.clips.every((c) => c.senseId === "en.x.come_on.1"));
  assert.ok((comeOn.senses?.length ?? 0) >= 3);

  const comeOnRes = await call(onPhrasesGet, "/phrases/en-ja/come-on", ["en-ja", "come-on"]);
  const comeOnHtml = await comeOnRes.text();
  assert.ok(comeOnHtml.includes("id=\"senses\""));
  assert.ok(comeOnHtml.includes("en.x.come_on.6"));

  assert.ok(bySlug.get("do-laundry")?.clips.some(c => /do the laundry/i.test(c.en)));
  const iMean = bySlug.get("i-mean");
  assert.ok(iMean);
  assert.deepEqual(iMean.clips.map(c => c.videoId), ["XHokHOQic8s", "PGKlaVDv2tk"]);
  assert.equal(iMean.senses?.length, 6);
  assert.ok(iMean.senses!.every((s) => s.clips.length >= 1));

  const comedyTopic = WEB_CORPUS_EN_JA.topics.find((t) => t.slug === "comedy");
  assert.ok(comedyTopic);
  assert.equal(comedyTopic.topicKind, "pragmatic");
  for (const banned of ["on-time", "work-with", "write-down", "nice-to-meet-you", "have-sex"]) {
    assert.ok(!comedyTopic.phraseSlugs.includes(banned), `comedy hub must not include ${banned}`);
  }
  assert.ok(WEB_CORPUS_EN_JA.topics.some((t) => t.slug === "agreement-nuance" && t.topicKind === "pragmatic"));
  assert.ok(WEB_CORPUS_EN_JA.topics.some((t) => t.slug === "tone-reactions" && t.topicKind === "pragmatic"));

  const fairEnough = bySlug.get("fair-enough");
  assert.ok(fairEnough?.senses?.some((s) => s.craftedExample && s.clips.length === 0));
  const feRes = await call(onPhrasesGet, "/phrases/en-ja/fair-enough", ["en-ja", "fair-enough"]);
  assert.ok((await feRes.text()).includes("オリジナル会話例"));

  const getUp = bySlug.get("get-up");
  assert.ok(getUp);
  assert.equal(getUp.primarySenseId, "en.x.get_up.1");
  assert.ok(getUp.clips.every((c) => c.senseId === "en.x.get_up.1"));
});

function playerFixture(preview = false, firstStart = 1) {
  const source = readFileSync(new URL("../../public/lexa-player.js", import.meta.url), "utf8");

  function makeEl(tag = "div") {
    const attrs = new Map<string, string>();
    const listeners = new Map<string, Array<(ev?: unknown) => void>>();
    const classes = new Set<string>();
    const el: Record<string, any> = {
      tagName: tag.toUpperCase(),
      dataset: {},
      hidden: false,
      textContent: "",
      innerHTML: "",
      href: "",
      children: [] as any[],
      style: {},
      classList: {
        add: (...names: string[]) => names.forEach((n) => classes.add(n)),
        remove: (...names: string[]) => names.forEach((n) => classes.delete(n)),
        toggle: (name: string, force?: boolean) => {
          const next = force === undefined ? !classes.has(name) : force;
          if (next) classes.add(name);
          else classes.delete(name);
        },
        contains: (name: string) => classes.has(name),
      },
      setAttribute: (k: string, v: string) => {
        attrs.set(k, v);
        if (k === "href") el.href = v;
      },
      getAttribute: (k: string) => (k === "href" ? el.href || null : attrs.get(k) ?? null),
      removeAttribute: (k: string) => {
        attrs.delete(k);
        if (k === "href") el.href = "";
      },
      addEventListener: (type: string, fn: (ev?: unknown) => void) => {
        const list = listeners.get(type) ?? [];
        list.push(fn);
        listeners.set(type, list);
      },
      trigger: (type: string) => {
        for (const fn of listeners.get(type) ?? []) fn({ stopPropagation() {}, target: el, currentTarget: el });
      },
      append: (...nodes: any[]) => el.children.push(...nodes),
      replaceChildren: (...nodes: any[]) => {
        el.children = [...nodes];
      },
      querySelector: () => null,
      querySelectorAll: () => [],
    };
    return el;
  }

  const sceneLink = makeEl("a");
  sceneLink.hidden = true;
  const tab0 = makeEl("button");
  const tab1 = makeEl("button");
  const enEl = makeEl("p");
  const jaEl = makeEl("p");
  const sourceEl = makeEl("div");
  const subWrap = makeEl("div");
  const stage = makeEl("div");
  const facadeImg = makeEl("img");
  const facade = makeEl("button");
  facade.querySelector = (sel: string) => (sel === "img" ? facadeImg : null);
  const dataScript = makeEl("script");
  dataScript.textContent = JSON.stringify({
    scenes: [
      {
        clipId: "en-with-scene",
        sceneSlug: "en-abc-01",
        videoId: "abcdefghijk",
        clipStart: 0,
        clipEnd: 20,
        lineStart: firstStart,
        lineEnd: firstStart + 4,
        en: "To be honest, yes.",
        ja: "正直、はい。",
        channel: "Channel A",
        orientation: "landscape",
        tokens: [],
      },
      {
        clipId: "en-without-scene",
        videoId: "lmnopqrstuv",
        clipStart: 0,
        clipEnd: 20,
        lineStart: 2,
        lineEnd: 6,
        en: "To be honest, maybe.",
        ja: "正直、たぶん。",
        channel: "Channel B",
        orientation: "landscape",
        tokens: [],
      },
    ],
  });

  const playerRoot = makeEl("section");
  const fallback = makeEl();
  fallback.hidden = true;
  playerRoot.closest = () => preview ? {} : null;
  playerRoot.id = "player-test";
  playerRoot.querySelector = (sel: string) => {
    const map: Record<string, any> = {
      "script.lexa-player-data": dataScript,
      ".lexa-stage": stage,
      ".lexa-player-fallback": fallback,
      ".lexa-facade": facade,
      ".lexa-sub-wrap": subWrap,
      ".lexa-sub-en": enEl,
      ".lexa-sub-ja": jaEl,
      ".lexa-source-line": sourceEl,
      ".lexa-full-scene-link": sceneLink,
    };
    return map[sel] ?? null;
  };
  playerRoot.querySelectorAll = (sel: string) => (sel === "[data-scene-idx]" ? [tab0, tab1] : []);

  const tray = makeEl("div");
  tray.querySelector = () => makeEl("div");
  const documentMock = {
    readyState: "complete",
    documentElement: { lang: "ja" },
    body: makeEl("body"),
    head: makeEl("head"),
    createElement: makeEl,
    createTextNode: (text: string) => ({ textContent: text }),
    getElementById: (id: string) => (id === "lexa-review-tray" ? tray : null),
    querySelector: () => null,
    querySelectorAll: (sel: string) => (sel === ".lexa-player" ? [playerRoot] : []),
    addEventListener() {},
  };

  const loads: string[] = [];
  const starts: number[] = [];
  const seeks: number[] = [];
  let clock = 0;
  let tick = () => {};
  const timers = new Map<number, () => void>();
  let timerId = 0;
  let events: Record<string, (ev: unknown) => void> = {};
  class Player {
    constructor(_mount: unknown, options: {events: typeof events}) {
      events = options.events;
      queueMicrotask(() => events.onReady({target: this}));
    }
    loadVideoById(opts: {videoId: string; startSeconds: number}) { loads.push(opts.videoId); starts.push(opts.startSeconds); }
    setPlaybackRate() {}
    getCurrentTime() { return clock; }
    getPlayerState() { return 1; }
    seekTo(t: number) { seeks.push(t); }
    playVideo() {}
  }
  vm.runInNewContext(source, {
    window: { YT: { Player, PlayerState: { PLAYING: 1, PAUSED: 2, BUFFERING: 3, ENDED: 0 } } },
    document: documentMock,
    navigator: { doNotTrack: "1" },
    location: { pathname: "/phrases/en-ja/to-be-honest" },
    localStorage: { getItem: () => null, setItem() {} },
    fetch: async () => new Response(null, { status: 204 }),
    URL,
    setTimeout: (fn: () => void, ms: number) => {
      if (ms === 9000) timers.set(++timerId, fn);
      return timerId;
    },
    clearTimeout(id: number) { timers.delete(id); },
    setInterval: (fn: () => void) => { tick = fn; return 1; },
    clearInterval() {},
  });

  return { tab0, tab1, sceneLink, facade, loads, starts, fallback, enEl,
    seeks,
    sample: (time: number) => { clock = time; tick(); },
    state: (data: number) => events.onStateChange({data}),
    expire: () => [...timers].forEach(([id, fn]) => { timers.delete(id); fn(); }),
    error: (data: number) => events.onError({data}) };
}

test("preview retries an unavailable embed once with the correct subtitles", async () => {
  const fixture = playerFixture(true);
  fixture.facade.trigger("click");
  await new Promise(resolve => setTimeout(resolve, 0));
  fixture.error(150);
  assert.deepEqual(fixture.loads, ["lmnopqrstuv"]);
  assert.equal(fixture.enEl.textContent, "To be honest, maybe.");
  assert.equal(fixture.fallback.hidden, true);
  fixture.error(101);
  assert.equal(fixture.fallback.hidden, false);
  assert.equal(fixture.loads.length, 1);
});

test("lexa-player hides and clears the full-scene link when switching to a clip without sceneSlug", () => {
  const { tab0, tab1, sceneLink } = playerFixture();
  assert.equal(sceneLink.hidden, false);
  assert.equal(sceneLink.href, "/scenes/en-ja/en-abc-01");

  tab1.trigger("click");
  assert.equal(sceneLink.hidden, true);
  assert.equal(sceneLink.href, "");

  tab0.trigger("click");
  assert.equal(sceneLink.hidden, false);
  assert.equal(sceneLink.href, "/scenes/en-ja/en-abc-01");
});

test("preview recovers from a stalled seek but respects a deliberate pause", async () => {
  const fixture = playerFixture(true);
  fixture.facade.trigger("click");
  await new Promise(resolve => setTimeout(resolve, 0));
  fixture.state(1);
  fixture.sample(1.2);
  fixture.state(3);
  fixture.state(2);
  fixture.expire();
  assert.deepEqual(fixture.loads, []);
  fixture.state(1);
  fixture.sample(1.2);
  fixture.state(3);
  fixture.expire();
  assert.deepEqual(fixture.loads, ["lmnopqrstuv"]);
});

test("every phrase has an embed and known blocked previews stay out of the list", () => {
  assert.equal(WEB_CORPUS_EN_JA.phrases.length, 510);
  for (const phrase of WEB_CORPUS_EN_JA.phrases) {
    assert.ok(phrase.clips.length, phrase.slug);
    for (const clip of phrase.clips) {
      assert.ok(!["7X_Sq-7y9DE", "QNm4hEhQjb0", "S7csvsfczYk"].includes(clip.videoId), phrase.slug);
    }
  }
});

test("each dictionary page has distinct usage, a bilingual exchange and relevant links", async () => {
  const entries = WEB_CORPUS_EN_JA.phrases;
  const slugs = new Set(entries.map(p => p.slug));
  const notes = new Set<string>();
  const linked = new Set<string>();
  for (const { slug } of entries) {
    const res = await call(onPhrasesGet, "/phrases/en-ja/" + slug, ["en-ja", slug]);
    const html = await res.text();
    const note = html.match(/<p class="usage-note">([^<]+)<\/p>/)?.[1];
    assert.ok(note && note.length > 18, slug);
    assert.ok(!notes.has(note), slug);
    notes.add(note);
    assert.equal(html.match(/class="exchange-line"/g)?.length, 2, slug);
    assert.ok(html.includes('class="usage-contrast"'), slug);
    const exchange = html.split('class="lexa-panel phrase-guide"')[1].split("</section>")[0];
    assert.ok(exchange.includes("<mark>"), slug);
    assert.equal(exchange.match(/data-say-lang="en-US"/g)?.length, 2, slug);
    assert.ok(!html.includes("意味がスッと入ってきます"), slug);
    const related = html.split("あわせて覚えたい英語表現")[1] || "";
    for (const [, target] of related.matchAll(/class="lexa-phrase-card" href="\/phrases\/en-ja\/([^"]+)"/g)) {
      assert.ok(slugs.has(target) && target !== slug, slug + " -> " + target);
      linked.add(target);
    }
  }
  assert.ok(linked.size > entries.length / 2, String(linked.size));
});

test("dictionary browse pages are reachable, canonical and cover the corpus", async () => {
  const root = "/phrases/en-ja";
  const home = await (await call(onPhrasesGet, root, ["en-ja"])).text();
  const sitemap = buildSitemapXml([]);
  for (const key of ["japanese", "topic", "compare", "reactions"]) {
    const path = root + "/" + key;
    const res = await call(onPhrasesGet, path, ["en-ja", key]);
    assert.equal(res.status, 200, key);
    const html = await res.text();
    assert.ok(home.includes('href="' + path + '"'));
    assert.ok(sitemap.includes("<loc>https://lexa-learn.com" + path + "</loc>"));
    assert.ok(html.includes('rel="canonical" href="https://lexa-learn.com' + path + '"'));
    const targets = key === "topic" ? WEB_CORPUS_EN_JA.topics : key === "compare" ? WEB_CORPUS_EN_JA.compares : key === "japanese" ? WEB_CORPUS_EN_JA.phrases : [];
    for (const { slug } of targets) assert.ok(html.includes('href="' + (key === "japanese" ? root : path) + "/" + slug + '"'), slug);
    if (key === "reactions") assert.ok(html.includes(root + "/fair-enough"));
  }
});

test("localized dictionaries have distinct language pairs, searchable entries and playable detail payloads", async () => {
  const directory = await (await call(onPhrasesGet, "/phrases")).text();
  const sitemap = buildSitemapXml([]);
  for (const pair of ["ko-ja","ja-en","de-ja","ru-ja","es-ja"]) {
    const [learning, native] = pair.split("-");
    const root = "/phrases/" + pair;
    assert.ok(directory.includes('href="' + root + '"'), pair);
    const index = await (await call(onPhrasesGet, root, [pair])).text();
    assert.ok(index.includes('<html lang="' + native + '"'));
    const links = Array.from(index.matchAll(new RegExp('href="' + root + '/([^"]+)"', 'g')), m => m[1]);
    let videos = 0;
    assert.ok(links.length >= 60, pair);
    assert.equal(links.length, new Set(links).size);
    for (const slug of links) {
      const path = root + "/" + slug;
      const res = await call(onPhrasesGet, path, [pair, slug]);
      assert.equal(res.status, 200);
      assert.ok(sitemap.includes(path + "</loc>"));
      const html = await res.text();
      assert.ok(html.includes('lang="' + learning + '"'));
      if (!html.includes('class="lexa-player-data"')) {
        assert.ok(html.includes('data-say-lang="' + learning + '"'));
        assert.ok(html.includes('https://www.youtube.com/watch?v='));
        continue;
      }
      videos++;
      const data = JSON.parse(html.match(/class="lexa-player-data">([^<]+)/)?.[1] ?? "null");
      assert.equal(data.learning, learning);
      assert.ok(data.scenes.every((s: any) => s.lineStart >= 0 && s.lineEnd > s.lineStart && s.en && s.ja && s.videoId));
    }
    assert.equal(videos, 60);
    assert.equal((await call(onPhrasesGet, root + "/oops", [pair, "oops"])).status, 404);
  }
});

test("detail pages also switch to another clip when a publisher disallows embedding", async () => {
  const f = playerFixture();
  f.facade.trigger("click");
  await new Promise(resolve => setTimeout(resolve, 0));
  f.error(150);
  assert.deepEqual(f.loads, ["lmnopqrstuv"]);
  assert.equal(f.fallback.hidden, true);
  f.error(101);
  assert.equal(f.fallback.hidden, false);
});

test("initial seek timeout retries the selected segment once before switching", async () => {
  const f = playerFixture(true, 878.96);
  f.facade.trigger("click");
  await new Promise(resolve => setTimeout(resolve, 0));
  f.state(3);
  f.expire();
  assert.deepEqual(f.loads, ["abcdefghijk"]);
  assert.deepEqual(f.starts, [878.96]);
  f.expire();
  assert.deepEqual(f.loads, ["abcdefghijk", "lmnopqrstuv"]);
});

test("a PLAYING event at the start of the source does not count as a successful seek", async () => {
  const f = playerFixture(true, 24.39);
  f.facade.trigger("click");
  await new Promise(resolve => setTimeout(resolve, 0));
  f.state(1);
  f.sample(0);
  f.sample(0.12);
  f.sample(0.25);
  f.sample(0.41);
  assert.deepEqual(f.seeks, [24.39, 24.39]);
  f.sample(24.42);
  f.sample(24.65);
  f.expire();
  assert.deepEqual(f.loads, []);
});
