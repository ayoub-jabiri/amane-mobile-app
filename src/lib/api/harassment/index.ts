import { z } from "zod";
import { seedHarassmentReports } from "@/data/harassment";
import { MIN_PUBLISH_REPORTS, RECENT_WINDOW_WEEKS, USE_MOCK } from "@/lib/constants";
import { backendPublicCellSchema } from "@/lib/schemas/backend";
import { reportResultSchema } from "@/lib/schemas/harassment";
import { publicCellsToCells } from "@/lib/api/services/mappers";
import type {
  GuidanceLink,
  HarassmentCategory,
  HarassmentCell,
  HarassmentCity,
  HarassmentCityArea,
  HarassmentPeriod,
  HarassmentReportInput,
  HarassmentReportResult,
  Locale,
  ReportBand,
} from "@/types";
import { apiRequest } from "../client";
import { endpoints } from "../endpoints";
import { simulateLatency, validItems } from "../simulate";
import {
  ALL_FILTERS,
  getHarassmentCategories,
  getHarassmentCities,
  getHarassmentGuidanceLinks,
  getHarassmentPeriods,
  groupCellsByCity,
  prepareReport,
  selectCells,
  withinRecentWeeks,
} from "./logic";
import { mock } from "./mock";

/** Date window of the map: every published report, or the last 30 days (see RECENT_WINDOW_WEEKS). Not the time of day. */
export type MapPeriod = "all" | "30d";

export interface MapSummary {
  /** Approximate areas shown (published cells), never a report count. */
  areas: number;
  cities: number;
  /** Distinct harassment types among the shown areas. */
  categories: number;
  minimumReports: number;
  bands: ReportBand[];
}

/** Everything the home preview and the map screen show, computed once per period and language. */
export interface MapClusters {
  cells: HarassmentCell[];
  cities: HarassmentCityArea[];
  summary: MapSummary;
}

export interface MapClustersOptions {
  period: MapPeriod;
  locale: Locale;
  signal?: AbortSignal;
}

async function fetchCells({ period, locale, signal }: MapClustersOptions): Promise<HarassmentCell[]> {
  if (USE_MOCK) {
    await simulateLatency();
    const reports = period === "30d" ? withinRecentWeeks(seedHarassmentReports, RECENT_WINDOW_WEEKS) : seedHarassmentReports;
    return selectCells(reports, ALL_FILTERS, null, locale);
  }
  // `window=30d` is the time filter proposed to the backend (see README); without it every published cell is returned.
  const path = period === "30d" ? `${endpoints.cells}?window=30d` : endpoints.cells;
  const items = await apiRequest(path, { schema: z.array(z.unknown()), signal });
  return publicCellsToCells(validItems(items, (item) => backendPublicCellSchema.safeParse(item)), locale);
}

/** National overview of the anonymous map: published cells, city roll-up and a summary for the stats. */
export async function getMapClusters(options: MapClustersOptions): Promise<MapClusters> {
  const cells = await fetchCells(options);
  const cities = groupCellsByCity(cells, options.locale);
  const bands = [...new Set(cells.map((cell) => cell.band))];
  return {
    cells,
    cities,
    summary: {
      areas: cells.length,
      cities: cities.length,
      categories: new Set(cells.flatMap((cell) => cell.topCategories)).size,
      minimumReports: MIN_PUBLISH_REPORTS,
      bands,
    },
  };
}

/**
 * Validates and snaps the report (throws an `invalid` ApiError otherwise), then sends only the cell
 * centre, the type and the time of day. The demo keeps it in memory, pending, and never shows it.
 */
export async function submitReport(input: HarassmentReportInput): Promise<HarassmentReportResult> {
  const report = prepareReport(input);
  if (USE_MOCK) return mock.submitReport(report);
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

export const getCategories = (locale: Locale): Promise<HarassmentCategory[]> => getHarassmentCategories(locale);
export const getPeriods = (locale: Locale): Promise<HarassmentPeriod[]> => getHarassmentPeriods(locale);
export const getCities = (locale: Locale): Promise<HarassmentCity[]> => getHarassmentCities(locale);
export const getGuidanceLinks = (locale: Locale): Promise<GuidanceLink[]> => getHarassmentGuidanceLinks(locale);
