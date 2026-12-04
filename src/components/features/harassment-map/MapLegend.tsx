import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { Text } from "@/components/ui";
import { reportBandIds } from "@/lib/schemas/common";
import { MIN_PUBLISH_REPORTS } from "@/lib/constants";
import { colors, spacing } from "@/theme";
import { BandBubble, useBandLabel } from "./Band";

/** Bands that can actually appear: below the publication threshold nothing is shown. */
export const visibleBands = reportBandIds.filter((band) => band !== "1-2");

/** The map key: size + number cues per band, then how to read clusters, the threshold and the 30-day filter. */
export function MapLegend() {
  const { t } = useTranslation();
  const bandLabel = useBandLabel();
  return (
    <View style={styles.wrap}>
      <View style={styles.bands} accessibilityRole="list">
        {visibleBands.map((band) => (
          <View key={band} style={styles.bandRow} accessible accessibilityLabel={bandLabel(band)}>
            <View style={styles.bubbleSlot}>
              <BandBubble band={band} />
            </View>
            <Text variant="bodyStrong" style={styles.flex}>
              {bandLabel(band)}
            </Text>
          </View>
        ))}
      </View>
      {[
        t("app.map.keySize"),
        t("app.map.keyThreshold", { min: MIN_PUBLISH_REPORTS }),
        t("app.map.keyClusters"),
        t("app.map.keyRecent"),
        t("harassmentMap.limitationsBody"),
      ].map((line) => (
        <View key={line} style={styles.note}>
          <View style={styles.dot} />
          <Text variant="small" color={colors.ink} style={styles.flex}>
            {line}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.md },
  bands: { gap: spacing.sm },
  bandRow: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  bubbleSlot: { width: 48, alignItems: "center" },
  flex: { flex: 1 },
  note: { flexDirection: "row", gap: spacing.sm, alignItems: "flex-start" },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.accent, marginTop: 9 },
});
