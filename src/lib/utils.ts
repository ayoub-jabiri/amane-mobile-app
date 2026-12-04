import { ALLOWED_URL_SCHEMES } from "@/lib/constants";
import { localeConfig } from "@/lib/i18n";
import type { Locale } from "@/types";

/** 4 → "04", matching the two-digit numbering used across the design. */
export function pad2(value: number) {
  return value.toString().padStart(2, "0");
}

/** 7 → "00:07". */
export function formatSeconds(total: number) {
  const seconds = Math.max(0, Math.floor(total));
  return `${pad2(Math.floor(seconds / 60))}:${pad2(seconds % 60)}`;
}

const dateFormatters = new Map<Locale, Intl.DateTimeFormat>();

/** Long date in the locale's own format (Latin digits everywhere). */
export function formatDate(iso: string, locale: Locale) {
  let formatter = dateFormatters.get(locale);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(localeConfig[locale].intl as string[], {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
    dateFormatters.set(locale, formatter);
  }
  return formatter.format(new Date(iso));
}

/** Fills `{name}` placeholders in a translated string; unknown placeholders are left as is. */
export function interpolate(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/** True only for `tel:` numbers and `https:` URLs: nothing else may leave the app. */
export function isAllowedUrl(url: string) {
  const trimmed = url.trim();
  if (trimmed.startsWith("tel:")) return /^tel:\+?\d{2,15}$/.test(trimmed);
  try {
    const parsed = new URL(trimmed);
    return (ALLOWED_URL_SCHEMES as readonly string[]).includes(parsed.protocol) && parsed.hostname.length > 0;
  } catch {
    return false;
  }
}

/** Strips control and bidi-override characters from free text before it is sent or shown. */
export function sanitizeText(value: string) {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g, "");
}

/** Case- and accent-insensitive match, for the in-app search fields. */
export function normalizeSearch(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f\u064B-\u0652]/g, "")
    .toLowerCase()
    .trim();
}

/** "Maarif, Casablanca": joins place parts with the comma of the locale's script. */
export function joinPlace(parts: readonly (string | null | undefined)[], locale: Locale) {
  return parts.filter(Boolean).join(localeConfig[locale].dir === "rtl" ? "، " : ", ");
}