import { seedHarassmentReports } from "@/data/harassment";
import { REPORT_RATE_LIMIT, REPORT_RATE_WINDOW_MS } from "@/lib/constants";
import type {
  FlagCellResult,
  HarassmentCell,
  HarassmentFilters,
  HarassmentReport,
  HarassmentReportResult,
  MapBounds,
} from "@/types";
import { ApiError } from "../errors";
import { type GetCellsOptions, type HarassmentImpl, selectCells, type PreparedReport } from "./logic";

/*
 * Demo data layer: synthetic seed reports plus whatever is submitted in this tab. In memory only
 * (never storage): session reports stay pending, and flags and the rate-limit window disappear on
 * reload. Nothing is published, persisted or sent anywhere.
 */

export const SIMULATED_LATENCY_MS = 250;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let sessionReports: HarassmentReport[] = [];
let submissionTimes: number[] = [];
let flaggedCells = new Set<string>();

/** Test helper: forget everything submitted in this session. */
export function resetHarassmentSession() {
  sessionReports = [];
  submissionTimes = [];
  flaggedCells = new Set();
}

async function getCells(
  bounds: MapBounds | null,
  filters: HarassmentFilters,
  { locale, simulateLatency = false }: GetCellsOptions,
): Promise<HarassmentCell[]> {
  if (simulateLatency) await wait(SIMULATED_LATENCY_MS);
  return selectCells([...seedHarassmentReports, ...sessionReports], filters, bounds, locale);
}

async function submitReport({ position, category, period }: PreparedReport): Promise<HarassmentReportResult> {
  const now = Date.now();
  submissionTimes = submissionTimes.filter((time) => now - time < REPORT_RATE_WINDOW_MS);
  if (submissionTimes.length >= REPORT_RATE_LIMIT) throw new ApiError("rate-limited", 429);
  submissionTimes.push(now);

  await wait(SIMULATED_LATENCY_MS * 3);
  sessionReports.push({
    id: `session-${sessionReports.length + 1}`,
    cellId: position.cellId,
    lat: position.lat,
    lng: position.lng,
    category,
    period,
    createdWeek: "",
    status: "pending",
  });
  return { status: "pending" };
}

async function flagCell(cellId: string): Promise<FlagCellResult> {
  await wait(SIMULATED_LATENCY_MS);
  if (flaggedCells.has(cellId)) return { status: "already-flagged" };
  flaggedCells.add(cellId);
  return { status: "received" };
}

export const mock = { getCells, submitReport, flagCell } satisfies HarassmentImpl;
