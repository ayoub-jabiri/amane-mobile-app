import type { Locale } from "@/types";

/*
 * App-wide configuration. Only `EXPO_PUBLIC_*` variables are read here: they are inlined into the
 * bundle, so they must never hold a secret.
 */

const DEFAULT_API_URL = "https://api.amane.ma/api/v1";
/** Hosts a development build may reach over plain http (simulator, Android emulator, LAN). */
const DEV_HTTP_HOST = /^(localhost|127\.0\.0\.1|10\.0\.2\.2|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)$/;

/**
 * Validates `EXPO_PUBLIC_API_URL`: https only, except plain http to a local host in development.
 * Duplicate and trailing slashes are dropped. Returns null when the value can't be used.
 */
export function parseApiUrl(raw: string | undefined, dev: boolean): string | null {
  if (!raw?.trim()) return null;
  let url: URL;
  try {
    url = new URL(raw.trim());
  } catch {
    return null;
  }
  const secure = url.protocol === "https:";
  const localDev = dev && url.protocol === "http:" && DEV_HTTP_HOST.test(url.hostname);
  if ((!secure && !localDev) || url.username || url.password || url.search || url.hash) return null;
  const path = url.pathname.replace(/\/{2,}/g, "/").replace(/\/+$/, "");
  return `${url.protocol}//${url.host}${path}`;
}

function resolveApiUrl(): string {
  const raw = process.env.EXPO_PUBLIC_API_URL;
  const parsed = parseApiUrl(raw, __DEV__);
  if (parsed) return parsed;
  if (raw && __DEV__) console.warn(`[amane] Ignoring invalid EXPO_PUBLIC_API_URL "${raw}", using ${DEFAULT_API_URL}`);
  return DEFAULT_API_URL;
}

/** Base URL of the Amane Laravel API (`{APP_URL}/api/v1`). The app calls it directly: there is no proxy. */
export const API_URL = resolveApiUrl();
export const API_CLIENT_TIMEOUT_MS = 25_000;

/** Matches the backend validation rule for `POST /chat`. */
export const CHAT_MAX_LENGTH = 2000;
/** The character counter appears once a message gets this close to the limit. */
export const CHAT_COUNTER_THRESHOLD = 200;
export const CHAT_RATE_LIMIT_COOLDOWN_S = 30;
export const CHAT_MAX_COOLDOWN_S = 120;
/** The backend keeps no conversation: the client resends the last turns with each message. */
export const CHAT_HISTORY_MAX_TURNS = 4;
/** The assistant is less reliable in these languages: the chat shows `chat.languageNotice`. */
export const CHAT_LOW_ACCURACY_LOCALES: readonly Locale[] = ["zgh"];

export const VOICE_MAX_SECONDS = 60;
export const VOICE_MIN_SECONDS = 1;
/** The remaining time is shown once a recording gets this close to the limit. */
export const VOICE_WARNING_SECONDS = 10;
export const VOICE_MAX_BYTES = 2 * 1024 * 1024;
/** Recordings are AAC in an MPEG-4 container (`.m4a`), which the backend accepts as `audio/mp4`. */
export const VOICE_MIME_TYPE = "audio/mp4";

/**
 * Privacy threshold of the public harassment map: an area is never shown below this many published
 * reports. The backend applies it (SAFETY_PUBLIC_MIN_REPORTS, default 1); the app only displays it.
 */
export const MIN_PUBLISH_REPORTS = 1;

/** Posts per feed page (the backend accepts 1-30, like the web proxy the app asks for 10). */
export const COMMUNITY_PAGE_SIZE = 10;
/** Feed search waits this long after the last keystroke. */
export const COMMUNITY_SEARCH_DEBOUNCE_MS = 350;

/**
 * Optional override of the map style (any MapLibre style URL, e.g. a self-hosted PMTiles style). By default
 * the app bundles the web's `map-style.json`: OpenFreeMap "liberty" without boundary layers or Western
 * Sahara labels, so nothing separates the Moroccan Sahara.
 */
export const MAP_STYLE_URL = process.env.EXPO_PUBLIC_MAP_STYLE_URL || null;
export const MAP_MIN_ZOOM = 4;
export const MAP_MAX_ZOOM = 17;
/** Opens on the whole country, the Moroccan Sahara included. */
export const MOROCCO_VIEW = { longitude: -7, latitude: 29.5, zoom: 4.2 };
/** Cells are clustered below this zoom; above it every approximate area is drawn on its own. */
export const MAP_CLUSTER_MAX_ZOOM = 11;
export const MAP_CLUSTER_RADIUS = 48;

export const CONTENT_LAST_UPDATED = "2026-11-09";

/** Only these schemes may leave the app (tap-to-call and https pages). */
export const ALLOWED_URL_SCHEMES = ["tel:", "https:"] as const;
