import type { CFEnv } from "./cf.ts";

export const DEFAULT_SUPABASE_URL = "https://fgmowsvsmngeugrudwdm.supabase.co";
export const DEFAULT_PUBLISHABLE_KEY = "sb_publishable_xE4Iw7EhwAdWczglSuAvNw_ULE_H6HZ";
export const SITE_URL = "https://lexa-learn.com";
export const APP_STORE_URL = "https://apps.apple.com/app/id6772115459";
export const MIN_INDEXABLE_CARDS = 10;
export const CARDS_PER_PAGE = 200;

export const DEFAULT_ASC_PROVIDER_TOKEN = "128819273";

export function ascProviderToken(env?: CFEnv): string {
  const raw =
    env?.NEXT_PUBLIC_ASC_PROVIDER_TOKEN ??
    env?.ASC_PROVIDER_TOKEN ??
    DEFAULT_ASC_PROVIDER_TOKEN;
  return raw.trim();
}

export function appStoreCampaignUrl(
  campaign: string,
  baseUrl = APP_STORE_URL,
  providerToken: string = DEFAULT_ASC_PROVIDER_TOKEN,
): string {
  const url = new URL(baseUrl);
  const pt = providerToken.trim();
  if (pt) {
    url.searchParams.set("pt", pt);
  }
  url.searchParams.set("ct", campaign);
  url.searchParams.set("mt", "8");
  return url.toString();
}

export const SUPPORTED_LANGUAGES = ["ja", "en", "ko", "de", "es", "ru"] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export type LanguageMeta = {
  code: SupportedLanguage;
  ja: string;
  en: string;
  speech: string;
  short: string;
};

export const LANGUAGE_META: Record<SupportedLanguage, LanguageMeta> = {
  ja: { code: "ja", ja: "日本語", en: "Japanese", speech: "ja-JP", short: "JA" },
  en: { code: "en", ja: "英語", en: "English", speech: "en-US", short: "EN" },
  ko: { code: "ko", ja: "韓国語", en: "Korean", speech: "ko-KR", short: "KO" },
  de: { code: "de", ja: "ドイツ語", en: "German", speech: "de-DE", short: "DE" },
  es: { code: "es", ja: "スペイン語", en: "Spanish", speech: "es-ES", short: "ES" },
  ru: { code: "ru", ja: "ロシア語", en: "Russian", speech: "ru-RU", short: "RU" },
};

export const POPULAR_LANGUAGE_PAIRS: ReadonlyArray<{ learning: SupportedLanguage; native: SupportedLanguage }> = [
  { learning: "en", native: "ja" },
  { learning: "ko", native: "ja" },
  { learning: "ja", native: "en" },
  { learning: "de", native: "ja" },
  { learning: "es", native: "ja" },
  { learning: "ru", native: "ja" },
];

export type Languages = {
  native: string;
  learning: string;
  prompt: string;
  answer: string;
};

export type Example = {
  text: string;
  translation: string;
};

export type ManifestCard = {
  id: string;
  kind: string;
  prompt: string;
  answer: string;
  pronunciation?: string;
  note?: string;
  examples?: Example[];
  scenes?: Array<{ source: string; video_id: string; start_ms: number; end_ms: number }>;
};

export type Manifest = {
  format_version: number;
  deck_id: string;
  version: number;
  author: { id: string; display_name: string };
  languages: Languages;
  title: string;
  description: string | null;
  fields: string[];
  cards: ManifestCard[];
};

export type DeckPreview = {
  deck_id: string;
  version: number;
  title: string;
  description: string | null;
  author: { id: string; display_name: string };
  languages: Languages;
  card_count: number;
  fields: string[];
  sample_cards: { prompt: string; answer: string }[];
  format_version: number;
  manifest_sha256: string;
  byte_size: number;
  published_at: string;
  download_url?: string;
  download_expires_in?: number;
};

export type DeckSummary = {
  deck_id: string;
  version: number;
  title: string;
  description: string | null;
  author: { id: string; display_name: string };
  languages: Languages;
  card_count: number;
  fields: string[];
  sample_cards: { prompt: string; answer: string }[];
  first_listed_at: string;
  updated_at: string;
};

export type PublicDeckPayload = {
  preview: DeckPreview;
  cards: ManifestCard[];
  isFullManifest: boolean;
};

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(value: string): boolean {
  return UUID_RE.test(value);
}

export function isSupportedLanguage(code: string): code is SupportedLanguage {
  return (SUPPORTED_LANGUAGES as readonly string[]).includes(code);
}

export function parseLanguagePair(pair: string): { learning: SupportedLanguage; native: SupportedLanguage } | null {
  const parts = pair.toLowerCase().split("-");
  if (parts.length !== 2) return null;
  const [learning, native] = parts;
  if (!isSupportedLanguage(learning) || !isSupportedLanguage(native) || learning === native) {
    return null;
  }
  return { learning, native };
}

export function isIndexableDeck(cardCount: number): boolean {
  return cardCount >= MIN_INDEXABLE_CARDS;
}

export function parseCookieLocale(cookieHeader: string | null): "ja" | "en" | null {
  if (!cookieHeader) return null;
  const match = cookieHeader.match(/(?:^|;\s*)lexa-locale=(ja|en)(?:;|$)/i);
  if (!match) return null;
  return match[1].toLowerCase() === "en" ? "en" : "ja";
}

