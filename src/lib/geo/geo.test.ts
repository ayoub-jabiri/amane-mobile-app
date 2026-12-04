import { isInsideMorocco } from "./morocco";
import { CELL_LAT_SIZE, CELL_LNG_SIZE, snapToCell } from "./snapToCell";

describe("isInsideMorocco", () => {
  it("accepts Moroccan cities, including the south", () => {
    expect(isInsideMorocco(33.5731, -7.5898)).toBe(true); // Casablanca
    expect(isInsideMorocco(34.0209, -6.8416)).toBe(true); // Rabat
    expect(isInsideMorocco(27.1536, -13.2033)).toBe(true); // Laâyoune
  });

  it("rejects points abroad, at sea, or invalid", () => {
    expect(isInsideMorocco(36.7538, 3.0588)).toBe(false); // Algiers
    expect(isInsideMorocco(37.3891, -5.9845)).toBe(false); // Seville
    expect(isInsideMorocco(33.5, -12)).toBe(false); // Atlantic
    expect(isInsideMorocco(Number.NaN, -7)).toBe(false);
  });
});

describe("snapToCell", () => {
  it("returns the same cell centre for any point in that cell", () => {
    const a = snapToCell(33.58901, -7.60391);
    const b = snapToCell(33.58905, -7.60385);
    expect(a).toEqual(b);
  });

  it("moves the point by at most half a cell", () => {
    const lat = 31.6295;
    const lng = -7.9811;
    const cell = snapToCell(lat, lng);
    expect(Math.abs(cell.lat - lat)).toBeLessThanOrEqual(CELL_LAT_SIZE / 2 + 1e-9);
    expect(Math.abs(cell.lng - lng)).toBeLessThanOrEqual(CELL_LNG_SIZE / 2 + 1e-9);
  });

  it("is idempotent", () => {
    const cell = snapToCell(34.0209, -6.8416);
    expect(snapToCell(cell.lat, cell.lng)).toEqual(cell);
  });
});
