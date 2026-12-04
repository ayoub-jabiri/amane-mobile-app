import { z } from "zod";
import { CHAT_HISTORY_MAX_TURNS, CHAT_MAX_LENGTH } from "@/lib/constants";

const INVALID = "Invalid chat message";

const coordinate = (limit: number) => z.number({ error: INVALID }).min(-limit, { error: INVALID }).max(limit, { error: INVALID });

/** One earlier turn. Only `user` and `assistant`: a `system` role would be a prompt-injection attempt. */
const historyTurnSchema = z.object(
  {
    role: z.enum(["user", "assistant"], { error: INVALID }),
    content: z.string({ error: INVALID }).trim().min(1, { error: INVALID }).max(CHAT_MAX_LENGTH, { error: INVALID }),
  },
  { error: INVALID },
);

/**
 * Body of `POST /api/backend/chat` (and of the backend's `POST /chat`). The optional position
 * (shared only when the visitor opts in) must come as a pair; it is used to find the nearest support center.
 * The optional `history` holds the last turns, because the backend keeps no conversation.
 */
export const chatRequestSchema = z
  .object(
    {
      message: z
        .string({ error: INVALID })
        .trim()
        .min(1, { error: INVALID })
        .max(CHAT_MAX_LENGTH, { error: INVALID }),
      latitude: coordinate(90).optional(),
      longitude: coordinate(180).optional(),
      history: z.array(historyTurnSchema, { error: INVALID }).max(CHAT_HISTORY_MAX_TURNS, { error: INVALID }).optional(),
    },
    { error: INVALID },
  )
  .refine((body) => (body.latitude === undefined) === (body.longitude === undefined), { error: INVALID });

/** `data` of a successful chat answer: a non-blank string. */
export const chatAnswerSchema = z.object({
  answer: z.string().refine((answer) => answer.trim().length > 0, { error: "The chat response has no answer" }),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;
export type ChatAnswer = z.infer<typeof chatAnswerSchema>;

/** Languages the transcription accepts as a hint (ISO 639-1; Darija is sent as `ar`). */
export const transcribeLanguageSchema = z.enum(["ar", "fr", "en"]);

/**
 * `data` of `POST /api/backend/chat/transcribe`. Untrusted text: trimmed and capped like a typed
 * message, and empty when no speech was recognised.
 */
export const transcriptSchema = z.object({
  text: z.string().transform((text) => text.trim().slice(0, CHAT_MAX_LENGTH)),
});

export type TranscribeLanguage = z.infer<typeof transcribeLanguageSchema>;
export type Transcript = z.infer<typeof transcriptSchema>;
