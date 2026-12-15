import type { DeckPreview, DeckSummary } from "./shared-decks.ts";

// Prefer shared subjects and expressions. Rotate ties deterministically so
// equally relevant recommendations don't always promote the newest decks.
function topics(deck: DeckPreview | DeckSummary) {
  const text = deck.title + " " + (deck.description ?? "");
  return new Set([
    ...text.match(/面接|仕事|職場|自己紹介|海外|旅行|料理|暮らし|日常|ドラマ|コメディ|イディオム|句動詞|相づち|インタビュー|健康|スポーツ|科学|テック|文化|社会|vlog|[a-z]{4,}/gi) ?? [],
    ...deck.sample_cards.map(card => card.prompt),
  ].map(term => term.trim().toLowerCase()));
}

export function relatedDecksFor(source: DeckPreview, candidates: DeckSummary[]) {
  const tags = topics(source);
  const seed = parseInt(source.deck_id.slice(0, 8), 16) || 0;
  const samePair = candidates.filter(d =>
    d.languages.learning === source.languages.learning && d.languages.native === source.languages.native);
  // Reserve a path around the catalog even for topics with no close matches.
  const index = samePair.findIndex(deck => deck.deck_id === source.deck_id);
  const neighbor = index >= 0 && samePair.length > 1 ? samePair[(index + 1) % samePair.length] : null;
  const pool = samePair.filter(deck => deck.deck_id !== source.deck_id);
  const offset = seed % (pool.length || 1);
  const ranked = [...pool.slice(offset), ...pool.slice(0, offset)]
    .map(deck => ({deck, score: [...topics(deck)].filter(tag => tags.has(tag)).length}))
    .sort((a, b) => b.score - a.score)
    .map(item => item.deck);
  const top = ranked.slice(0, 3);
  return neighbor && !top.includes(neighbor) ? [...top, neighbor] : ranked.slice(0, 4);
}
