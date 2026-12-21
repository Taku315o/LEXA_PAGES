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
  {
    deckId: "437bc73c-ff7b-4795-a1ac-39ee3b90cfe4",
    learning: "en",
    native: "ja",
    slug: "conversation-connectors",
  },
  {
    deckId: "298668f5-7cac-4e43-bbb4-51f508394e52",
    learning: "en",
    native: "ja",
    slug: "job-interview-work-english",
  },
  {
    deckId: "f742da73-a78b-49d0-ab80-deeda22844ba",
    learning: "en",
    native: "ja",
    slug: "morning-routine-daily-life",
  },
  {
    deckId: "bf3844de-9bf6-4e26-8597-dfc895ca886f",
    learning: "en",
    native: "ja",
    slug: "travel-dining-english",
  },
  {
    deckId: "51ba8c71-7052-44f8-a168-7ca3cd3a3037",
    learning: "en",
    native: "ja",
    slug: "drama-everyday-reactions",
  },
  {
    deckId: "cb24fbdd-d8be-4173-8665-a8b858ff2de2",
    learning: "en",
    native: "ja",
    slug: "home-chores-eating-out",
  },
  {
    deckId: "0f485b0a-0bb7-4ea2-b11e-84ee1d609080",
    learning: "en",
    native: "ja",
    slug: "cooking-kitchen-english",
  },
  {
    deckId: "9bd2d90e-ded7-45ae-911b-da2d53f8fc83",
    learning: "en",
    native: "ja",
    slug: "workplace-quick-phrases",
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
