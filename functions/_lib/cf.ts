export interface R2ObjectBody {
  body: ReadableStream | ArrayBuffer;
  arrayBuffer(): Promise<ArrayBuffer>;
}

export interface R2Bucket {
  get(key: string): Promise<R2ObjectBody | null>;
  put(
    key: string,
    value: ArrayBuffer | Uint8Array | ReadableStream | string,
    options?: { httpMetadata?: { contentType?: string; cacheControl?: string } },
  ): Promise<unknown>;
}

export interface CFEnv {
  CF_PAGES_COMMIT_SHA?: string;
  SUPABASE_URL?: string;
  SUPABASE_PUBLISHABLE_KEY?: string;
  SITE_URL?: string;
  NEXT_PUBLIC_ASC_PROVIDER_TOKEN?: string;
  ASC_PROVIDER_TOKEN?: string;
  POSTHOG_PROJECT_TOKEN?: string;
  POSTHOG_HOST?: string;
  POSTHOG_CAPTURE_PREVIEW?: string;
  OG_BUCKET?: R2Bucket;
}

export interface PagesContext<Params extends Record<string, string | string[]> = Record<string, string | string[]>> {
  request: Request;
  env: CFEnv;
  params: Params;
  waitUntil(promise: Promise<unknown>): void;
  next(): Promise<Response>;
}

export type PagesFunction<Params extends Record<string, string | string[]> = Record<string, string | string[]>> = (
  context: PagesContext<Params>,
) => Response | Promise<Response>;

interface EdgeCacheStorage {
  default?: Cache;
}

export function edgeCache(): Cache | null {
  try {
    const storage = (globalThis as unknown as { caches?: EdgeCacheStorage }).caches;
    return storage?.default ?? null;
  } catch {
    return null;
  }
}

export function cacheRequestKey(url: URL, variantKey = ""): Request {
  const normalized = new URL(url.toString());
  if (variantKey) normalized.searchParams.set("__v", variantKey);
  return new Request(normalized.toString(), { method: "GET" });
}
