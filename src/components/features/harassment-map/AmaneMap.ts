import type { ComponentType, Ref } from "react";
import { Platform, TurboModuleRegistry } from "react-native";
import type { AmaneMapHandle, AmaneMapProps } from "./types";

type MapComponent = ComponentType<AmaneMapProps & { ref?: Ref<AmaneMapHandle> }>;

/**
 * MapLibre is native code: Expo Go and the web build do not include it, and importing it there throws.
 * The module is only required when its native side is registered; screens show their list fallback
 * otherwise (`MapView === null`).
 */
function loadMap(): MapComponent | null {
  if (Platform.OS === "web") return null;
  try {
    if (!TurboModuleRegistry.get("MLRNMapViewModule")) return null;
    // Lazy on purpose: importing MapLibre without its native module would crash.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return (require("./MapLibreView") as typeof import("./MapLibreView")).MapLibreView;
  } catch {
    return null;
  }
}

export const MapView = loadMap();
export const mapAvailable = MapView !== null;
