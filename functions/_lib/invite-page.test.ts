import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const html = readFileSync(new URL("../../public/referral-invite/index.html", import.meta.url), "utf8");
const script = html.match(/<script>([\s\S]*)<\/script>/)![1];

type Element = Record<string, unknown> & { onclick?: () => Promise<unknown> };

function open(language: string | string[], search: string, clipboardFails = false) {
  const elements: Record<string, Element> = {};
  const copies: string[] = [];
  const navigations: string[] = [];
  const root: Record<string, unknown> = {};
  const element = (id: string) => (elements[id] ??= { hidden: id === "fallback", remove() { this.removed = true; } });
  vm.runInNewContext(script, {
    navigator: {
      language: Array.isArray(language) ? language[0] : language,
      languages: Array.isArray(language) ? language : undefined,
      clipboard: { writeText: async (value: string) => { if (clipboardFails) throw Error("denied"); copies.push(value); } },
    },
    document: { getElementById: element, documentElement: root },
    location: { search, assign: (url: string) => navigations.push(url) },
    URLSearchParams,
    encodeURIComponent,
  });
  return { element, copies, navigations, root };
}

test("copies the code before leaving for the App Store", async () => {
  const page = open("ja-JP", "?code=abcdef123456");
  assert.equal(page.element("code").textContent, "LEXA_REF_ABCDEF123456");
  assert.equal(page.element("open").href, "lexa://invite?code=ABCDEF123456");
  assert.deepEqual(page.copies, [], "nothing is copied before a tap");
  await page.element("store").onclick!();
  assert.deepEqual(page.copies, ["LEXA_REF_ABCDEF123456"]);
  assert.deepEqual(page.navigations, ["https://apps.apple.com/app/id6772115459"]);
});

test("stays on the page when the code could not be copied", async () => {
  const page = open("en-US", "?code=ABCDEF123456", true);
  await page.element("store").onclick!();
  assert.deepEqual(page.navigations, []);
  assert.equal(page.element("fallback").hidden, false);
  assert.match(String(page.element("status").textContent), /Couldn’t copy/);
});

test("offers nothing for a link without a valid code", () => {
  for (const search of ["", "?code=bad", "?code=ABCDEF12345G", "?code=ABCDEF1234567"]) {
    const page = open("en-US", search);
    assert.equal(page.element("store").disabled, true, search);
    assert.equal(page.element("copy").disabled, true, search);
    assert.equal(page.element("open").removed, true, search);
    assert.equal(page.element("card").hidden, true, search);
    assert.match(String(page.element("status").textContent), /isn’t valid/, search);
  }
});

test("follows the browser's language, with English for the rest", () => {
  const cases: Record<string, [string, RegExp]> = {
    "ja": ["ja", /招待が届きました/],
    "zh-CN": ["zh-Hans", /邀请你/],
    "zh-Hans-CN": ["zh-Hans", /邀请你/],
    "zh-TW": ["zh-Hant", /邀請你/],
    "zh-Hant-HK": ["zh-Hant", /邀請你/],
    "ko-KR": ["en", /invited you/],
  };
  for (const [language, [locale, title]] of Object.entries(cases)) {
    const page = open(language, "?code=ABCDEF123456");
    assert.equal(page.root.lang, locale, language);
    assert.match(String(page.element("title").textContent), title, language);
  }
});

test("every language has every line, and none promises a number of days", () => {
  const texts = vm.runInNewContext(script.match(/const texts = (\{[\s\S]*?\n\});/)![1].replace(/^/, "(") + ")");
  const keys = Object.keys(texts.en).sort();
  for (const [locale, lines] of Object.entries<Record<string, string>>(texts)) {
    assert.deepEqual(Object.keys(lines).sort(), keys, locale);
    // The award's length is the server's setting; only the seven-day window is fixed.
    for (const line of Object.values(lines)) assert.doesNotMatch(line.replace(/7|seven/g, ""), /\d/, locale);
  }
});

test("the address the app shares reaches the page and opens the app", () => {
  const redirects = readFileSync(new URL("../../public/_redirects", import.meta.url), "utf8");
  assert.match(redirects, /^\/invite\s+\/referral-invite\/\s+200$/m);
  assert.match(redirects, /^\/invite\/\s+\/referral-invite\/\s+200$/m);
  const association = JSON.parse(readFileSync(new URL("../../public/.well-known/apple-app-site-association", import.meta.url), "utf8"));
  const paths = association.applinks.details[0].components.map((component: Record<string, string>) => component["/"]);
  assert.ok(paths.includes("/invite"));
});

test("the inviter's language wins, then any language of the browser the page has", () => {
  const cases: [string[], string, string][] = [
    [["en-US", "ja-JP"], "", "ja"],
    [["en-US", "fr-FR"], "", "en"],
    [["ko-KR", "zh-TW", "ja"], "", "zh-Hant"],
    [["en-US"], "&lang=ja", "ja"],
    [["ja-JP"], "&lang=en", "en"],
    [["ja-JP"], "&lang=zh-Hans", "zh-Hans"],
    [["ja-JP"], "&lang=zh-Hant", "zh-Hant"],
    [["ja-JP"], "&lang=xx", "ja"],
  ];
  for (const [languages, lang, locale] of cases) {
    const page = open(languages, "?code=ABCDEF123456" + lang);
    assert.equal(page.root.lang, locale, languages.join(",") + lang);
    assert.equal(page.element("code").textContent, "LEXA_REF_ABCDEF123456");
  }
});
