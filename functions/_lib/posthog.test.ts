import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { onRequestPost as onStorePost } from "../events/store/[source].ts";
import { captureWebPostHogEvent, sanitizeWebProps } from "./posthog.ts";

const TEST_ENV = { POSTHOG_PROJECT_TOKEN: "phc_test_token" };

test("captureWebPostHogEvent honors DNT and Sec-GPC opt-out headers", async () => {
  let called = 0;
  const mockFetch = (async () => {
    called++;
    return new Response("ok", { status: 200 });
  }) as unknown as typeof fetch;

  const dntRes = await captureWebPostHogEvent(
    {
      request: new Request("https://lexa-learn.com/events/store/articles", {
        method: "POST",
        headers: { DNT: "1" },
      }),
      env: TEST_ENV,
    },
    "web_store_clicked",
    { source: "articles" },
    mockFetch,
  );
  assert.deepEqual(dntRes, { sent: false, reason: "opt_out" });

  const gpcRes = await captureWebPostHogEvent(
    {
      request: new Request("https://lexa-learn.com/events/store/articles", {
        method: "POST",
        headers: { "Sec-GPC": "1" },
      }),
      env: TEST_ENV,
    },
    "web_store_clicked",
    { source: "articles" },
    mockFetch,
  );
  assert.deepEqual(gpcRes, { sent: false, reason: "opt_out" });
  assert.equal(called, 0);
});

test("captureWebPostHogEvent disables implicit production token during node --test runs", async () => {
  let called = 0;
  const mockFetch = (async () => {
    called++;
    return new Response("ok", { status: 200 });
  }) as unknown as typeof fetch;

  const res = await captureWebPostHogEvent(
    {
      request: new Request("https://lexa-learn.com/events/store/ja", { method: "POST" }),
      env: {},
    },
    "web_store_clicked",
    { source: "ja" },
    mockFetch,
  );
  assert.deepEqual(res, { sent: false, reason: "missing_token" });
  assert.equal(called, 0);
});

test("captureWebPostHogEvent suppresses non-production origins unless preview flag is set", async () => {
  let called = 0;
  const mockFetch = (async () => {
    called++;
    return new Response("ok", { status: 200 });
  }) as unknown as typeof fetch;

  const res = await captureWebPostHogEvent(
    {
      request: new Request("https://abc123.lexa-pages.pages.dev/events/store/articles", {
        method: "POST",
      }),
      env: TEST_ENV,
    },
    "web_store_clicked",
    { source: "articles" },
    mockFetch,
  );
  assert.deepEqual(res, { sent: false, reason: "non_production_origin" });
  assert.equal(called, 0);
});

test("captureWebPostHogEvent sends EU cookieless payload with personless + GeoIP-disabled flags and sanitizes props", async () => {
  let capturedUrl = "";
  let capturedBody: Record<string, any> = {};
  const mockFetch = (async (url: string, init?: RequestInit) => {
    capturedUrl = url;
    capturedBody = JSON.parse(String(init?.body || "{}"));
    return new Response("ok", { status: 200 });
  }) as unknown as typeof fetch;

  const res = await captureWebPostHogEvent(
    {
      request: new Request("https://lexa-learn.com/events/store/articles", {
        method: "POST",
      }),
      env: TEST_ENV,
    },
    "web_article_viewed",
    {
      article_id: "because-noun",
      article_category: "spoken_grammar",
      bad_free_text: "hello world with spaces and email@example.com",
      $reserved: "drop-me",
    },
    mockFetch,
  );

  assert.equal(res.sent, true);
  assert.equal(capturedUrl, "https://eu.i.posthog.com/capture/");
  assert.equal(capturedBody.event, "web_article_viewed");
  assert.equal(capturedBody.api_key, "phc_test_token");
  assert.match(capturedBody.distinct_id, /^web_anon_/);
  assert.equal(capturedBody.properties.$process_person_profile, false);
  assert.equal(capturedBody.properties.$geoip_disable, true);
  assert.equal(capturedBody.properties.surface, "web");
  assert.equal(capturedBody.properties.build_channel, "web_prod");
  assert.equal(capturedBody.properties.article_id, "because-noun");
  assert.equal(capturedBody.properties.bad_free_text, undefined);
  assert.equal(capturedBody.properties.$reserved, undefined);
});

