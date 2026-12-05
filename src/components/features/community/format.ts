import { ApiError } from "@/lib/api/errors";
import { localeConfig } from "@/lib/i18n";
import type { Locale } from "@/types";

const UNITS: readonly [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 365 * 24 * 3600],
  ["month", 30 * 24 * 3600],
  ["day", 24 * 3600],
  ["hour", 3600],
  ["minute", 60],
];

function relativeFormatter(locale: Locale): Intl.RelativeTimeFormat | null {
  if (typeof Intl === "undefined" || typeof Intl.RelativeTimeFormat !== "function") return null;
  try {
    const tags = Intl.RelativeTimeFormat.supportedLocalesOf([...localeConfig[locale].intl]);
    return new Intl.RelativeTimeFormat(tags[0] ?? localeConfig[locale].htmlLang, { numeric: "auto" });
  } catch {
    return null;
  }
}

/**
 * "3 hours ago" in the visitor's language (first `Intl` tag the runtime supports, as for dates
 * elsewhere). Hermes builds without `Intl.RelativeTimeFormat` fall back to the plain date.
 */
export function relativeTime(iso: string, locale: Locale, now = Date.now()): string {
  const time = Date.parse(iso);
  if (Number.isNaN(time)) return "";
  const formatter = relativeFormatter(locale);
  if (!formatter) {
    try {
      return new Date(time).toLocaleDateString(localeConfig[locale].intl[0]);
    } catch {
      return new Date(time).toISOString().slice(0, 10);
    }
  }
  const seconds = Math.round((time - now) / 1000);
  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size) return formatter.format(Math.trunc(seconds / size), unit);
  }
  return formatter.format(0, "second");
}

export type WriteErrorKind = "contact" | "rateLimited" | "unavailable" | "invalid";

/** What to tell the visitor about a failed write (post or comment). */
export function writeErrorKind(error: unknown): WriteErrorKind {
  if (error instanceof ApiError) {
    if (error.kind === "rateLimited") return "rateLimited";
    if (error.kind === "invalid") return error.message.includes("contact-details") ? "contact" : "invalid";
  }
  return "unavailable";
}
