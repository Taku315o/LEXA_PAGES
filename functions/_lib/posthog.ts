import type { CFEnv } from "./cf.ts";

export const DEFAULT_POSTHOG_HOST = "https://eu.i.posthog.com";
export const DEFAULT_POSTHOG_PROJECT_TOKEN =
  "phc_B3PL6iuY6ikqTngFSWhPFG4mZnkH4VxTSN8LkHLEXWDQ";
export const PRODUCTION_ORIGIN = "https://lexa-learn.com";

const SAFE_PROP_VALUE_RE = /^[a-zA-Z0-9_/-]{1,80}$/;

export type WebPostHogEventName =
  | "web_article_viewed"
  | "web_article_video_played"
  | "web_article_phrase_saved"
  | "web_article_quiz_started"
  | "web_article_quiz_completed"
  | "web_article_deck_opened"
  | "web_store_clicked"
  | "web_learn_interaction";

export type PostHogCaptureContext = {
  request: Request;
  env: CFEnv;
};

export type PostHogCaptureResult = {
  sent: boolean;
  reason?: "opt_out" | "non_production_origin" | "missing_token" | "invalid_event" | "delivery_failed";
  status?: number;
};

export function isOptedOut(request: Request): boolean {
  const dnt = request.headers.get("dnt");
  const gpc = request.headers.get("sec-gpc");
  return dnt === "1" || gpc === "1";
}

export function sanitizeWebProps(
  raw: Record<string, unknown> | undefined,
): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [key, val] of Object.entries(raw)) {
    if (!/^[a-z][a-z0-9_]{0,40}$/.test(key)) continue;
    if (key.startsWith("$")) continue;
    if (typeof val === "boolean") {
      out[key] = val;
    } else if (typeof val === "number" && Number.isFinite(val)) {
      out[key] = val;
    } else if (typeof val === "string") {
      const trimmed = val.trim();
      if (SAFE_PROP_VALUE_RE.test(trimmed)) {
        out[key] = trimmed;
      }
    }
  }
  return out;
}

export function resolvePostHogToken(env: CFEnv | undefined): string {
  if (env?.POSTHOG_PROJECT_TOKEN !== undefined) {
    return env.POSTHOG_PROJECT_TOKEN.trim();
  }
  const isNodeTest = Boolean(
    (globalThis as { process?: { env?: Record<string, string | undefined> } })
      .process?.env?.NODE_TEST_CONTEXT,
  );
  if (isNodeTest) {
    return "";
  }
  return DEFAULT_POSTHOG_PROJECT_TOKEN.trim();
}

export async function captureWebPostHogEvent(
  context: PostHogCaptureContext,
  eventName: WebPostHogEventName,
  rawProps?: Record<string, unknown>,
  fetchImpl: typeof fetch = fetch,
): Promise<PostHogCaptureResult> {
  if (!eventName.startsWith("web_")) {
    return { sent: false, reason: "invalid_event" };
  }
  if (isOptedOut(context.request)) {
    return { sent: false, reason: "opt_out" };
  }

  let origin = "";
  try {
    origin = new URL(context.request.url).origin;
  } catch {
    return { sent: false, reason: "non_production_origin" };
  }

  const isProd = origin === PRODUCTION_ORIGIN;
  if (!isProd && context.env?.POSTHOG_CAPTURE_PREVIEW !== "1") {
    return { sent: false, reason: "non_production_origin" };
  }

  const token = resolvePostHogToken(context.env);
  if (!token) {
    return { sent: false, reason: "missing_token" };
  }

  const host = (context.env?.POSTHOG_HOST || DEFAULT_POSTHOG_HOST).replace(/\/+$/, "");
  const endpoint = `${host}/capture/`;

  const payload = {
    api_key: token,
    event: eventName,
    distinct_id: `web_anon_${crypto.randomUUID()}`,
    properties: {
      ...sanitizeWebProps(rawProps),
      $process_person_profile: false,
      $geoip_disable: true,
      surface: "web",
      build_channel: isProd ? "web_prod" : "web_preview",
    },
  };

  try {
    const res = await fetchImpl(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) {
      console.error(
        JSON.stringify({
          level: "error",
          event: "posthog_capture_failed",
          targetEvent: eventName,
          status: res.status,
        }),
      );
      return { sent: false, reason: "delivery_failed", status: res.status };
    }
    return { sent: true, status: res.status };
  } catch (err) {
    console.error(
      JSON.stringify({
        level: "error",
        event: "posthog_capture_failed",
        targetEvent: eventName,
        status: 0,
        error: err instanceof Error ? err.message : String(err),
      }),
    );
    return { sent: false, reason: "delivery_failed", status: 0 };
  }
}
