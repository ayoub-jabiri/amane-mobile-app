import * as Updates from "expo-updates";
import { getLocales } from "expo-localization";
import { LocaleProvider } from "expo-router";
import { createContext, use, useState, type PropsWithChildren } from "react";
import { Alert, DevSettings, I18nManager, Platform } from "react-native";
import i18n from "@/lib/i18n/i18next";
import { defaultLocale, getDirection, isLocale, matchLocale, type Direction } from "@/lib/i18n";
import { getPref, removePref, setPref } from "@/lib/storage";
import type { Locale } from "@/types";

export interface Preferences {
  locale: Locale;
  dir: Direction;
  isRTL: boolean;
  /** Asks to restart first when the reading direction changes. */
  setLocale: (next: Locale) => void;
  onboarded: boolean;
  completeOnboarding: () => void;
}

export interface BootState {
  locale: Locale;
  onboarded: boolean;
  /** True when the app is about to reload to apply the locale's direction. */
  reloading: boolean;
}

const PreferencesContext = createContext<Preferences | null>(null);

const canForceDirection = Platform.OS === "ios" || Platform.OS === "android";

function deviceLocale(): Locale {
  try {
    return matchLocale(getLocales().map((locale) => locale.languageTag).join(",")) ?? defaultLocale;
  } catch {
    return defaultLocale;
  }
}

async function reloadApp() {
  try {
    await Updates.reloadAsync();
  } catch {
    if (__DEV__) DevSettings.reload();
  }
}

function applyDirection(dir: Direction) {
  const rtl = dir === "rtl";
  I18nManager.allowRTL(rtl);
  I18nManager.forceRTL(rtl);
  I18nManager.swapLeftAndRightInRTL(true);
}

/**
 * Restores the saved language (or the device's) before the splash screen hides. RN only applies a
 * direction change after a restart, so a mismatch triggers one reload; the stored guard prevents a
 * loop on runtimes that ignore `forceRTL` (the layout then falls back to LocaleProvider alone).
 */
export async function bootstrapPreferences(): Promise<BootState> {
  const [stored, onboarded, guard] = await Promise.all([
    getPref("locale"),
    getPref("onboarded"),
    getPref("rtlReload"),
  ]);
  const locale = isLocale(stored) ? stored : deviceLocale();
  await i18n.changeLanguage(locale);
  const dir = getDirection(locale);
  let reloading = false;

  if (canForceDirection && I18nManager.isRTL !== (dir === "rtl")) {
    applyDirection(dir);
    if (guard !== dir) {
      await setPref("rtlReload", dir);
      reloading = true;
      void reloadApp();
    }
  } else if (guard) {
    await removePref("rtlReload");
  }
  return { locale, onboarded: onboarded === "1", reloading };
}

export function PreferencesProvider({ initial, children }: PropsWithChildren<{ initial: BootState }>) {
  const [locale, setLocaleState] = useState(initial.locale);
  const [onboarded, setOnboarded] = useState(initial.onboarded);
  const dir = getDirection(locale);

  const setLocale = (next: Locale) => {
    if (next === locale) return;
    const nextDir = getDirection(next);
    if (!canForceDirection || nextDir === dir) {
      setLocaleState(next);
      void i18n.changeLanguage(next);
      void setPref("locale", next);
      return;
    }
    const t = i18n.getFixedT(next);
    Alert.alert(t("app.language.restartTitle"), t("app.language.restartBody"), [
      { text: t("app.common.cancel"), style: "cancel" },
      {
        text: t("app.language.restartConfirm"),
        onPress: async () => {
          await setPref("locale", next);
          await setPref("rtlReload", nextDir);
          await i18n.changeLanguage(next);
          applyDirection(nextDir);
          await reloadApp();
        },
      },
    ]);
  };

  const completeOnboarding = () => {
    setOnboarded(true);
    void setPref("onboarded", "1");
  };

  const value: Preferences = {
    locale,
    dir,
    isRTL: dir === "rtl",
    setLocale,
    onboarded,
    completeOnboarding,
  };

  return (
    <PreferencesContext value={value}>
      <LocaleProvider direction={dir}>{children}</LocaleProvider>
    </PreferencesContext>
  );
}

export function usePreferences(): Preferences {
  const value = use(PreferencesContext);
  if (!value) throw new Error("usePreferences must be used inside PreferencesProvider");
  return value;
}
