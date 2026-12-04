import { USE_MOCK } from "@/lib/constants";
import { chatAnswerSchema, transcriptSchema } from "@/lib/schemas/chat";
import type { Locale } from "@/types";
import { apiRequest } from "../client";
import { endpoints } from "../endpoints";
import {
  roundLocation,
  transcribeLanguage,
  type SendMessageOptions,
  type TranscribeOptions,
  type VoiceClip,
} from "./logic";
import { mock } from "./mock";

export * from "./logic";

/**
 * Sends one question with, when available, the shared (rounded) position and the last turns.
 * The conversation itself is never stored, on the device or by the backend.
 */
export async function sendMessage(
  message: string,
  locale: Locale,
  { signal, location, history }: SendMessageOptions = {},
): Promise<string> {
  const context = { location: location ? roundLocation(location) : undefined, history };
  if (USE_MOCK) return mock.answer(message, locale, signal);
  const { answer } = await apiRequest(endpoints.chat, {
    method: "POST",
    schema: chatAnswerSchema,
    signal,
    body: {
      message,
      ...(context.location ?? {}),
      ...(history?.length ? { history } : {}),
    },
  });
  return answer.trim();
}

/** Speech to text. The static demo returns a sample sentence; there is no recording to upload. */
export async function transcribe(audio: VoiceClip | null, options: TranscribeOptions): Promise<string> {
  if (USE_MOCK || !audio) return mock.transcribe(audio, options);
  const form = new FormData();
  // React Native's multipart file part.
  form.append("audio", { uri: audio.uri, type: audio.mimeType, name: `voice.${audio.mimeType.split("/")[1]}` } as unknown as Blob);
  const language = transcribeLanguage(options.locale);
  if (language) form.append("language", language);
  const { text } = await apiRequest(endpoints.transcribe, {
    method: "POST",
    schema: transcriptSchema,
    body: form,
    signal: options.signal,
  });
  return text.trim();
}
