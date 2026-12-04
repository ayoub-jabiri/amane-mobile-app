import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { Text } from "@/components/ui";
import { bandColors, bandRank, colors, radius, spacing } from "@/theme";
import type { ReportBand } from "@/types";

/** Bubble size per band (also used by the legend, so the key matches the map). */
export const bandDiameter: Record<ReportBand, number> = { "1-2": 22, "3-5": 28, "6-10": 36, "11+": 46 };

export function useBandLabel() {
  const { t } = useTranslation();
  return (band: ReportBand) => t(`harassmentMap.legend.bands.${band}`);
}

/** A band as the map draws it: a sized bubble with the range inside. High contrast for 11+. */
export function BandBubble({ band, size }: { band: ReportBand; size?: number }) {
  const diameter = size ?? bandDiameter[band];
  const strong = bandRank[band] === 4;
  return (
    <View
      style={[styles.bubble, { width: diameter, height: diameter, backgroundColor: bandColors[band] }]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Text variant="caption" color={strong ? colors.white : colors.ink} align="center" maxFontSizeMultiplier={1.2} style={styles.bubbleText}>
        {band}
      </Text>
    </View>
  );
}

/** Pill with the band's range in words, e.g. "6 to 10 reports". */
export function BandPill({ band }: { band: ReportBand }) {
  const label = useBandLabel()(band);
  const strong = bandRank[band] === 4;
  return (
    <View style={[styles.pill, { backgroundColor: bandColors[band] }]} accessible accessibilityLabel={label}>
      <Text variant="smallStrong" color={strong ? colors.white : colors.ink}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.white,
  },
  bubbleText: { fontSize: 10, lineHeight: 14 },
  pill: {
    alignSelf: "flex-start",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xxs + 1,
    borderRadius: radius.pill,
  },
});
