import { ImageResponse, loadGoogleFont } from "workers-og";
import { cacheRequestKey, edgeCache, type PagesFunction } from "../../_lib/cf.ts";
import { escapeHtml } from "../../_lib/html.ts";
import {
  fetchPublicDeck,
  isUuid,
  languageLabel,
  siteOrigin,
} from "../../_lib/shared-decks.ts";

const CACHE_CONTROL = "public, max-age=86400, s-maxage=604800, immutable";

function fallbackRedirect(origin: string): Response {
  return Response.redirect(`${origin}/assets/og-shared-deck.png`, 302);
}

function truncateChars(text: string, max: number): string {
  const chars = [...text.replace(/\s+/g, " ").trim()];
  return chars.length <= max ? chars.join("") : `${chars.slice(0, max - 1).join("")}…`;
}

function uniqueChars(value: string): string {
  return Array.from(new Set([...value])).join("");
}

export const onRequestGet: PagesFunction<{ id: string }> = async (context) => {
  const url = new URL(context.request.url);
  const origin = siteOrigin(context.env);
  const rawId = (context.params.id || "").replace(/\.png$/i, "");

  if (!isUuid(rawId)) {
    return fallbackRedirect(origin);
  }
  const deckId = rawId.toLowerCase();

  const cache = edgeCache();
  const cacheKey = cacheRequestKey(url, "og-v1");
  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  let payload: Awaited<ReturnType<typeof fetchPublicDeck>>;
  try {
    payload = await fetchPublicDeck(deckId, context.env);
  } catch {
    // Deck service failure: the uncached 302 lets the next request retry.
    return fallbackRedirect(origin);
  }
  if (!payload) {
    return fallbackRedirect(origin);
  }

  const { preview, cards } = payload;
  const r2Key = `og/d/${deckId}-v${preview.version}.png`;

  if (context.env.OG_BUCKET) {
    try {
      const existing = await context.env.OG_BUCKET.get(r2Key);
      if (existing) {
        const bytes = await existing.arrayBuffer();
        const r2Response = new Response(bytes, {
          status: 200,
          headers: {
            "Content-Type": "image/png",
            "Cache-Control": CACHE_CONTROL,
          },
        });
        if (cache) {
          context.waitUntil(cache.put(cacheKey, r2Response.clone()));
        }
        return r2Response;
      }
    } catch {
      // Fall through to dynamic generation if R2 read fails.
    }
  }

  const ja = preview.languages.native === "ja";
  const uiLocale = ja ? "ja" : "en";
  const learningName = languageLabel(preview.languages.learning, uiLocale);
  const metaText = ja
    ? `${learningName} · ${preview.card_count}語`
    : `${learningName} · ${preview.card_count} cards`;
  const titleText = truncateChars(preview.title, 34);
  const authorText = ja
    ? `作成: ${truncateChars(preview.author.display_name, 20)}`
    : `By ${truncateChars(preview.author.display_name, 20)}`;

  const sampleList = (cards.length > 0 ? cards : preview.sample_cards)
    .slice(0, 3)
    .map((c) => ({
      prompt: truncateChars(c.prompt, 24),
      answer: truncateChars(c.answer, 24),
    }));

  const textForFont = uniqueChars(
    `LEXA Everyone's Decks lexa-learn.com ${metaText} ${titleText} ${authorText} ${sampleList
      .map((s) => `${s.prompt}${s.answer}`)
      .join("")}`,
  );

  try {
    const fontData = await loadGoogleFont({
      family: "Noto Sans JP",
      weight: 700,
      text: textForFont,
    });

    const sampleRowsHtml = sampleList
      .map(
        (item) => `<div style="display:flex;flex-direction:column;background:#F5F5F7;border-radius:16px;padding:16px 20px;">
          <div style="display:flex;font-size:24px;font-weight:700;color:#111113;">${escapeHtml(item.prompt)}</div>
          <div style="display:flex;font-size:18px;font-weight:700;color:#E62236;margin-top:4px;">${escapeHtml(item.answer)}</div>
        </div>`,
      )
      .join("");

    const html = `<div style="display:flex;flex-direction:column;justify-content:space-between;width:1200px;height:630px;padding:56px 64px;background:#F5F5F7;font-family:'Noto Sans JP',sans-serif;color:#111113;">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div style="display:flex;align-items:center;">
          <div style="display:flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:12px;background:#E62236;color:#FFFFFF;font-size:26px;font-weight:700;">L</div>
          <div style="display:flex;font-size:30px;font-weight:700;margin-left:14px;color:#111113;">LEXA</div>
        </div>
        <div style="display:flex;background:#FFFFFF;border:1px solid rgba(17,17,19,0.1);border-radius:999px;padding:10px 22px;font-size:20px;font-weight:700;color:#111113;">${escapeHtml(metaText)}</div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div style="display:flex;flex-direction:column;width:620px;">
          <div style="display:flex;font-size:50px;line-height:1.22;font-weight:700;color:#111113;">${escapeHtml(titleText)}</div>
          <div style="display:flex;font-size:24px;font-weight:700;color:#6E6E73;margin-top:20px;">${escapeHtml(authorText)}</div>
        </div>
        <div style="display:flex;flex-direction:column;width:410px;background:#FFFFFF;border:1px solid rgba(17,17,19,0.08);border-radius:28px;padding:22px;gap:12px;">
          ${sampleRowsHtml}
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;font-size:20px;font-weight:700;color:#6E6E73;">
        <div style="display:flex;">lexa-learn.com</div>
        <div style="display:flex;">Everyone's Decks</div>
      </div>
    </div>`;

    const imageRes = new ImageResponse(html, {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "Noto Sans JP",
          data: fontData,
          weight: 700,
          style: "normal",
        },
      ],
    });

    const pngBytes = await imageRes.arrayBuffer();
    const response = new Response(pngBytes, {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": CACHE_CONTROL,
      },
    });

    if (context.env.OG_BUCKET) {
      context.waitUntil(
        context.env.OG_BUCKET.put(r2Key, pngBytes, {
          httpMetadata: {
            contentType: "image/png",
            cacheControl: CACHE_CONTROL,
          },
        }),
      );
    }
    if (cache) {
      context.waitUntil(cache.put(cacheKey, response.clone()));
    }

    return response;
  } catch {
    return fallbackRedirect(origin);
  }
};
