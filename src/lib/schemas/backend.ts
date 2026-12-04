import { z } from "zod";
import { chatAnswerSchema, transcriptSchema } from "./chat";
import { CELL_ID, categoryIdSchema, periodIdSchema, reportBandSchema } from "./common";

/*
 * Himaya responses, validated loosely: only the fields the proxy reads are checked, unknown ones
 * are ignored. Laravel may serialize decimals as strings, so numbers accept numeric strings.
 */

const numeric = z.union([z.number(), z.string().trim().min(1).transform(Number)]).pipe(z.number());

/** `POST /chat`. */
export const backendChatSchema = z.object({ data: chatAnswerSchema });

/** `POST /chat/transcribe`: `{ data: { text } }`. */
export const backendTranscriptSchema = z.object({ data: transcriptSchema });

/** `GET /public/harassment/cells`: `{ data: Cell[] }`. Cells are checked one by one. */
export const backendPublicCellsSchema = z.object({ data: z.array(z.unknown()) });

/** A published cell: centre and band only (no counts, scores or timestamps). */
export const backendPublicCellSchema = z.object({
  cellId: z.string().regex(CELL_ID),
  centerLat: numeric,
  centerLng: numeric,
  band: reportBandSchema,
  topCategories: z.array(categoryIdSchema),
  periods: z.array(periodIdSchema),
});

/** `GET /public/centers`: `{ data: DirectoryEntry[] }`. Entries are checked one by one. */
export const backendDirectorySchema = z.object({ data: z.array(z.unknown()) });

const nullableText = z
  .string()
  .nullish()
  .transform((value) => value ?? null);
const nullableNumeric = numeric.nullish().transform((value) => value ?? null);

/** One entry of the official support directory (Projet Aïcha, Béni Mellal-Khénifra). */
export const backendDirectoryEntrySchema = z.object({
  id: z.string(),
  category: z.string(),
  name: z.string(),
  province: nullableText,
  city: nullableText,
  address: nullableText,
  phones: z.array(z.string()).default([]),
  email: nullableText,
  website: nullableText,
  latitude: nullableNumeric,
  longitude: nullableNumeric,
});

export type PublicCell = z.infer<typeof backendPublicCellSchema>;
export type DirectoryEntry = z.infer<typeof backendDirectoryEntrySchema>;
