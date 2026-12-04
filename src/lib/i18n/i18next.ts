import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { ar } from "@/messages/ar";
import { ary } from "@/messages/ary";
import { en } from "@/messages/en";
import { fr } from "@/messages/fr";
import { zgh } from "@/messages/zgh";
import { appAr } from "@/messages/app/ar";
import { appAry } from "@/messages/app/ary";
import { appEn } from "@/messages/app/en";
import { appFr } from "@/messages/app/fr";
import { appZgh } from "@/messages/app/zgh";
import type { Locale } from "@/types";
import { defaultLocale, localeFallbacks, locales } from "./locales";

/** Web dictionaries at the root of the `translation` namespace, mobile-only copy under `app`. */
export const resources = {
  ar: { translation: { ...ar, app: appAr } },
  ary: { translation: { ...ary, app: appAry } },
  zgh: { translation: { ...zgh, app: appZgh } },
  en: { translation: { ...en, app: appEn } },
  fr: { translation: { ...fr, app: appFr } },
} satisfies Record<Locale, { translation: unknown }>;

if (!i18n.isInitialized) {
  // eslint-disable-next-line import/no-named-as-default-member -- i18n.use is the documented API
  void i18n.use(initReactI18next).init({
    resources,
    lng: defaultLocale,
    supportedLngs: [...locales],
    fallbackLng: (code) => localeFallbacks[code as Locale] ?? [defaultLocale],
    defaultNS: "translation",
    initAsync: false,
    returnNull: false,
    // The shared dictionaries use `{name}` placeholders (the web app's format).
    interpolation: { escapeValue: false, prefix: "{", suffix: "}" },
    react: { useSuspense: false },
  });
}

export default i18n;
