import type { HarassmentCell } from "@/types";
import { cellsQuery, groupCellsByCity, needsViewRequest, prepareReport, snapBounds } from "./logic";

const cell = (patch: Partial<HarassmentCell> = {}): HarassmentCell => ({
  cellId: "evdmyjk",
  centerLat: 33.59,
  centerLng: -7.62,
  band: "1-2",
  topCategories: ["verbal"],
  periods: ["evening"],
  cityId: "casablanca",
  ...patch,
});

describe("cellsQuery", () => {
  it("is empty for the national overview without filters", () => {
    expect(cellsQuery(null, { category: "all", period: "all" })).toBe("");
  });

  it("sends the four bounds to 4 decimals and only the chosen filters", () => {
    const query = new URLSearchParams(
      cellsQuery({ south: 33.5, west: -7.70001, north: 33.6, east: -7.5 }, { category: "verbal", period: "all" }),
    );
    expect(Object.fromEntries(query)).toEqual({
      south: "33.5000",
      west: "-7.7000",
      north: "33.6000",
      east: "-7.5000",
      category: "verbal",
    });
  });

  it("sends the time of day as `period`", () => {
    expect(cellsQuery(null, { category: "all", period: "night" })).toBe("period=night");
  });
});

describe("view bounds", () => {
  it("snaps outward to the shared grid and stays idempotent", () => {
    const view = snapBounds({ south: 33.52, west: -7.66, north: 33.61, east: -7.51 });
    expect(view).toEqual({ south: 33.5, west: -7.7, north: 33.65, east: -7.5 });
    expect(snapBounds(view)).toEqual(view);
  });

  it("asks for a box only when the backend accepts its size", () => {
    expect(needsViewRequest({ south: 33.5, west: -7.7, north: 33.65, east: -7.5 })).toBe(true);
    expect(needsViewRequest({ south: 30, west: -9, north: 34, east: -5 })).toBe(false);
  });
});

describe("groupCellsByCity", () => {
  it("rolls cells up per city with the highest band", () => {
    const [city] = groupCellsByCity([cell(), cell({ cellId: "evdmyjm", band: "6-10" })], "en");
    expect(city).toMatchObject({ cityId: "casablanca", band: "6-10", cellCount: 2 });
  });
});

describe("prepareReport", () => {
  it("requires consent first", () => {
    expect(() =>
      prepareReport({ consent: false, position: { lat: 33.59, lng: -7.62 }, category: "verbal", period: "night" } as never),
    ).toThrow("consent-required");
  });

  it("keeps only the snapped cell centre", () => {
    const report = prepareReport({ consent: true, position: { lat: 33.591234, lng: -7.621234 }, category: "verbal", period: "night" } as never);
    expect(report.position.cellId).toMatch(/^-?\d+_-?\d+$/);
    expect(report.position.lat).not.toBe(33.591234);
  });
});
