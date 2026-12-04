import { z } from "zod";
import { isInsideMorocco } from "@/lib/geo/morocco";
import { defaultLocale, isLocale } from "@/lib/i18n";
import type { Locale, MapBounds } from "@/types";
import { CELL_ID, categoryIdSchema, categoryIds, periodIdSchema, periodIds, reportBandSchema } from "./common";

/* ------------------------------------- reports ------------------------------------- */

interface ReportMessages {
  consent: string;
  position: string;
  category: string;
  period: string;
}

/**
 * Keys are checked in priority order (consent, position, category, period), so the first issue
 * is always the one to report.
 */
const reportSchema = (m: ReportMessages) =>
  z.object(
    {
      consent: z.literal(true, { error: m.consent }),
      position: z
        .object({ lat: z.number({ error: m.position }), lng: z.number({ error: m.position }) }, { error: m.position })
        .refine((p) => isInsideMorocco(p.lat, p.lng), { error: m.position }),
      category: z.enum(categoryIds, { error: m.category }),
      period: z.enum(periodIds, { error: m.period }),
    },
    { error: m.consent },
  );

/** What the report form hands to `submitReport`; issue messages are the codes the UI maps. */
export const reportInputSchema = reportSchema({
  consent: "consent-required",
  position: "position",
  category: "category",
  period: "period",
});

/** Body of `POST /api/backend/harassment/reports`: `{ lat, lng, category, period, consent }`. */
export const reportBodySchema = z.preprocess(
  (body) => {
    if (!body || typeof body !== "object") return body;
    const { lat, lng, ...rest } = body as Record<string, unknown>;
    return { ...rest, position: { lat, lng } };
  },
  reportSchema({
    consent: "Consent is required",
    position: "The position must be inside Morocco",
    category: "Unknown category",
    period: "Unknown period",
  }),
);

export const reportResultSchema = z.object({ status: z.literal("pending") });

/* -------------------------------------- cells -------------------------------------- */

const coordinate = z
  .string()
  .optional()
  .transform((raw) => (raw === undefined || raw.trim() === "" ? NaN : Number(raw)));

/**
 * Query of `GET /api/backend/harassment/cells`. Filters must be known ids (or absent); bounds and
 * locale are lenient: incomplete bounds mean "everywhere", an unknown locale the default one.
 */
export const cellsQuerySchema = z
  .object({
    south: coordinate,
    west: coordinate,
    north: coordinate,
    east: coordinate,
    category: z.union([z.literal("all"), categoryIdSchema], { error: "Unknown category" }).default("all"),
    period: z.union([z.literal("all"), periodIdSchema], { error: "Unknown period" }).default("all"),
    locale: z
      .string()
      .optional()
      .transform((value): Locale => (isLocale(value) ? value : defaultLocale)),
  })
  .transform(({ south, west, north, east, category, period, locale }) => ({
    bounds: [south, west, north, east].every(Number.isFinite) ? ({ south, west, north, east } satisfies MapBounds) : null,
    filters: { category, period },
    locale,
  }));

export const harassmentCellSchema = z.object({
  cellId: z.string(),
  centerLat: z.number(),
  centerLng: z.number(),
  band: reportBandSchema,
  topCategories: z.array(categoryIdSchema),
  periods: z.array(periodIdSchema),
  label: z.string().optional(),
  cityId: z.string(),
});

export const harassmentCellsSchema = z.array(harassmentCellSchema);

/* -------------------------------------- flags -------------------------------------- */

export const flagParamsSchema = z.object({
  cellId: z.string({ error: "Unknown cell" }).regex(CELL_ID, { error: "Unknown cell" }),
});

export const flagResultSchema = z.object({ status: z.enum(["received", "already-flagged"]) });
