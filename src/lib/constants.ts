import type { Locale } from "@/types";

/*
 * App-wide configuration. Only `EXPO_PUBLIC_*` variables are read here: they are inlined into the
 * bundle, so they must never hold a secret.
 */

/**
 * Static data from `src/data` (the default) or the real backend. Set EXPO_PUBLIC_USE_MOCK=false and
 * EXPO_PUBLIC_API_URL to switch every service at once.
 */
export const USE_MOCK = process.env.EXPO_PUBLIC_USE_MOCK !== "false";
/** Base URL of the Amane Laravel API (`{APP_URL}/api/v1`); endpoint paths start with `/public` or `/chat`. */
export const API_URL = (process.env.EXPO_PUBLIC_API_URL || "https://api.amane.ma/api/v1").replace(/\/+$/, "");
export const API_CLIENT_TIMEOUT_MS = 25_000;

/** Simulated latency of the static services, so loading states are exercised. */
export const MOCK_LATENCY_MS = 350;
/** Simulated latency for the mocked chat endpoint. */
export const MOCK_CHAT_DELAY_MS = 900;
/** Simulated latency for the mocked transcription. */
export const MOCK_TRANSCRIBE_DELAY_MS = 1200;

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
export const VOICE_MIME_TYPES = ["audio/webm", "audio/ogg", "audio/mp4", "audio/mpeg", "audio/wav"] as const;
/** The static voice mock stops "recording" by itself after this many seconds. */
export const MOCK_RECORDING_SECONDS = 7;

/**
 * Privacy threshold of the public harassment map: an area is never shown below this many published
 * reports. Mirrors the backend's SAFETY_PUBLIC_MIN_REPORTS (API_DOCS, "Public harassment map").
 */
export const MIN_PUBLISH_REPORTS = 3;
/** Minimum delay before a new report counts towards a cell (the API's SAFETY_PUBLISH_DELAY_MINUTES). */
export const MIN_REPORT_AGE_HOURS = 0;
/** Simulated per-session limit for anonymous reports in the static demo (the API enforces the real one). */
export const REPORT_RATE_LIMIT = 3;
export const REPORT_RATE_WINDOW_MS = 10 * 60 * 1000;
/**
 * "Last 30 days" filter. Reports only carry an ISO week, so the window is the last N weeks of the
 * dataset. The backend will take a `period=30d` query parameter (see README).
 */
export const RECENT_WINDOW_WEEKS = 5;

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
