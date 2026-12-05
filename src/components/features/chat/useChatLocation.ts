import * as Location from "expo-location";
import { useState } from "react";
import type { ChatLocation } from "@/lib/api/chat";

export type ChatLocationStatus = "off" | "locating" | "on" | "denied" | "unavailable";

/**
 * Opt-in "share my location" for the chat: asked only when tapped, kept in memory, rounded to about
 * 100 m when sent (see `roundLocation`), and forgotten when turned off or when the screen closes.
 */
export function useChatLocation() {
  const [status, setStatus] = useState<ChatLocationStatus>("off");
  const [location, setLocation] = useState<ChatLocation | null>(null);

  const share = async () => {
    setStatus("locating");
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (!permission.granted) {
        setStatus("denied");
        return;
      }
      const current = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      setLocation({ latitude: current.coords.latitude, longitude: current.coords.longitude });
      setStatus("on");
    } catch {
      setStatus("unavailable");
    }
  };

  const stop = () => {
    setLocation(null);
    setStatus("off");
  };

  return { status, location, share, stop };
}
