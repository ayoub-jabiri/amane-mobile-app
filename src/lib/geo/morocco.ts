import type { MultiPolygon, Polygon, Position } from "geojson";
import moroccoBuffered from "@/data/morocco-buffered.json";

/*
 * Morocco's outline (the Moroccan Sahara included), buffered by a few km so beaches, ports and
 * snapped coastal cells pass. Same data as the web app; the point-in-polygon test is a plain
 * ray cast so no geometry library ships in the bundle.
 */

const area = moroccoBuffered as unknown as Polygon | MultiPolygon;
const polygons: Position[][][] = area.type === "Polygon" ? [area.coordinates] : area.coordinates;

/** [west, south, east, north] of the outline. */
export const MOROCCO_BBOX = polygons
  .flat(2)
  .reduce<[number, number, number, number]>(
    ([w, s, e, n], [lng, lat]) => [Math.min(w, lng), Math.min(s, lat), Math.max(e, lng), Math.max(n, lat)],
    [Infinity, Infinity, -Infinity, -Infinity],
  );

/** How far (in degrees) the camera may pan beyond the outline. */
const PAN_PADDING = 3;

/** Camera bounds as [west, south, east, north]. */
export const MOROCCO_MAX_BOUNDS: [number, number, number, number] = [
  MOROCCO_BBOX[0] - PAN_PADDING,
  MOROCCO_BBOX[1] - PAN_PADDING,
  MOROCCO_BBOX[2] + PAN_PADDING,
  MOROCCO_BBOX[3] + PAN_PADDING,
];

function inRing(ring: Position[], x: number, y: number) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** True for points inside Morocco (including the Moroccan Sahara). Holes are respected. */
export function isInsideMorocco(lat: number, lng: number) {
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return false;
  const [west, south, east, north] = MOROCCO_BBOX;
  if (lng < west || lng > east || lat < south || lat > north) return false;
  return polygons.some(([outer, ...holes]) => inRing(outer, lng, lat) && !holes.some((hole) => inRing(hole, lng, lat)));
}
