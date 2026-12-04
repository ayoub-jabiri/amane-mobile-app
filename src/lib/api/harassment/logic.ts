import {
  harassmentCategories,
  harassmentCities,
  harassmentGuidanceLinks,
  harassmentPeriods,
  reportBands,
} from "@/data/harassment";
import { MIN_PUBLISH_REPORTS } from "@/lib/constants";
import { snapToCell } from "@/lib/geo/snapToCell";
import { defaultLocale, localize } from "@/lib/i18n";
import { categoryIds, periodIds, reportBandIds } from "@/lib/schemas/common";
import { reportInputSchema } from "@/lib/schemas/harassment";
import type {
  FlagCellResult,
  GuidanceLink,
  HarassmentCategory,
  HarassmentCategoryId,
  HarassmentCell,
  HarassmentCity,
  HarassmentCityArea,
  HarassmentFilters,
  HarassmentPeriod,
  HarassmentPeriodId,
  HarassmentReport,
  HarassmentReportInput,
  HarassmentReportResult,
  Locale,
  MapBounds,
  ReportBand,
  SnappedPosition,
} from "@/types";
import { ApiError } from "../errors";

/* Pure helpers of the harassment map, shared by the mock, the real proxy calls and the server mappers. */

/** Landmark labels are only attached to cells within ~600 m of the landmark. */
const LABEL_RADIUS_DEG = 0.006;
const MAX_TOP_CATEGORIES = 3;

export const ALL_FILTERS: HarassmentFilters = {
  category: "all",
  period: "all",
};

export interface GetCellsOptions {
  locale: Locale;
  /** Demo only: waits a little, like a request would. Ignored by the real calls. */
  simulateLatency?: boolean;
  /** Aborts the real request (rejects with an `AbortError`). Ignored by the demo. */
  signal?: AbortSignal;
}

/** What the demo (./mock) and the real proxy calls (./index) both implement. */
export interface HarassmentImpl {
  getCells(bounds: MapBounds | null, filters: HarassmentFilters, options: GetCellsOptions): Promise<HarassmentCell[]>;
  submitReport(report: PreparedReport): Promise<HarassmentReportResult>;
  flagCell(cellId: string): Promise<FlagCellResult>;
}

/** Proxy path of the cells request: bounds to 4 decimals, filters only when not "all". */
export function cellsPath(bounds: MapBounds | null, filters: HarassmentFilters): string {
  const params = new URLSearchParams();
  if (bounds) for (const [key, value] of Object.entries(bounds)) params.set(key, value.toFixed(4));
  if (filters.category !== "all") params.set("category", filters.category);
  if (filters.period !== "all") params.set("period", filters.period);
  const query = params.toString();
  return query ? `/harassment/cells?${query}` : "/harassment/cells";
}

export function bandFor(count: number): ReportBand | null {
  if (count < MIN_PUBLISH_REPORTS) return null;
  if (count <= 2) return "1-2";
  if (count <= 5) return "3-5";
  if (count <= 10) return "6-10";
  return "11+";
}

function rankBy<T extends string>(values: T[], order: readonly T[]): T[] {
  const counts = new Map<T, number>();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts.keys()].sort((a, b) => counts.get(b)! - counts.get(a)! || order.indexOf(a) - order.indexOf(b));
}

export const citiesFor = (locale: Locale) => localize<HarassmentCity[]>(harassmentCities, locale);

export function locate(cities: readonly HarassmentCity[], lat: number, lng: number) {
  let city = cities[0];
  let cityDistance = Infinity;
  let label: string | undefined;
  let labelDistance = LABEL_RADIUS_DEG;
  for (const candidate of cities) {
    const distance = Math.hypot(candidate.lat - lat, candidate.lng - lng);
    if (distance < cityDistance) {
      city = candidate;
      cityDistance = distance;
    }
    for (const area of candidate.areas) {
      const d = Math.hypot(area.lat - lat, area.lng - lng);
      if (d <= labelDistance) {
        label = area.label;
        labelDistance = d;
      }
    }
  }
  return { cityId: city.id, label };
}

export const inBounds = (cell: HarassmentCell, bounds: MapBounds) =>
  cell.centerLat >= bounds.south &&
  cell.centerLat <= bounds.north &&
  cell.centerLng >= bounds.west &&
  cell.centerLng <= bounds.east;

/** The published cells whose centre lies inside `bounds`. */
export const cellsInBounds = (cells: readonly HarassmentCell[], bounds: MapBounds) =>
  cells.filter((cell) => inBounds(cell, bounds));

/** Grid the view bounds are snapped to, so near-identical views share one request (and cache entry). */
export const BOUNDS_GRID_DEGREES = 0.05;

const snapDown = (value: number) => Math.floor(value / BOUNDS_GRID_DEGREES + 1e-9) * BOUNDS_GRID_DEGREES;
const snapUp = (value: number) => Math.ceil(value / BOUNDS_GRID_DEGREES - 1e-9) * BOUNDS_GRID_DEGREES;
const round4 = (value: number) => Math.round(value * 1e4) / 1e4;

/** Grows `bounds` outward to the BOUNDS_GRID_DEGREES grid. Idempotent. */
export function snapBounds(bounds: MapBounds): MapBounds {
  return {
    south: round4(snapDown(bounds.south)),
    west: round4(snapDown(bounds.west)),
    north: round4(snapUp(bounds.north)),
    east: round4(snapUp(bounds.east)),
  };
}

