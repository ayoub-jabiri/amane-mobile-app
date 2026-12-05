import { ApiError } from "@/lib/api/errors";
import { relativeTime, writeErrorKind } from "./format";

describe("writeErrorKind", () => {
  it("recognises a contact detail refusal", () => {
    expect(writeErrorKind(new ApiError("The text contains contact-details", 422))).toBe("contact");
  });

  it("maps other failures", () => {
    expect(writeErrorKind(new ApiError("bad", 422))).toBe("invalid");
    expect(writeErrorKind(new ApiError("slow", 429))).toBe("rateLimited");
    expect(writeErrorKind(new ApiError("down", 503))).toBe("unavailable");
    expect(writeErrorKind(new Error("boom"))).toBe("unavailable");
  });
});

describe("relativeTime", () => {
  const now = Date.parse("2025-03-10T12:00:00Z");

  it("is empty for an invalid date", () => {
    expect(relativeTime("nope", "en", now)).toBe("");
  });

  it("formats in the visitor's language", () => {
    expect(relativeTime("2025-03-10T09:00:00Z", "en", now)).toBe("3 hours ago");
  });

  it("falls back to the date when Intl.RelativeTimeFormat is missing", () => {
    // Simulates a Hermes build without it.
    const descriptor = Object.getOwnPropertyDescriptor(Intl, "RelativeTimeFormat")!;
    Object.defineProperty(Intl, "RelativeTimeFormat", { ...descriptor, value: undefined });
    try {
      expect(relativeTime("2025-03-08T12:00:00Z", "en", now)).not.toBe("");
      expect(relativeTime("2025-03-08T12:00:00Z", "en", now)).not.toMatch(/ago/);
    } finally {
      Object.defineProperty(Intl, "RelativeTimeFormat", descriptor);
    }
  });
});
