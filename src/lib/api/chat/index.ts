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

export * from "./logic";

/**
 * Sends one question with, when available, the shared (rounded) position and the last turns.
 * The conversation itself is never stored, on the device or by the backend. `locale` is unused by
 * the backend (the model answers in the language the user writes in) but kept for symmetry.
 */
export async function sendMessage(
  message: string,
  _locale: Locale,
  { signal, location, history }: SendMessageOptions = {},
): Promise<string> {
  const { answer } = await apiRequest(endpoints.chat, {
    method: "POST",
    schema: chatAnswerSchema,
    signal,
    body: {
      message,
      ...(location ? roundLocation(location) : {}),
      ...(history?.length ? { history } : {}),
    },
  });
  return answer.trim();
}

const EXTENSIONS: Record<string, string> = { "audio/mp4": "m4a", "audio/x-m4a": "m4a", "audio/mpeg": "mp3", "audio/wav": "wav" };

/** Speech to text: uploads the recording as multipart and resolves with the trimmed transcript. */
export async function transcribe(audio: VoiceClip, options: TranscribeOptions): Promise<string> {
  const form = new FormData();
  const extension = EXTENSIONS[audio.mimeType] ?? audio.mimeType.split("/")[1] ?? "m4a";
  // React Native's multipart file part.
  form.append("audio", { uri: audio.uri, type: audio.mimeType, name: `voice.${extension}` } as unknown as Blob);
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
