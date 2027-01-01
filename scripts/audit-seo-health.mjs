import { dictionaryPaths, renderDictionary } from "../functions/_lib/language-dictionary.ts";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { renderArticleDetailPage, renderArticlesHubPage } from "../functions/_lib/article-page.ts";
import { LAB_ARTICLES_EN_JA } from "../functions/_lib/articles-data.ts";
import { WEB_CORPUS_EN_JA } from "../functions/_lib/corpus-generated.ts";
import {
  renderComparePage,
  renderEnJaPhraseHub,
  renderPhraseDetailPage,
  renderPhraseQuizPage,
  renderTopicHubPage,
} from "../functions/_lib/phrase-page.ts";
import { renderBrowse, sections } from "../functions/_lib/phrase-browse.ts";
import { buildSitemapXml } from "../functions/sitemap.xml.ts";

const SITE = "https://lexa-learn.com";

function extractTag(html, re) {
  const m = html.match(re);
  return m ? m[1].trim() : "";
}

function validateRenderedPage(name, html, validPaths, errors) {
  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) errors.push(`${name}: expected 1 <h1>, got ${h1Count}`);

  const title = extractTag(html, /<title>([^<]+)<\/title>/i);
  if (!title) errors.push(`${name}: missing <title>`);

  const desc = extractTag(html, /<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!desc) errors.push(`${name}: missing meta description`);

  const canonical = extractTag(html, /<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonical.startsWith(`${SITE}/`)) errors.push(`${name}: invalid canonical "${canonical}"`);

  // Parse every JSON-LD script block.
  for (const m of html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
    try {
      JSON.parse(m[1]);
    } catch (err) {
      errors.push(`${name}: invalid JSON-LD (${err.message})`);
    }
  }

  // Check internal /phrases/* and /scenes/* href targets.
  for (const m of html.matchAll(/href="(\/(?:phrases|scenes)\/[^"#?]*)/g)) {
    const target = m[1].replace(/\/+$/, "") || "/";
    if (!validPaths.has(target)) {
      errors.push(`${name}: broken internal link "${target}"`);
    }
  }

  return { title, desc, canonical };
}

export function runOfflineSeoAudit({ fullPhrases = false } = {}) {
  const errors = [];
  const warnings = [];
  const xml = buildSitemapXml([], SITE);
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

  if (new Set(locs).size !== locs.length) {
    errors.push(`Sitemap has duplicate <loc> entries (${locs.length - new Set(locs).size})`);
  }
  for (const loc of locs) {
    const p = new URL(loc).pathname;
    if (p === "/learn" || p.startsWith("/learn/")) {
      errors.push(`Sitemap leaks legacy /learn route: ${loc}`);
    }
  }

  const validPaths = new Set([
    "/phrases",
    ...dictionaryPaths(),
    "/phrases/en-ja",
    "/phrases/en-ja/articles",
    "/phrases/en-ja/quiz",
    ...Array.from(sections.keys(), key => `/phrases/en-ja/${key}`),
    "/scenes",
    "/scenes/en-ja",
    ...WEB_CORPUS_EN_JA.phrases.map((p) => `/phrases/en-ja/${p.slug}`),
    ...WEB_CORPUS_EN_JA.compares.map((c) => `/phrases/en-ja/compare/${c.slug}`),
    ...WEB_CORPUS_EN_JA.topics.map((t) => `/phrases/en-ja/topic/${t.slug}`),
    ...WEB_CORPUS_EN_JA.scenes.map((s) => `/scenes/en-ja/${s.slug}`),
    ...LAB_ARTICLES_EN_JA.map((a) => `/phrases/en-ja/articles/${a.slug}`),
  ]);

  const seenTitles = new Map();
  const seenDescs = new Map();
  const seenIntents = new Map();
  let auditedCount = 0;

  function record(name, meta) {
    auditedCount++;
    if (meta.title) {
      if (seenTitles.has(meta.title)) {
        errors.push(`Duplicate <title>: "${meta.title}" on ${name} and ${seenTitles.get(meta.title)}`);
      } else {
        seenTitles.set(meta.title, name);
      }
    }
    if (meta.desc) {
      if (seenDescs.has(meta.desc)) {
        warnings.push(`Duplicate meta description on ${name} and ${seenDescs.get(meta.desc)}`);
      } else {
        seenDescs.set(meta.desc, name);
      }
    }
  }

  for (const path of dictionaryPaths()) {
    const [, , pair, slug] = path.split("/");
    record(path, validateRenderedPage(path, renderDictionary(pair, slug, SITE), validPaths, errors));
  }
  record("phrases-hub", validateRenderedPage("phrases-hub", renderEnJaPhraseHub(SITE), validPaths, errors));
  for (const key of sections.keys()) {
    record(key, validateRenderedPage(key, renderBrowse(key, SITE), validPaths, errors));
  }
  record("phrases-quiz", validateRenderedPage("phrases-quiz", renderPhraseQuizPage(SITE), validPaths, errors));
  record("articles-hub", validateRenderedPage("articles-hub", renderArticlesHubPage(SITE), validPaths, errors));

  for (const a of LAB_ARTICLES_EN_JA) {
    const html = renderArticleDetailPage(a, SITE);
    const meta = validateRenderedPage(`article:${a.slug}`, html, validPaths, errors);
    record(`article:${a.slug}`, meta);
    const intent = a.primaryIntentQuery.normalize("NFKC").toLowerCase().trim();
    if (seenIntents.has(intent)) {
      errors.push(`Duplicate primaryIntentQuery "${intent}" on ${a.slug} and ${seenIntents.get(intent)}`);
    } else {
      seenIntents.set(intent, a.slug);
    }
    if (html.includes('"@type":"VideoObject"')) {
      errors.push(`article:${a.slug}: must not emit VideoObject JSON-LD on text-primary article`);
    }
  }

  for (const t of WEB_CORPUS_EN_JA.topics) {
    record(`topic:${t.slug}`, validateRenderedPage(`topic:${t.slug}`, renderTopicHubPage(t, SITE), validPaths, errors));
  }
  for (const c of WEB_CORPUS_EN_JA.compares) {
    record(`compare:${c.slug}`, validateRenderedPage(`compare:${c.slug}`, renderComparePage(c, SITE), validPaths, errors));
  }

  const phrasesToCheck = fullPhrases
    ? WEB_CORPUS_EN_JA.phrases
    : WEB_CORPUS_EN_JA.phrases.filter((_, i) => i < 70 || i % 10 === 0);
  for (const p of phrasesToCheck) {
    record(`phrase:${p.slug}`, validateRenderedPage(`phrase:${p.slug}`, renderPhraseDetailPage(p, SITE), validPaths, errors));
  }

  return {
    sitemapUrls: locs.length,
    auditedPages: auditedCount,
    articlesCount: LAB_ARTICLES_EN_JA.length,
    errors,
    warnings,
  };
}

