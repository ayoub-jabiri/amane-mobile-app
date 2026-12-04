import { Image } from "expo-image";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { usePreferences } from "@/providers/PreferencesProvider";
import { colors, radius } from "@/theme";
import { Icon } from "./Icon";

const wordmarks = {
  rtl: { source: require("../../../assets/images/rtl-logo.png"), ratio: 2506 / 1336 },
  ltr: { source: require("../../../assets/images/ltr-logo.png"), ratio: 3109 / 1336 },
} as const;

export interface LogoProps {
  /** "wordmark": the full logo for the reading direction. "mark": the compact navy shield. */
  kind?: "wordmark" | "mark";
  height?: number;
}

export function Logo({ kind = "wordmark", height = 48 }: LogoProps) {
  const { t } = useTranslation();
  const { dir } = usePreferences();

  if (kind === "mark") {
    return (
      <View
        style={[styles.mark, { width: height, height, borderRadius: radius.pill }]}
        accessible
        accessibilityRole="image"
        accessibilityLabel={t("brand.logoAlt")}
      >
        <Icon name="shield" size={Math.round(height * 0.52)} color={colors.white} />
      </View>
    );
  }

  const { source, ratio } = wordmarks[dir];
  return (
    <Image
      source={source}
      style={{ height, width: height * ratio }}
      contentFit="contain"
      accessible
      accessibilityLabel={t("brand.logoAlt")}
    />
  );
}

const styles = StyleSheet.create({
  mark: { backgroundColor: colors.navy, alignItems: "center", justifyContent: "center" },
});
