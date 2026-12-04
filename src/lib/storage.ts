import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

/*
 * The only things Amane keeps on the device: the chosen language, whether onboarding was accepted,
 * and a guard against RTL reload loops. No report, message or location is ever persisted.
 */

const KEYS = {
  locale: "amane.locale",
  onboarded: "amane.onboarded",
  rtlReload: "amane.rtl-reload",
} as const;

export type PrefKey = keyof typeof KEYS;

const memory = new Map<string, string>();
const native = Platform.OS === "ios" || Platform.OS === "android";

export async function getPref(key: PrefKey): Promise<string | null> {
  try {
    return native ? await SecureStore.getItemAsync(KEYS[key]) : (memory.get(KEYS[key]) ?? null);
  } catch {
    return null;
  }
}

export async function setPref(key: PrefKey, value: string): Promise<void> {
  try {
    if (native) await SecureStore.setItemAsync(KEYS[key], value);
    else memory.set(KEYS[key], value);
  } catch {
    // Preferences are a convenience: failing to save one must never block the user.
  }
}

export async function removePref(key: PrefKey): Promise<void> {
  try {
    if (native) await SecureStore.deleteItemAsync(KEYS[key]);
    else memory.delete(KEYS[key]);
  } catch {
    // See setPref.
  }
}