function parseCsvLine(line) {
  const out = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"' && line[i + 1] === '"') {
      cur += '"';
      i++;
    } else if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === "," && !inQuotes) {
      out.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

function analyzeGscDir(dirPath) {
  const abs = resolve(dirPath);
  if (!existsSync(abs)) {
    throw new Error(`GSC export directory not found: ${abs}`);
  }
  const files = readdirSync(abs).filter((f) => f.endsWith(".csv"));
  const strikingDistance = [];
  const lowCtr = [];
  const unindexed = [];

  for (const f of files) {
    const text = readFileSync(resolve(abs, f), "utf8").replace(/^\uFEFF/, "");
    const lines = text.split(/\r?\n/).filter(Boolean);
    if (lines.length < 2) continue;
    const header = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
    const idxQuery = header.findIndex((h) => h.includes("query") || h.includes("クエリ"));
    const idxPage = header.findIndex((h) => h.includes("page") || h.includes("ページ") || h === "url");
    const idxImp = header.findIndex((h) => h.includes("impression") || h.includes("表示回数"));
    const idxCtr = header.findIndex((h) => h.includes("ctr"));
    const idxPos = header.findIndex((h) => h.includes("position") || h.includes("掲載順位"));
    const idxReason = header.findIndex((h) => h.includes("reason") || h.includes("理由"));

    for (const row of lines.slice(1)) {
      const cols = parseCsvLine(row);
      const imp = idxImp >= 0 ? Number(String(cols[idxImp]).replace(/[^0-9.]/g, "")) : 0;
      const ctr = idxCtr >= 0 ? Number(String(cols[idxCtr]).replace(/[^0-9.]/g, "")) : 0;
      const pos = idxPos >= 0 ? Number(String(cols[idxPos]).replace(/[^0-9.]/g, "")) : 0;
      if (idxQuery >= 0 && pos >= 11 && pos <= 30 && imp >= 10) {
        strikingDistance.push({ query: cols[idxQuery], pos, imp, ctr });
      }
      if ((idxPage >= 0 || idxQuery >= 0) && imp >= 50 && ctr < 2.5) {
        lowCtr.push({ item: cols[idxPage >= 0 ? idxPage : idxQuery], imp, ctr, pos });
      }
      if (idxReason >= 0 && idxPage >= 0) {
        unindexed.push({ url: cols[idxPage], reason: cols[idxReason] });
      }
    }
  }

  return {
    filesScanned: files.length,
    strikingDistance: strikingDistance.sort((a, b) => b.imp - a.imp).slice(0, 20),
    lowCtr: lowCtr.sort((a, b) => b.imp - a.imp).slice(0, 20),
    unindexed: unindexed.slice(0, 30),
  };
}

async function runLiveCheck() {
  const smRes = await fetch(`${SITE}/sitemap.xml`, { signal: AbortSignal.timeout(10000) });
  if (!smRes.ok) throw new Error(`Live sitemap returned HTTP ${smRes.status}`);
  const xml = await smRes.text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const sample = locs.filter((_, i) => i < 5 || i % 100 === 0).slice(0, 12);
  const results = [];
  for (const url of sample) {
    const res = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(8000) });
    const body = res.status === 200 ? await res.text() : "";
    const canonical = extractTag(body, /<link\s+rel="canonical"\s+href="([^"]+)"/i);
    results.push({ url, status: res.status, canonicalOk: canonical === url });
  }
  return { liveSitemapUrls: locs.length, spotChecks: results };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const full = args.includes("--full");
  const live = args.includes("--live");
  const gscIdx = args.indexOf("--gsc-dir");
  const gscDir = gscIdx >= 0 ? args[gscIdx + 1] : null;

  const report = runOfflineSeoAudit({ fullPhrases: full });
  console.log(JSON.stringify({ offline: report }, null, 2));

  if (gscDir) {
    console.log(JSON.stringify({ gsc: analyzeGscDir(gscDir) }, null, 2));
  }
  if (live) {
    console.log(JSON.stringify({ live: await runLiveCheck() }, null, 2));
  }
  if (report.errors.length > 0) {
    process.exit(1);
  }
}
