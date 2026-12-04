import type { SnappedPosition } from "@/types";

/** ~145 m north–south. */
export const CELL_LAT_SIZE = 0.0013;
/** ~140 m east–west at Moroccan latitudes (cos 32° ≈ 0.85). */
export const CELL_LNG_SIZE = 0.0015;

const round = (value: number) => Math.round(value * 1e6) / 1e6;

/**
 * Snaps a point to the centre of its fixed ~150 m grid cell. Pure and deterministic, so the
 * same snapping can run on the device and again on the server. Callers must discard the
 * exact point immediately and keep only the result.
 */
export function snapToCell(lat: number, lng: number): SnappedPosition {
  const row = Math.floor(lat / CELL_LAT_SIZE);
  const col = Math.floor(lng / CELL_LNG_SIZE);
  return {
    cellId: `${row}_${col}`,
    lat: round((row + 0.5) * CELL_LAT_SIZE),
    lng: round((col + 0.5) * CELL_LNG_SIZE),
  };
}
