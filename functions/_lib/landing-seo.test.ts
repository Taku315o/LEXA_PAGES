import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { buildSitemapXml } from "../sitemap.xml.ts";

const homeUrls = {
  "x-default": "https://lexa-learn.com/",
  ja: "https://lexa-learn.com/ja/",
  en: "https://lexa-learn.com/en/",
};

test("exported home pages agree with sitemap and reciprocal hreflang", () => {
  const sitemap = buildSitemapXml([]);
  for (const [locale, url] of Object.entries(homeUrls)) {
    const directory = locale === "x-default" ? "" : `${locale}/`;
    const html = readFileSync(new URL(`../../out/${directory}index.html`, import.meta.url), "utf8");
    assert.ok(!html.includes("search_term_string"));
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), url);
    assert.ok(html.includes(`rel="canonical" href="${url}"`), url);
    for (const [language, alternate] of Object.entries(homeUrls)) {
      assert.ok(html.includes(`rel="alternate" hrefLang="${language}" href="${alternate}"`), url);
    }
  }
});

test("exported root has product content and language links without a redirect", () => {
  const html = readFileSync(new URL("../../out/index.html", import.meta.url), "utf8");
  assert.ok(!/location\.(?:replace|assign)|http-equiv="refresh"/i.test(html), "Root must not redirect");
  assert.match(html, /<h1[^>]*>LEXA<\/h1>/);
  assert.match(html, /<a[^>]*href="\/ja\/"[^>]*>日本語<\/a>/);
  assert.match(html, /<a[^>]*href="\/en\/"[^>]*>English<\/a>/);
  assert.match(html, /<a[^>]*href="\/decks"[^>]*>Browse vocabulary decks<\/a>/);
});
