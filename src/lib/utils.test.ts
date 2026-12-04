import { isAllowedUrl, joinPlace, normalizeSearch, sanitizeText } from "./utils";

describe("isAllowedUrl", () => {
  it("accepts https links and plain tel numbers", () => {
    expect(isAllowedUrl("https://adala.justice.gov.ma")).toBe(true);
    expect(isAllowedUrl("tel:+2125220000")).toBe(true);
    expect(isAllowedUrl("tel:8350")).toBe(true);
  });

  it("rejects every other scheme or malformed number", () => {
    expect(isAllowedUrl("http://example.com")).toBe(false);
    expect(isAllowedUrl("mailto:someone@example.com")).toBe(false);
    expect(isAllowedUrl("javascript:alert(1)")).toBe(false);
    expect(isAllowedUrl("tel:12;34")).toBe(false);
    expect(isAllowedUrl("not a url")).toBe(false);
  });
});

describe("sanitizeText", () => {
  it("strips control and bidi-override characters but keeps Arabic and newlines", () => {
    expect(sanitizeText("مرحبا\u202Eabc\u0007\nok")).toBe("مرحباabc\nok");
  });
});

describe("normalizeSearch", () => {
  it("ignores case, Latin accents and Arabic diacritics", () => {
    expect(normalizeSearch("  Fès ")).toBe("fes");
    expect(normalizeSearch("مَرَّاكُش")).toBe("مراكش");
  });
});

describe("joinPlace", () => {
  it("uses the Arabic comma in RTL locales and skips missing parts", () => {
    expect(joinPlace(["المعاريف", "الدار البيضاء"], "ar")).toBe("المعاريف، الدار البيضاء");
    expect(joinPlace(["Maarif", "Casablanca"], "fr")).toBe("Maarif, Casablanca");
    expect(joinPlace([undefined, "Rabat"], "en")).toBe("Rabat");
  });
});
