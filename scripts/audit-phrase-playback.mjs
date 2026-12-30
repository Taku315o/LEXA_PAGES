// Live opt-in check. Run against the local Pages preview with a *fresh* Chrome profile:
// RESULTS=checks.jsonl QA_TMP=/path/to/scratch node --experimental-strip-types scripts/audit-phrase-playback.mjs
// Requires Playwright Core (or PLAYWRIGHT_MODULE=/absolute/path/to/playwright-core/index.mjs).
// ONLY=long-story-short,i-mean restricts the run. SCENE=2 checks just second scenes.
import { appendFileSync, mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { createServer } from "node:net";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { setTimeout as wait } from "node:timers/promises";
import { WEB_CORPUS_EN_JA } from "../functions/_lib/corpus-generated.ts";

const { RESULTS, QA_TMP, ONLY, SCENE, CHROME, PLAYWRIGHT_MODULE, PREVIEW_URL } = process.env;
if (!RESULTS || !QA_TMP) throw new Error("Set RESULTS and QA_TMP");
const url = new URL("/phrases/en-ja", PREVIEW_URL || "http://127.0.0.1:4179");
if (!["127.0.0.1", "localhost"].includes(url.hostname)) throw new Error("Use a local preview");
const phrases = WEB_CORPUS_EN_JA.phrases.filter(p => !ONLY || ONLY.split(",").includes(p.slug));
const jobs = phrases.flatMap(p => p.clips.map((c, i) => ({ p, c, i })))
  .filter(({ i }) => !SCENE || Number(SCENE) === i + 1);
if (!jobs.length) throw new Error("No matching scenes");
const { chromium } = await import(PLAYWRIGHT_MODULE || "playwright-core");
// Select an unused loopback port for a dedicated local QA browser.
const probe = createServer();
probe.listen(0, "127.0.0.1");
await once(probe, "listening");
const { port } = probe.address();
await new Promise(resolve => probe.close(resolve));
const profile = mkdtempSync(join(QA_TMP, "lexa-playback-"));
const chrome = spawn(CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", [
  "--remote-debugging-port=" + port, "--no-first-run", "--no-default-browser-check",
  "--mute-audio", "--user-data-dir=" + profile, "about:blank",
], { stdio: "ignore" });
let launchError;
chrome.on("error", e => { launchError = e; });

async function connect() {
  // Headless runs showed false negatives on deep seeks. Use a regular browser.
  for (let i = 0; i < 60; i++) {
    await wait(300);
    if (launchError) throw launchError;
    if (chrome.exitCode !== null) throw new Error("Chrome exited before connecting");
    const endpoint = "http://127.0.0.1:" + port;
    const ready = await fetch(endpoint + "/json/version").then(r => r.ok).catch(() => false);
    if (ready) return chromium.connectOverCDP(endpoint);
  }
  throw new Error("Chrome did not start");
}

async function check(page, { p, c, i }) {
  await page.locator("#phrase-search").fill(p.term);
  await page.locator('[data-phrase-card][href="/phrases/en-ja/' + p.slug + '"]').click();
  const dialog = page.locator("#phrase-preview");
  await dialog.locator(".lexa-sub-en").waitFor({ state: "attached" });
  if (i) await dialog.locator('[data-scene-idx="' + i + '"]').click();
  let first;
  const started = Date.now();
  while (Date.now() - started < 14000) {
    await wait(200);
    if (await dialog.locator(".lexa-player-fallback").isVisible()) return { status: "fallback" };
    const selected = await dialog.locator("[data-scene-idx][aria-selected=true]").getAttribute("data-scene-idx", { timeout: 600 }).catch(() => null);
    if (Number(selected) !== i) return { status: "changed-scene" };
    const frame = page.frames().find(f => f.url().startsWith("https://www.youtube-nocookie.com/embed/"));
    if (!frame) continue;
    const sample = await frame.evaluate(() => {
      const v = document.querySelector("video");
      if (!v?.videoWidth || v.paused) return;
      const q = v.getVideoPlaybackQuality();
      return { time: v.currentTime, frames: q.totalVideoFrames - q.droppedVideoFrames };
    }).catch(() => null);
    if (!sample || !sample.frames || sample.time < c.lineStart - 0.08 || sample.time > c.lineEnd + 0.08) continue;
    if (!first || sample.time < first.time) first = sample;
    if (sample.time - first.time > 0.15 && sample.frames - first.frames >= 3) {
      return { status: "played", from: first.time, to: sample.time, frames: sample.frames - first.frames };
    }
  }
  return { status: "timeout" };
}

let failures = 0;
try {
  const browser = await connect();
  const page = browser.contexts()[0].pages()[0];
  page.setDefaultTimeout(6000);
  const reset = () => page.goto(url.href, { waitUntil: "domcontentloaded", timeout: 30000 });
  const errors = [];
  await page.exposeFunction("recordPlayerError", code => errors.push(code));
  await page.addInitScript(() => {
    if (window !== top) return;
    addEventListener("message", e => {
      if (e.origin !== "https://www.youtube-nocookie.com" ||
          e.source !== document.querySelector("#phrase-preview iframe")?.contentWindow) return;
      try {
        const msg = JSON.parse(e.data);
        if (msg.event === "onError") window.recordPlayerError(msg.info);
      } catch {}
    });
  });
  await reset();
  for (const job of jobs) {
    const { p, c, i } = job;
    errors.length = 0;
    const at = new Date().toISOString();
    const result = await check(page, job).catch(e => ({ status: "test-error", reason: e.message.slice(0, 160) }));
    if (result.status !== "played") failures++;
    appendFileSync(RESULTS, JSON.stringify({
      slug: p.slug, scene: i + 1, videoId: c.videoId, start: c.lineStart, end: c.lineEnd,
      at, ...result, errors,
    }) + "\n");
    if (result.status === "test-error") await reset();
    else {
      await page.locator("#phrase-preview header button").click();
      await page.locator("#phrase-preview").waitFor({ state: "hidden" });
    }
  }
  console.log({ checked: jobs.length, failures });
  if (failures) process.exitCode = 1;
  await browser.close();
} finally {
  if (chrome.pid && chrome.exitCode === null && !chrome.signalCode) {
    const exited = once(chrome, "exit");
    chrome.kill();
    await exited;
  }
  rmSync(profile, { recursive: true, force: true, maxRetries: 3 });
}