export function resolveCatalogLocale(request: Request, native: string | null): "ja" | "en" {
  const cookieLocale = parseCookieLocale(request.headers.get("cookie"));
  if (cookieLocale) return cookieLocale;
  if (native === "ja") return "ja";
  if (native === "en") return "en";
  const accept = (request.headers.get("accept-language") || "").toLowerCase();
  if (accept.includes("ja")) return "ja";
  if (accept.includes("en")) return "en";
  return "ja";
}

export function languageLabel(code: string, uiLocale: "ja" | "en"): string {
  if (isSupportedLanguage(code)) {
    return LANGUAGE_META[code][uiLocale];
  }
  return code.toUpperCase();
}

export function languageSpeechCode(code: string): string {
  if (isSupportedLanguage(code)) {
    return LANGUAGE_META[code].speech;
  }
  return code;
}

export function siteOrigin(env?: CFEnv): string {
  return (env?.SITE_URL || SITE_URL).replace(/\/+$/, "");
}

function supabaseEndpoint(env?: CFEnv): { url: string; key: string } {
  return {
    url: (env?.SUPABASE_URL || DEFAULT_SUPABASE_URL).replace(/\/+$/, ""),
    key: env?.SUPABASE_PUBLISHABLE_KEY || DEFAULT_PUBLISHABLE_KEY,
  };
}

/**
 * The deck service could not say whether the deck exists (outage, rate limit,
 * network failure, malformed reply). Callers must answer with a temporary
 * error, never with the deck-not-found page.
 */
export class DeckServiceUnavailableError extends Error {
  readonly status: number | null;

  constructor(status: number | null, options?: { cause?: unknown }) {
    super(
      status === null
        ? "shared-decks service unreachable"
        : `shared-decks service responded with HTTP ${status}`,
      options,
    );
    this.name = "DeckServiceUnavailableError";
    this.status = status;
  }
}

/**
 * Resolves a public deck. Returns `null` only when the service says the deck
 * is unavailable (HTTP 404, its single answer for unknown, link-only, stopped
 * and removed decks). Every other failure throws `DeckServiceUnavailableError`.
 */
export async function fetchPublicDeck(
  deckId: string,
  env?: CFEnv,
  fetchFn: typeof fetch = fetch,
): Promise<PublicDeckPayload | null> {
  if (!isUuid(deckId)) return null;
  const normalizedId = deckId.toLowerCase();
  const { url, key } = supabaseEndpoint(env);

  let response: Response;
  try {
    response = await fetchFn(`${url}/functions/v1/shared-decks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: key,
      },
      body: JSON.stringify({ action: "resolve_public", deck_id: normalizedId }),
    });
  } catch (cause) {
    throw new DeckServiceUnavailableError(null, { cause });
  }

  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new DeckServiceUnavailableError(response.status);
  }

  let preview: DeckPreview;
  try {
    preview = (await response.json()) as DeckPreview;
  } catch (cause) {
    throw new DeckServiceUnavailableError(response.status, { cause });
  }
  if (!preview || typeof preview.deck_id !== "string") {
    return null;
  }

  if (preview.download_url) {
    try {
      const manifestRes = await fetchFn(preview.download_url);
      if (manifestRes.ok) {
        const manifest = (await manifestRes.json()) as Partial<Manifest>;
        if (Array.isArray(manifest.cards) && manifest.cards.length > 0) {
          return {
            preview,
            cards: manifest.cards,
            isFullManifest: true,
          };
        }
      }
    } catch {
      // Fall back to sample_cards when manifest download fails transiently.
    }
  }

  const fallbackCards: ManifestCard[] = (preview.sample_cards ?? []).map((card, index) => ({
    id: `sample-${index}`,
    kind: "word",
    prompt: card.prompt,
    answer: card.answer,
  }));

  return {
    preview,
    cards: fallbackCards,
    isFullManifest: false,
  };
}

export async function fetchPublicDecks(
  params: {
    learning?: string | null;
    native?: string | null;
    query?: string | null;
    cursor?: string | null;
    pageSize?: number;
  },
  env?: CFEnv,
  fetchFn: typeof fetch = fetch,
): Promise<{ decks: DeckSummary[]; next_cursor: string | null; unavailable?: boolean }> {
  const { url, key } = supabaseEndpoint(env);
  const body: Record<string, unknown> = {
    action: "list_public",
    page_size: params.pageSize ?? 24,
  };
  if (params.learning) body.learning_language = params.learning;
  if (params.native) body.native_language = params.native;
  if (params.query) body.query = params.query;
  if (params.cursor) body.cursor = params.cursor;

  try {
    const response = await fetchFn(`${url}/functions/v1/shared-decks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: key,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      return { decks: [], next_cursor: null, unavailable: true };
    }

    const data = (await response.json()) as { decks?: DeckSummary[]; next_cursor?: string | null };
    if (!Array.isArray(data.decks)) return { decks: [], next_cursor: null, unavailable: true };
    return {
      decks: data.decks,
      next_cursor: typeof data.next_cursor === "string" ? data.next_cursor : null,
    };
  } catch {
    return { decks: [], next_cursor: null, unavailable: true };
  }
}

export async function fetchAllPublicDecks(
  env?: CFEnv,
  maxPages = 20,
  fetchFn: typeof fetch = fetch,
): Promise<DeckSummary[]> {
  const all: DeckSummary[] = [];
  let cursor: string | null = null;

  for (let i = 0; i < maxPages; i++) {
    const page = await fetchPublicDecks({ cursor, pageSize: 50 }, env, fetchFn);
    if (page.unavailable) throw new DeckServiceUnavailableError(null);
    all.push(...page.decks);
    if (!page.next_cursor || page.decks.length === 0) break;
    cursor = page.next_cursor;
  }

  return all;
}
