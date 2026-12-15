import { type DeckSummary, isIndexableDeck } from "./shared-decks.ts";

export function catalogRobots(decks: DeckSummary[], query: string | null): string {
  return !query?.trim() && decks.some(deck => isIndexableDeck(deck.card_count))
    ? "index, follow" : "noindex, follow";
}

export function catalogUnavailable(): Response {
  return new Response("Service unavailable", {
    status: 503,
    headers: { "Cache-Control": "no-store", "Retry-After": "300" },
  });
}
