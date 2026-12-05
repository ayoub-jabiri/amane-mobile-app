import { z } from "zod";
import { MIN_PUBLISH_REPORTS } from "@/lib/constants";
import { MOROCCO_BBOX } from "@/lib/geo/morocco";
import { backendPublicCellSchema } from "@/lib/schemas/backend";
import { CELL_ID } from "@/lib/schemas/common";
import { flagResultSchema, reportResultSchema } from "@/lib/schemas/harassment";
import { publicCellsToCells } from "@/lib/api/services/mappers";
import type {
  FlagCellResult,
  GuidanceLink,
  HarassmentCategory,
  HarassmentCell,
  HarassmentCity,
  HarassmentCityArea,
  HarassmentFilters,
  HarassmentPeriod,
  HarassmentReportInput,
  HarassmentReportResult,
  Locale,
  MapBounds,
  ReportBand,
} from "@/types";
import { apiRequest } from "../client";
import { endpoints } from "../endpoints";
import { ApiError } from "../errors";
import { validItems } from "../validate";
import {
  cellsInBounds,
  cellsQuery,
  getHarassmentCategories,
  getHarassmentCities,
  getHarassmentGuidanceLinks,
  getHarassmentPeriods,
  groupCellsByCity,
  needsViewRequest,
  prepareReport,
  snapBounds,
} from "./logic";

export interface MapSummary {
  /** Approximate areas shown (published cells), never a report count. */
  areas: number;
  cities: number;
  /** Distinct harassment types among the shown areas. */
  categories: number;
  minimumReports: number;
  bands: ReportBand[];
}

/** Everything the home preview and the map screen show, computed once per filter set and language. */
export interface MapClusters {
  cells: HarassmentCell[];
  cities: HarassmentCityArea[];
  summary: MapSummary;
}

export interface CellsOptions {
  locale: Locale;
  signal?: AbortSignal;
}

const overlapsMorocco = (bounds: MapBounds) => {
  const [west, south, east, north] = MOROCCO_BBOX;
  return bounds.south < north && bounds.north > south && bounds.west < east && bounds.east > west;
};

/** `GET /public/harassment/cells`. The backend applies the privacy threshold and its time window. */
async function fetchPublicCells(
  bounds: MapBounds | null,
  filters: HarassmentFilters,
  { locale, signal }: CellsOptions,
): Promise<HarassmentCell[]> {
  const query = cellsQuery(bounds, filters);
  const items = await apiRequest(query ? `${endpoints.cells}?${query}` : endpoints.cells, {
    schema: z.array(z.unknown()),
    signal,
  });
  return publicCellsToCells(validItems(items, (item) => backendPublicCellSchema.safeParse(item)), locale);
}

/**
 * Published cells. `bounds: null` is the national overview. A small view (snapped to the shared grid,
 * so near-identical views share a cache entry) is asked for as its own box; a wider one is the
 * national overview cut to the view, since the backend refuses boxes over 0.5°.
 */
export async function getCells(
  bounds: MapBounds | null,
  filters: HarassmentFilters,
  options: CellsOptions,
): Promise<HarassmentCell[]> {
  if (!bounds) return fetchPublicCells(null, filters, options);
  const view = snapBounds(bounds);
  if (!overlapsMorocco(view)) return [];
  if (!needsViewRequest(view)) return cellsInBounds(await fetchPublicCells(null, filters, options), bounds);
  try {
    return await fetchPublicCells(view, filters, options);
  } catch (error) {
    // Our own checks passed, so a 422 means the box misses Morocco's outline: nothing to show.
    if (error instanceof ApiError && error.status === 422) return [];
    throw error;
  }
}

export function summarize(cells: readonly HarassmentCell[], locale: Locale): MapClusters {
  const cities = groupCellsByCity(cells, locale);
  return {
    cells: [...cells],
    cities,
    summary: {
      areas: cells.length,
      cities: cities.length,
      categories: new Set(cells.flatMap((cell) => cell.topCategories)).size,
      minimumReports: MIN_PUBLISH_REPORTS,
      bands: [...new Set(cells.map((cell) => cell.band))],
    },
  };
}

/** National overview of the anonymous map: published cells, city roll-up and a summary for the stats. */
export async function getMapClusters(filters: HarassmentFilters, options: CellsOptions): Promise<MapClusters> {
  return summarize(await getCells(null, filters, options), options.locale);
}

/**
 * Validates and snaps the report (throws an `invalid` ApiError otherwise), then sends only the cell
 * centre, the type and the time of day. The backend keeps it pending until moderation.
 */
export async function submitReport(input: HarassmentReportInput): Promise<HarassmentReportResult> {
  const report = prepareReport(input);
  return apiRequest(endpoints.reports, {
    method: "POST",
    schema: reportResultSchema,
    body: {
      lat: report.position.lat,
      lng: report.position.lng,
      category: report.category,
      period: report.period,
      consent: true,
    },
  });
}

/** "This area looks wrong": an anonymous flag on one published cell. */
export async function flagCell(cellId: string): Promise<FlagCellResult> {
  if (!CELL_ID.test(cellId)) throw new ApiError("Unknown cell", 422, undefined, "invalid");
  return apiRequest(endpoints.flagCell(cellId), { method: "POST", schema: flagResultSchema, body: {} });
}

export const getCategories = (locale: Locale): Promise<HarassmentCategory[]> => getHarassmentCategories(locale);
export const getPeriods = (locale: Locale): Promise<HarassmentPeriod[]> => getHarassmentPeriods(locale);
export const getCities = (locale: Locale): Promise<HarassmentCity[]> => getHarassmentCities(locale);
export const getGuidanceLinks = (locale: Locale): Promise<GuidanceLink[]> => getHarassmentGuidanceLinks(locale);
