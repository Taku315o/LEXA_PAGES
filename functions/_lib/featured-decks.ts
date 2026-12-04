import type { SupportedLanguage } from "./shared-decks.ts";

export type FeaturedDeckEntry = {
  slug: string;
  deckId: string;
  learning: SupportedLanguage;
  native: SupportedLanguage;
};

export const FEATURED_DECKS: readonly FeaturedDeckEntry[] = [
  {
    deckId: "8c2a2c47-2174-4b60-b689-6c21795315ce",
    learning: "en",
    native: "ja",
    slug: "everyday-english-phrases",
  },
];

export function findFeaturedByPairSlug(
  learning: string,
  native: string,
  slug: string,
): FeaturedDeckEntry | null {
  const l = learning.toLowerCase();
  const n = native.toLowerCase();
  const s = slug.toLowerCase();
  return (
    FEATURED_DECKS.find(
      (entry) => entry.learning === l && entry.native === n && entry.slug === s,
    ) ?? null
  );
}

export function findFeaturedByDeckId(deckId: string): FeaturedDeckEntry | null {
  const normalized = deckId.toLowerCase();
  return FEATURED_DECKS.find((entry) => entry.deckId === normalized) ?? null;
}

export function canonicalDeckPath(deckId: string): string {
  const normalized = deckId.toLowerCase();
  const featured = findFeaturedByDeckId(normalized);
  if (featured) {
    return `/decks/${featured.learning}-${featured.native}/${featured.slug}`;
  }
  return `/d/${normalized}`;
}
