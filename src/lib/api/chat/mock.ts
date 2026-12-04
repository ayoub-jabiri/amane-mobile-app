import { mockAnswer, mockTranscript } from "@/data/chat";
import { MOCK_CHAT_DELAY_MS, MOCK_TRANSCRIBE_DELAY_MS } from "@/lib/constants";
import type { Locale } from "@/types";
import type { ChatImpl, TranscribeOptions, VoiceClip } from "./logic";

// Hermes has no DOMException: a plain Error named "AbortError" is what `isAbortError` checks.
const abortError = () => Object.assign(new Error("The chat request was aborted"), { name: "AbortError" });

function delayed<T>(value: T, ms: number, signal?: AbortSignal): Promise<T> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(abortError());
    const timer = setTimeout(() => resolve(value), ms);
    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(abortError());
      },
      { once: true },
    );
  });
}

/** Demo answer in the app's language, after a short simulated delay. */
function answer(_message: string, locale: Locale, signal?: AbortSignal): Promise<string> {
  return delayed(mockAnswer[locale], MOCK_CHAT_DELAY_MS, signal);
}

/** A fixed sample question in the app's language; there is no audio in the demo. */
function transcribe(_audio: VoiceClip | null, { locale, signal }: TranscribeOptions): Promise<string> {
  return delayed(mockTranscript[locale], MOCK_TRANSCRIBE_DELAY_MS, signal);
}

export const mock = { answer, transcribe } satisfies ChatImpl;