test("captureWebPostHogEvent logs structured console.error on HTTP 500 or network failure", async () => {
  const errors: string[] = [];
  const origError = console.error;
  console.error = (...args: unknown[]) => errors.push(args.join(" "));
  try {
    const res500 = await captureWebPostHogEvent(
      {
        request: new Request("https://lexa-learn.com/events/store/articles", { method: "POST" }),
        env: TEST_ENV,
      },
      "web_store_clicked",
      { source: "articles" },
      (async () => new Response("err", { status: 500 })) as unknown as typeof fetch,
    );
    assert.deepEqual(res500, { sent: false, reason: "delivery_failed", status: 500 });

    const resNet = await captureWebPostHogEvent(
      {
        request: new Request("https://lexa-learn.com/events/store/articles", { method: "POST" }),
        env: TEST_ENV,
      },
      "web_store_clicked",
      { source: "articles" },
      (async () => {
        throw new Error("timeout");
      }) as unknown as typeof fetch,
    );
    assert.deepEqual(resNet, { sent: false, reason: "delivery_failed", status: 0 });
  } finally {
    console.error = origError;
  }
  assert.equal(errors.length, 2);
  assert.ok(errors[0].includes("posthog_capture_failed"));
  assert.ok(errors[1].includes("timeout"));
});

test("sanitizeWebProps drops unsafe strings and keeps valid primitives", () => {
  assert.deepEqual(
    sanitizeWebProps({
      source: "articles",
      ct: "seo_humor",
      ok: true,
      count: 5,
      unsafe: "a b c",
      dollar: "$bad",
    }),
    { source: "articles", ct: "seo_humor", ok: true, count: 5 },
  );
});

test("store-click.js classifies hub as articles, sends only enriched event on article detail pages, and isolates endpoint test", async () => {
  const hubCalls: string[] = [];
  runInNewContext(readFileSync(new URL("../../public/store-click.js", import.meta.url), "utf8"), {
    document: {
      addEventListener(_: string, handler: (ev: unknown) => void) {
        handler({ target: { closest: () => ({ hostname: "apps.apple.com" }) } });
      },
    },
    location: { pathname: "/phrases/en-ja/articles" },
    fetch: async (url: string) => hubCalls.push(url),
  });
  assert.deepEqual(hubCalls, ["/events/store/articles"]);

  const detailCalls: Array<{ url: string; body?: string }> = [];
  runInNewContext(readFileSync(new URL("../../public/store-click.js", import.meta.url), "utf8"), {
    URL,
    URLSearchParams,
    document: {
      querySelector: (sel: string) =>
        sel === "[data-lexa-article]"
          ? {
              dataset: {
                lexaArticle: "because-noun",
                lexaArticleCategory: "spoken_grammar",
                lexaArticleType: "expression",
              },
            }
          : null,
      addEventListener(_: string, handler: (ev: unknown) => void) {
        handler({
          target: {
            closest: () => ({
              hostname: "apps.apple.com",
              href: "https://apps.apple.com/app/id6772115459?pt=128819273&ct=seo_spoken&mt=8",
            }),
          },
        });
      },
    },
    location: {
      pathname: "/phrases/en-ja/articles/because-noun",
      search: "?utm_source=threads&utm_campaign=launch",
    },
    fetch: async (url: string, init?: { body?: string }) =>
      detailCalls.push({ url, body: init?.body }),
  });
  assert.equal(detailCalls.length, 1, "article detail click must emit only one event");
  assert.equal(detailCalls[0].url, "/events/article/article_store_clicked/because-noun");
  assert.equal(JSON.parse(detailCalls[0].body || "{}").ct, "seo_spoken");

  const origFetch = globalThis.fetch;
  const posthogCalls: string[] = [];
  const pending: Promise<unknown>[] = [];
  globalThis.fetch = (async (url: string | URL) => {
    posthogCalls.push(String(url));
    return new Response("ok", { status: 200 });
  }) as typeof fetch;
  try {
    const res = await onStorePost({
      request: new Request("https://lexa-learn.com/events/store/articles", {
        method: "POST",
        headers: { Origin: "https://lexa-learn.com" },
      }),
      params: { source: "articles" },
      env: TEST_ENV,
      waitUntil(p) {
        pending.push(p);
      },
      async next() {
        throw new Error("unexpected next()");
      },
    });
    assert.equal(res.status, 204);
    await Promise.all(pending);
  } finally {
    globalThis.fetch = origFetch;
  }
  assert.deepEqual(posthogCalls, ["https://eu.i.posthog.com/capture/"]);
});
