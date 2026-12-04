import type { HarassmentCell, ReportBand } from "@/types";

/** At this zoom and above every published cell is drawn on its own. */
export const CLUSTER_MAX_ZOOM = 14;

const BAND_ORDER: ReportBand[] = ["1-2", "3-5", "6-10", "11+"];

export interface CellCluster {
  id: string;
  lat: number;
  lng: number;
  /** Highest band among the merged cells — clusters never reveal summed counts. */
  band: ReportBand;
  cells: HarassmentCell[];
}

/**
 * Lightweight grid aggregation (no extra dependency): below `CLUSTER_MAX_ZOOM` cells sharing a
 * coarse, zoom-dependent grid square are merged into one marker.
 */
export function clusterCells(
  cells: HarassmentCell[],
  zoom: number,
): CellCluster[] {
  if (zoom >= CLUSTER_MAX_ZOOM) {
    return cells.map((cell) => ({
      id: cell.cellId,
      lat: cell.centerLat,
      lng: cell.centerLng,
      band: cell.band,
      cells: [cell],
    }));
  }

  // Roughly 60 px on screen at the given zoom.
  const size = 80 / 2 ** zoom;
  const groups = new Map<string, HarassmentCell[]>();
  for (const cell of cells) {
    const key = `${Math.floor(cell.centerLat / size)}_${Math.floor(cell.centerLng / size)}`;
    groups.set(key, [...(groups.get(key) ?? []), cell]);
  }

  return [...groups.entries()].map(([key, members]) => ({
    id: members.length === 1 ? members[0].cellId : `z${zoom}_${key}`,
    lat:
      members.reduce((sum, cell) => sum + cell.centerLat, 0) / members.length,
    lng:
      members.reduce((sum, cell) => sum + cell.centerLng, 0) / members.length,
    band: members.reduce<ReportBand>(
      (max, cell) =>
        BAND_ORDER.indexOf(cell.band) > BAND_ORDER.indexOf(max)
          ? cell.band
          : max,
      "1-2",
    ),
    cells: members,
  }));
}
