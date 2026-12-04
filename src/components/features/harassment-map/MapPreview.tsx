import { StyleSheet, View } from "react-native";
import { MOROCCO_BBOX } from "@/lib/geo/morocco";
import { colors, radius } from "@/theme";
import type { HarassmentCityArea } from "@/types";
import { bandDiameter, BandBubble } from "./Band";

/**
 * Lightweight, non-interactive preview for the home card: city bubbles placed by their real
 * coordinates (equirectangular inside Morocco's bounding box). No tiles, so it costs nothing to show.
 */
export function MapPreview({ cities, height = 180 }: { cities: HarassmentCityArea[]; height?: number }) {
  const [west, south, east, north] = MOROCCO_BBOX;
  // Only the northern part of the bbox holds the cities; frame it so bubbles are not squeezed together.
  const frameSouth = Math.max(south, Math.min(...cities.map((city) => city.lat), north) - 1.5);
  const frameWest = Math.max(west, Math.min(...cities.map((city) => city.lng), east) - 1.5);
  const frameEast = Math.min(east, Math.max(...cities.map((city) => city.lng), west) + 1.5);

  return (
    <View style={[styles.canvas, { height }]}>
      <View style={styles.coast} />
      {cities.map((city) => {
        const size = bandDiameter[city.band] * 0.8;
        const x = (city.lng - frameWest) / (frameEast - frameWest || 1);
        const y = (north + 0.5 - city.lat) / (north + 0.5 - frameSouth || 1);
        return (
          // Geographic positions are physical: they must not mirror in RTL.
          <View
            key={city.cityId}
            style={[styles.marker, { left: `${x * 88 + 6}%`, top: `${y * 80 + 6}%`, marginLeft: -size / 2, marginTop: -size / 2 }]}
          >
            <BandBubble band={city.band} size={size} />
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: {
    width: "100%",
    borderRadius: radius.md,
    backgroundColor: colors.mint,
    overflow: "hidden",
    direction: "ltr",
  },
  coast: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: "14%",
    backgroundColor: "#D4E4EC",
  },
  marker: { position: "absolute" },
});
