import type { appAr } from "@/messages/app/ar";
import type { Locale } from "@/types";
import type { Widen } from "./locales";

export * from "./locales";

/** Shape of the mobile-only `app` namespace, derived from the Arabic source of truth. */
export type AppMessages = Widen<typeof appAr>;

/** Short code shown in the header language chip. */
export const localeChip: Record<Locale, string> = {
  ar: "AR",
  ary: "DR",
  zgh: "TZM",
  en: "EN",
  fr: "FR",
};
