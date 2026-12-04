import { z } from "zod";
import type { HarassmentCategoryId, HarassmentPeriodId, ReportBand } from "@/types";

/** Same-origin proxy envelope: `{ success, message, data }`. */
export const envelope = <T extends z.ZodType>(data: T) =>
  z.object({ success: z.boolean(), message: z.string().optional(), data });

export const categoryIds = ["verbal", "following", "unwanted-contact", "work-study"] as const satisfies readonly HarassmentCategoryId[];
export const periodIds = ["morning", "afternoon", "evening", "night"] as const satisfies readonly HarassmentPeriodId[];
export const reportBandIds = ["1-2", "3-5", "6-10", "11+"] as const satisfies readonly ReportBand[];

export const categoryIdSchema = z.enum(categoryIds);
export const periodIdSchema = z.enum(periodIds);
export const reportBandSchema = z.enum(reportBandIds);

export const mapBoundsSchema = z.object({
  south: z.number(),
  west: z.number(),
  north: z.number(),
  east: z.number(),
});

/** ~150 m geohash cell id: precision 7, base32 without a, i, l, o. */
export const CELL_ID = /^[0-9b-hjkmnp-z]{7}$/;