/**
 * Largest view (in degrees, per side) asked for as its own box (the backend refuses boxes over 0.5°).
 * Wider views are cut from the national overview, which needs no extra request.
 */
export const MAX_VIEW_DEGREES = 0.49;

/** Whether a (snapped) view gets its own request: the national overview is capped by the backend. */
export const needsViewRequest = (bounds: MapBounds) =>
  bounds.north - bounds.south <= MAX_VIEW_DEGREES && bounds.east - bounds.west <= MAX_VIEW_DEGREES;

/**
 * Pure aggregation: published reports only, filtered, grouped per cell, and suppressed below
 * MIN_PUBLISH_REPORTS. Pending and hidden reports never influence the output.
 * Landmark labels are in `locale`.
 */
export function selectCells(
  reports: readonly HarassmentReport[],
  filters: HarassmentFilters = ALL_FILTERS,
  bounds?: MapBounds | null,
  locale: Locale = defaultLocale,
): HarassmentCell[] {
  const cities = citiesFor(locale);
  const groups = new Map<string, HarassmentReport[]>();
  for (const report of reports) {
    if (report.status !== "published") continue;
    if (filters.category !== "all" && report.category !== filters.category) continue;
    if (filters.period !== "all" && report.period !== filters.period) continue;
    groups.set(report.cellId, [...(groups.get(report.cellId) ?? []), report]);
  }

  const cells: HarassmentCell[] = [];
  for (const [cellId, members] of groups) {
    const band = bandFor(members.length);
    if (!band) continue;
    const { lat, lng } = members[0];
    const cell: HarassmentCell = {
      cellId,
      centerLat: lat,
      centerLng: lng,
      band,
      topCategories: rankBy<HarassmentCategoryId>(
        members.map((report) => report.category),
        categoryIds,
      ).slice(0, MAX_TOP_CATEGORIES),
      periods: rankBy<HarassmentPeriodId>(
        members.map((report) => report.period),
        periodIds,
      ),
      ...locate(cities, lat, lng),
    };
    if (!bounds || inBounds(cell, bounds)) cells.push(cell);
  }
  return cells;
}

/** City roll-up for the overview: one entry per city with at least one published cell. */
export function groupCellsByCity(
  cells: readonly HarassmentCell[],
  locale: Locale = defaultLocale,
): HarassmentCityArea[] {
  const byCity = new Map<string, HarassmentCell[]>();
  for (const cell of cells) byCity.set(cell.cityId, [...(byCity.get(cell.cityId) ?? []), cell]);

  return citiesFor(locale).flatMap((city) => {
    const members = byCity.get(city.id);
    if (!members) return [];
    const band = members.reduce<ReportBand>(
      (max, cell) => (reportBandIds.indexOf(cell.band) > reportBandIds.indexOf(max) ? cell.band : max),
      reportBandIds[0],
    );
    return [{ cityId: city.id, name: city.name, lat: city.lat, lng: city.lng, band, cellCount: members.length }];
  });
}

/* ---------------------------------- time window ---------------------------------- */

/** `"2026-W41"` -> a number that orders weeks across years; NaN when malformed. */
export function weekIndex(isoWeek: string): number {
  const match = /^(\d{4})-W(\d{2})$/.exec(isoWeek);
  return match ? Number(match[1]) * 53 + Number(match[2]) : NaN;
}

/**
 * The "last 30 days" filter of the demo. Reports carry only an ISO week, so it keeps the reports of
 * the last `weeks` weeks of the dataset (relative to its newest report, not to today, so the demo
 * never goes empty as time passes).
 */
export function withinRecentWeeks(reports: readonly HarassmentReport[], weeks: number): HarassmentReport[] {
  const indexes = reports.map((report) => weekIndex(report.createdWeek));
  const newest = Math.max(...indexes.filter(Number.isFinite));
  if (!Number.isFinite(newest)) return [];
  return reports.filter((_, i) => indexes[i] > newest - weeks);
}

/* --------------------------------- static content --------------------------------- */

export async function getHarassmentCategories(locale: Locale): Promise<HarassmentCategory[]> {
  return localize<HarassmentCategory[]>(harassmentCategories, locale);
}

export async function getHarassmentPeriods(locale: Locale): Promise<HarassmentPeriod[]> {
  return localize<HarassmentPeriod[]>(harassmentPeriods, locale);
}

export async function getReportBands(): Promise<ReportBand[]> {
  return reportBands;
}

/** Cities and broad public areas for the no-map position picker. */
export async function getHarassmentCities(locale: Locale): Promise<HarassmentCity[]> {
  return citiesFor(locale);
}

export async function getHarassmentGuidanceLinks(locale: Locale): Promise<GuidanceLink[]> {
  return localize<GuidanceLink[]>(harassmentGuidanceLinks, locale);
}

/* ------------------------------------- reports ------------------------------------- */

/** A validated report, re-snapped: whatever the client sent, only the cell centre is kept. */
export interface PreparedReport {
  position: SnappedPosition;
  category: HarassmentCategoryId;
  period: HarassmentPeriodId;
}

/**
 * Throws an `invalid` `ApiError` whose message is the first problem, in this order:
 * "consent-required", "position", "category", "period".
 */
export function prepareReport(input: HarassmentReportInput): PreparedReport {
  const parsed = reportInputSchema.safeParse(input);
  if (!parsed.success) throw new ApiError(parsed.error.issues[0].message, 422, undefined, "invalid");
  const { position, category, period } = parsed.data;
  return { position: snapToCell(position.lat, position.lng), category, period };
}
