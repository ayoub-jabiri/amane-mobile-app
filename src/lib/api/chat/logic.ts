import {
  CHAT_HISTORY_MAX_TURNS,
  CHAT_MAX_COOLDOWN_S,
  CHAT_MAX_LENGTH,
  CHAT_RATE_LIMIT_COOLDOWN_S,
  VOICE_MIME_TYPES,
} from "@/lib/constants";
import type { TranscribeLanguage } from "@/lib/schemas/chat";
import type { ChatMessage, Locale } from "@/types";
import { ApiError, toApiError } from "../errors";

/** What the demo (./mock) and the real proxy calls (./index) both implement. */
export interface ChatImpl {
  /**
   * `locale` only picks the demo answer; the model answers in the language the user writes in.
   * `context` is optional and sent only when it exists: a shared position and the last turns.
   */
  answer(message: string, locale: Locale, signal?: AbortSignal, context?: ChatContext): Promise<string>;
  /**
   * Speech to text. Resolves with the trimmed transcript, `""` when no speech was recognised.
   * `audio` is null in the static demo, which records nothing.
   */
  transcribe(audio: VoiceClip | null, options: TranscribeOptions): Promise<string>;
}

/** A recorded file on the device, uploaded as multipart (React Native's `{ uri, type, name }` part). */
export interface VoiceClip {
  uri: string;
  mimeType: VoiceMimeType;
}

export interface TranscribeOptions {
  /** The page's language: a hint for the recogniser (and the demo text). */
  locale: Locale;
  /** Cancels the upload; rejects with an `AbortError`. */
  signal?: AbortSignal;
}

/** A position the visitor chose to share, to find the nearest support center. Never stored. */
export interface ChatLocation {
  latitude: number;
  longitude: number;
}

/** About 100 m: precise enough to pick the nearest center, no more precise than needed. */
export function roundLocation({ latitude, longitude }: ChatLocation): ChatLocation {
  return { latitude: Math.round(latitude * 1000) / 1000, longitude: Math.round(longitude * 1000) / 1000 };
}

/** One earlier turn resent to the (stateless) backend so it remembers the situation and the city. */
export interface ChatHistoryItem {
  role: "user" | "assistant";
  content: string;
}

/** What `sendMessage` adds to the message itself. */
export interface ChatContext {
  location?: ChatLocation;
  history?: ChatHistoryItem[];
}

/**
 * The last real turns of a conversation, oldest first, as the backend expects them: at most
 * `CHAT_HISTORY_MAX_TURNS`, each within the backend's length limit, nothing empty. Pass the messages
 * that come *before* the one being sent. Welcome text and error banners are not messages, so they
 * never appear here.
 */
export function buildChatHistory(messages: readonly ChatMessage[]): ChatHistoryItem[] {
  return messages
    .map(({ role, content }) => ({ role, content: content.trim().slice(0, CHAT_MAX_LENGTH) }))
    .filter((turn) => turn.content !== "")
    .slice(-CHAT_HISTORY_MAX_TURNS);
}

export interface SendMessageOptions {
  /** Aborts the request (e.g. on unmount or "New conversation"); rejects with an `AbortError`. */
  signal?: AbortSignal;
  /** Shared position, only when the visitor opted in. */
  location?: ChatLocation | null;
  /** The turns before this message (see `buildChatHistory`); empty or omitted for a new conversation. */
  history?: ChatHistoryItem[];
}

export type ChatValidation = { ok: true; message: string } | { ok: false; reason: "empty" | "tooLong" };

export function validateChatMessage(raw: string): ChatValidation {
  const message = raw.trim();
  if (!message) return { ok: false, reason: "empty" };
  if (message.length > CHAT_MAX_LENGTH) return { ok: false, reason: "tooLong" };
  return { ok: true, message };
}

export type ChatErrorKind = "network" | "invalid" | "rateLimited" | "unavailable" | "generic";

export interface ChatErrorInfo {
  kind: ChatErrorKind;
  /** Seconds during which sending stays disabled (429, or 503 with `Retry-After`). */
  cooldown?: number;
}

/** Maps any error thrown by `sendMessage` to what the chat UI shows. */
export function describeChatError(error: unknown): ChatErrorInfo {
  const { kind, retryAfter } = toApiError(error);
  const cooldown = retryAfter === undefined ? undefined : Math.min(retryAfter, CHAT_MAX_COOLDOWN_S);
  switch (kind) {
    case "timeout":
    case "network":
      return { kind: "network" };
    case "invalid":
      return { kind: "invalid" };
    case "rateLimited":
      return { kind: "rateLimited", cooldown: cooldown || CHAT_RATE_LIMIT_COOLDOWN_S };
    case "unavailable":
      return cooldown ? { kind: "unavailable", cooldown } : { kind: "unavailable" };
    default:
      return { kind: "generic" };
  }
}

export function createId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function createUserMessage(content: string): ChatMessage {
  return { id: createId(), role: "user", content };
}

export type VoiceMimeType = (typeof VOICE_MIME_TYPES)[number];

/** `audio/webm;codecs=opus` -> `audio/webm`; `null` when the container is not accepted. */
export function voiceMimeType(type: string): VoiceMimeType | null {
  const base = type.split(";")[0].trim().toLowerCase();
  return (VOICE_MIME_TYPES as readonly string[]).includes(base) ? (base as VoiceMimeType) : null;
}

/**
 * The recogniser's language hint. Darija goes as Arabic (there is no Darija model); Amazigh has
 * no supported code, so the language is left to auto-detection.
 */
export function transcribeLanguage(locale: Locale): TranscribeLanguage | undefined {
  switch (locale) {
    case "ar":
    case "ary":
      return "ar";
    case "fr":
    case "en":
      return locale;
    default:
      return undefined;
  }
}

/** Everything the voice input can show; the recorder's own errors come first. */
export type VoiceErrorKind =
  | "permissionDenied"
  | "noMicrophone"
  | "unsupported"
  | "tooShort"
  | "tooLarge"
  | "failed"
  | "rateLimited"
  | "unavailable"
  | "network";

/** Thrown by `transcribe` when nothing was recognised, so the UI can ask to try again. */
export const noSpeechError = () => new ApiError("No speech was recognised", 422, undefined, "invalid");

/** Maps any error thrown by `transcribe` to what the voice input shows. */
export function describeTranscribeError(error: unknown): VoiceErrorKind {
  const apiError = toApiError(error);
  if (apiError.status === 413) return "tooLarge";
  switch (apiError.kind) {
    case "timeout":
    case "network":
      return "network";
    case "rateLimited":
      return "rateLimited";
    case "unavailable":
      return "unavailable";
    default:
      return "failed";
  }
}

/** Answers are plain text; strip the little Markdown a model may still emit, and keep links as text. */
export function plainAnswer(content: string) {
  return content
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1 ($2)")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[-*]\s+/gm, "• ");
}
