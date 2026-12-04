import type { HarassmentReport } from "@/types";
import { bandFor, selectCells, withinRecentWeeks } from "./logic";

const report = (patch: Partial<HarassmentReport> = {}): HarassmentReport => ({
  id: Math.random().toString(36),
  cellId: "a",
  lat: 33.5899,
  lng: -7.6039,
  category: "verbal",
  period: "evening",
  createdWeek: "2026-W40",
  status: "published",
  ...patch,
});

const many = (count: number, patch: Partial<HarassmentReport> = {}) => Array.from({ length: count }, () => report(patch));

describe("bandFor", () => {
  it("suppresses areas under the publication threshold and never exposes counts", () => {
    expect(bandFor(0)).toBeNull();
    expect(bandFor(2)).toBeNull();
    expect(bandFor(3)).toBe("3-5");
    expect(bandFor(5)).toBe("3-5");
    expect(bandFor(6)).toBe("6-10");
    expect(bandFor(10)).toBe("6-10");
    expect(bandFor(11)).toBe("11+");
  });
});

describe("selectCells", () => {
  it("publishes only cells with enough published reports", () => {
    const cells = selectCells([
      ...many(3),
      ...many(2, { cellId: "b" }),
      ...many(5, { cellId: "c", status: "pending" }),
      report({ cellId: "a", status: "hidden" }),
    ]);
    expect(cells.map((cell) => cell.cellId)).toEqual(["a"]);
    expect(cells[0].band).toBe("3-5");
  });

  it("applies filters before the threshold, and ranks the top categories", () => {
    const reports = [...many(3, { category: "following" }), ...many(2, { category: "verbal", period: "night" })];
    expect(selectCells(reports, { category: "verbal", period: "all" })).toEqual([]);
    const [cell] = selectCells(reports);
    expect(cell.band).toBe("3-5");
    expect(cell.topCategories[0]).toBe("following");
    expect(cell.periods).toEqual(["evening", "night"]);
  });

  it("names the nearest city", () => {
    const [cell] = selectCells(many(3));
    expect(cell.cityId).toBeTruthy();
  });
});

describe("withinRecentWeeks", () => {
  it("keeps the last weeks relative to the newest report, across years", () => {
    const reports = [
      report({ id: "old", createdWeek: "2025-W48" }),
      report({ id: "new", createdWeek: "2026-W02" }),
      report({ id: "edge", createdWeek: "2025-W52" }),
    ];
    expect(withinRecentWeeks(reports, 4).map((item) => item.id)).toEqual(["new", "edge"]);
  });

  it("returns nothing when no week is valid", () => {
    expect(withinRecentWeeks([report({ createdWeek: "soon" })], 4)).toEqual([]);
  });
});
