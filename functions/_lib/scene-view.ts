import { WEB_CORPUS_EN_JA } from "./corpus-generated.ts";
import type { SceneEntry } from "./corpus-types.ts";
import { canonicalDeckPath } from "./featured-decks.ts";
import { escapeHtml as h, renderPageShell, safeJsonLd } from "./html.ts";
import { APP_STORE_URL, appStoreCampaignUrl, SITE_URL } from "./shared-decks.ts";

const GENRE_MAP = new Map(WEB_CORPUS_EN_JA.genres.map((g) => [g.id, g.ja]));
const PHRASE_MAP = new Map(WEB_CORPUS_EN_JA.phrases.map((p) => [p.slug, p]));

const LEVEL_LABELS: Record<number, string> = {
  1: "Lv.1 入門",
  2: "Lv.2 基本",
  3: "Lv.3 標準",
  4: "Lv.4 応用",
  5: "Lv.5 上級",
};

function fmtTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, "0")}`;
}

export function renderScenesHub(siteUrl = SITE_URL, providerToken?: string): string {
  const origin = siteUrl.replace(/\/+$/, "");
  const canonicalUrl = `${origin}/scenes/en-ja`;

  const bodyHtml = `<div class="container" data-lexa-page="hub">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/phrases/en-ja">英語フレーズ辞書</a>
      <span aria-hidden="true">/</span>
      <span>動画シーン集</span>
    </nav>
    <header class="page-header">
      <p class="meta-line">LEXA · 英語動画シーンライブラリ · ${WEB_CORPUS_EN_JA.scenes.length}本</p>
      <h1 class="page-title">動画シーンで英語を聴き取る</h1>
      <p class="page-subtitle">15〜60秒のリアルな英語動画クリップを、全セリフ対訳・単語タップ辞書・行単位ループ再生付きで収録。気になるセリフを押すだけで何度でも繰り返し練習できます。</p>
    </header>

    <div class="lexa-card-grid">
      ${WEB_CORPUS_EN_JA.scenes
        .map((s) => {
          const gLabel = s.genres[0] ? GENRE_MAP.get(s.genres[0]) || s.genres[0] : "英語動画";
          const dur = Math.round(s.end - s.start);
          return `<a class="lexa-phrase-card" href="/scenes/en-ja/${h(s.slug)}">
            <div>
              <small>${h(gLabel)} · ${dur}秒 · ${h(LEVEL_LABELS[s.level] || "Lv.2")}</small>
              <strong>${h(s.titleJa)}</strong>
              <span>${h(s.channel)} · ${s.lines.length}セリフ · ${s.featuredSlugs.length}表現</span>
            </div>
          </a>`;
        })
        .join("")}
    </div>
  </div>`;

  return renderPageShell({
    uiLocale: "ja",
    title: "動画シーンで英語を聴き取る｜全セリフ対訳＆ループ再生｜LEXA",
    description: `${WEB_CORPUS_EN_JA.scenes.length}本のリアル英語動画シーンを単語同期字幕・ループ再生・全単語タップ辞書付きで無料学習。`,
    canonicalUrl,
    robots: "index, follow",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "動画シーンで英語を聴き取る",
        url: canonicalUrl,
      },
    ],
    bodyHtml,
    scriptsHtml: `<script defer src="/lexa-player.js"></script>`,
    providerToken,
  });
}

export function renderSceneDetailPage(scene: SceneEntry, siteUrl = SITE_URL, providerToken?: string): string {
  const origin = siteUrl.replace(/\/+$/, "");
  const canonicalUrl = `${origin}/scenes/en-ja/${scene.slug}`;
  const ogImage = `https://i.ytimg.com/vi/${scene.videoId}/hqdefault.jpg`;
  const firstLine = scene.lines[0];
  const dur = Math.max(1, Math.round(scene.end - scene.start));
  const featured = scene.featuredSlugs
    .map((s) => PHRASE_MAP.get(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const payload = {
    deckId: scene.deckId,
    scenes: [
      {
        clipId: scene.clipId,
        videoId: scene.videoId,
        clipStart: scene.start,
        clipEnd: scene.end,
        lineStart: firstLine ? Math.max(scene.start, Number((firstLine.s - 0.12).toFixed(2))) : scene.start,
        lineEnd: firstLine ? Math.min(scene.end, Number((firstLine.e + 0.22).toFixed(2))) : scene.end,
        en: firstLine?.en || "",
        ja: firstLine?.ja || "",
        channel: scene.channel,
        sourceTitle: scene.sourceTitle,
        orientation: scene.orientation,
        genres: scene.genres,
        level: scene.level,
        tokens: firstLine?.tokens || [],
        lines: scene.lines,
      },
    ],
  };

  const storeUrl = appStoreCampaignUrl("web_scene_en_ja", APP_STORE_URL, providerToken);
  const deckPath = canonicalDeckPath(scene.deckId);

  const others = WEB_CORPUS_EN_JA.scenes
    .filter((s) => s.slug !== scene.slug && s.genres.some((g) => scene.genres.includes(g)))
    .slice(0, 4);

  const bodyHtml = `<div class="container" data-lexa-page="${h(scene.slug)}">
    <article class="lexa-article">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/phrases/en-ja">英語フレーズ辞書</a>
        <span aria-hidden="true">/</span>
        <a href="/scenes/en-ja">動画シーン集</a>
        <span aria-hidden="true">/</span>
        <span>${h(scene.channel)}</span>
      </nav>

      <header class="lexa-hero-card">
        <div class="lexa-kicker">${h(LEVEL_LABELS[scene.level] || "Lv.2")} · ${dur}秒 · ${scene.lines.length}セリフ</div>
        <h1 class="lexa-h1" style="font-size:clamp(24px,4vw,36px);">${h(scene.titleJa)}</h1>
        <p class="lexa-summary">出典: ${h(scene.channel)}（${h(scene.sourceTitle)}）。下のセリフをタップするとその1文だけをループ再生します。</p>
      </header>

      <section class="lexa-player" id="scene-player-${h(scene.slug)}" aria-label="動画シーンプレーヤー">
        <div class="lexa-stage" data-orientation="${scene.orientation}">
          <div class="lexa-yt-mount"></div>
          <button type="button" class="lexa-facade" aria-label="${h(scene.titleJa)} を再生">
            <img src="${h(ogImage)}" alt="" loading="eager" decoding="async">
            <span class="lexa-facade-pill">▶ シーンを再生（${dur}秒）</span>
          </button>
          <button type="button" class="lexa-replay-overlay" hidden>↻ もう一度再生</button>
          <div class="lexa-player-fallback" hidden>
            <p>動画の埋め込み再生が利用できませんでした。YouTube本家または音声読み上げをご利用ください。</p>
            <div class="lexa-fallback-actions">
              <button type="button" class="btn btn-primary" data-fallback-tts>🔊 発音を聞く</button>
              <a class="btn btn-secondary" data-fallback-watch target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=${h(scene.videoId)}&amp;t=${Math.floor(scene.start)}s">YouTubeで開く ↗</a>
            </div>
          </div>
        </div>
        <div class="lexa-sub-wrap">
          <p class="lexa-sub-en" lang="en">${h(firstLine?.en || "")}</p>
          <p class="lexa-sub-ja">${h(firstLine?.ja || "")}</p>
        </div>
        <div class="lexa-ctrl-bar">
          <button type="button" class="lexa-ctrl-pill is-active" data-ctrl-loop aria-pressed="true">🔁 ループ ON</button>
          <button type="button" class="lexa-ctrl-pill" data-ctrl-replay>⏪ もう1回</button>
          <button type="button" class="lexa-ctrl-pill" data-ctrl-speed aria-pressed="false">1.0x</button>
          <button type="button" class="lexa-ctrl-pill" data-ctrl-sub>字幕: 日英</button>
          <button type="button" class="lexa-ctrl-pill" data-ctrl-full aria-pressed="false">シーン全体を通し再生</button>
        </div>
        <div class="lexa-source-line">
          <span>出典: ${h(scene.channel)}</span> · <a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=${h(scene.videoId)}&amp;t=${Math.floor(scene.start)}s">YouTubeで元動画を見る ↗</a>
        </div>
        <script type="application/json" class="lexa-player-data">${safeJsonLd(payload)}</script>
      </section>

      <section class="lexa-panel">
        <h2>全セリフ対訳（タップでその1文をループ）</h2>
        <div class="lexa-transcript" data-player-id="scene-player-${h(scene.slug)}">
          ${scene.lines
            .map(
              (ln, i) => `<div class="lexa-transcript-row${i === 0 ? " is-playing" : ""}" data-line-idx="${i}" role="button" tabindex="0">
                <div class="lexa-transcript-time">${fmtTime(ln.s - scene.start)}</div>
                <div>
                  <div class="lexa-transcript-en" lang="en">${h(ln.en)}</div>
                  <div class="lexa-transcript-ja">${h(ln.ja)}</div>
                </div>
              </div>`,
            )
            .join("")}
        </div>
      </section>

      ${
        featured.length
          ? `<section class="lexa-panel">
              <h2>この動画に登場する重要フレーズ</h2>
              <div class="lexa-chip-row">
                ${featured
                  .map(
                    (f) => `<a class="lexa-chip-link" href="/phrases/en-ja/${h(f.slug)}">${h(f.term)} — ${h(f.meaning)}</a>`,
                  )
                  .join("")}
              </div>
            </section>`
          : ""
      }

      <aside class="lexa-handoff">
        <img width="96" height="96" src="/learn-store.svg" alt="iPhone版LEXAのApp Store QRコード">
        <div class="lexa-handoff-copy">
          <strong>この動画の単語を、アプリでFSRS復習。</strong>
          <p>iPhone版LEXAなら、どの動画でもスクロールしながら字幕をタップして1タップ保存。SNSを開く前の5問クイズで定着します。</p>
        </div>
        <div class="lexa-handoff-actions">
          <a class="btn btn-primary" href="${h(storeUrl)}">App Storeで入手（無料）</a>
          <a class="btn btn-secondary" style="background:rgba(255,255,255,0.12);color:#fff;" data-deck-link href="${h(deckPath)}">関連する公式単語帳を見る</a>
        </div>
      </aside>

      ${
        others.length
          ? `<section style="margin-top:34px;">
              <h2 style="font-size:20px;font-weight:800;margin:0 0 14px;">他の動画シーン</h2>
              <div class="lexa-card-grid">
                ${others
                  .map(
                    (o) => `<a class="lexa-phrase-card" href="/scenes/en-ja/${h(o.slug)}">
                      <div>
                        <small>${h(o.channel)} · ${Math.round(o.end - o.start)}秒</small>
                        <strong>${h(o.titleJa)}</strong>
                      </div>
                    </a>`,
                  )
                  .join("")}
              </div>
            </section>`
          : ""
      }
    </article>
  </div>`;

  return renderPageShell({
    uiLocale: "ja",
    title: `${scene.titleJa}｜英語動画スクリプト＆ループ再生｜LEXA`,
    description: `${scene.channel}の英語動画（${dur}秒・${scene.lines.length}セリフ）を対訳・行ループ・単語タップ辞書付きで学べます。`,
    canonicalUrl,
    robots: "index, follow",
    ogType: "article",
    ogImage,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "LEXA", item: `${origin}/ja/` },
          { "@type": "ListItem", position: 2, name: "動画シーン集", item: `${origin}/scenes/en-ja` },
          { "@type": "ListItem", position: 3, name: scene.titleJa, item: canonicalUrl },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: scene.titleJa,
        description: scene.sourceTitle,
        thumbnailUrl: [ogImage],
        embedUrl: `https://www.youtube-nocookie.com/embed/${scene.videoId}`,
        contentUrl: `https://www.youtube.com/watch?v=${scene.videoId}&t=${Math.floor(scene.start)}s`,
        hasPart: [
          {
            "@type": "Clip",
            name: scene.titleJa,
            startOffset: Math.floor(scene.start),
            endOffset: Math.floor(scene.end),
            url: `https://www.youtube.com/watch?v=${scene.videoId}&t=${Math.floor(scene.start)}s`,
          },
        ],
      },
    ],
    bodyHtml,
    scriptsHtml: `<script defer src="/lexa-player.js"></script>`,
    providerToken,
  });
}
