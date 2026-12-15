import { escapeHtml } from "./html.ts";
import type { ManifestCard } from "./shared-decks.ts";

export function sceneButton(card: ManifestCard, ja: boolean): string {
  const scene = card.scenes?.find(s => s.source === "youtube" && /^[\w-]{11}$/.test(s.video_id)
    && Number.isSafeInteger(s.start_ms) && Number.isSafeInteger(s.end_ms)
    && s.start_ms >= 0 && s.end_ms > s.start_ms);
  if (!scene) return "";
  const start = Math.floor(scene.start_ms / 1000);
  const end = Math.ceil(scene.end_ms / 1000);
  const src = `https://www.youtube-nocookie.com/embed/${scene.video_id}?start=${start}&end=${end}&autoplay=1`;
  return `<button type="button" class="scene-play" data-scene-src="${escapeHtml(src)}"
    aria-label="${escapeHtml(ja ? card.prompt + " の場面を再生" : "Play scene for " + card.prompt)}">▶ ${ja ? "場面を再生" : "Play scene"}</button>`;
}
