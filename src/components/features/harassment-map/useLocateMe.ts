import * as Location from "expo-location";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { isInsideMorocco } from "@/lib/geo/morocco";
import type { LatLng } from "./types";

export type LocateStatus = "idle" | "locating" | "denied" | "outside" | "found";

/**
 * "Show my location": asks only when tapped, keeps the position in memory for the map only and never
 * sends or stores it. Positions outside Morocco leave the map where it is.
 */
export function useLocateMe(onFound: (position: LatLng) => void) {
  const { t } = useTranslation();
  const [status, setStatus] = useState<LocateStatus>("idle");
  const [position, setPosition] = useState<LatLng | null>(null);

  const locate = async () => {
    setStatus("locating");
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (!permission.granted) {
        setStatus("denied");
        return;
      }
      const current = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const next = { lat: current.coords.latitude, lng: current.coords.longitude };
      if (!isInsideMorocco(next.lat, next.lng)) {
        setStatus("outside");
        return;
      }
      setPosition(next);
      setStatus("found");
      onFound(next);
    } catch {
      setStatus("denied");
    }
  };

  const message =
    status === "denied"
      ? t("app.map.locateDenied")
      : status === "outside"
        ? t("app.map.locateOutside")
        : status === "found"
          ? t("harassmentMap.live.locate.here")
          : null;

  return { locate, status, position, message };
}
