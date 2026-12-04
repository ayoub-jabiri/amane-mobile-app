import { useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { PressableScale } from "@/components/motion";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { localeChip, localeConfig } from "@/lib/i18n";
import { usePreferences } from "@/providers/PreferencesProvider";
import { colors, MIN_TOUCH, radius, spacing } from "@/theme";
import { LanguageList } from "./LanguageList";

/** The globe + code chip from the sketch header; opens the language sheet. */
export function LanguageChip({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { t } = useTranslation();
  const { locale } = usePreferences();
  const [open, setOpen] = useState(false);
  const fg = tone === "dark" ? colors.white : colors.navy;

  return (
    <>
      <PressableScale
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={t("app.common.changeLanguage")}
        accessibilityHint={t("app.common.currentLanguage", { language: localeConfig[locale].nativeName })}
        style={[styles.chip, tone === "dark" ? styles.dark : styles.light]}
      >
        <View style={styles.row}>
          <Icon name="language" size={18} color={fg} />
          <Text variant="smallStrong" color={fg} maxFontSizeMultiplier={1.4}>
            {localeChip[locale]}
          </Text>
        </View>
      </PressableScale>
      <BottomSheet visible={open} onClose={() => setOpen(false)} title={t("app.language.title")}>
        <LanguageList onPicked={() => setOpen(false)} />
      </BottomSheet>
    </>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: MIN_TOUCH,
    minWidth: MIN_TOUCH,
    justifyContent: "center",
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1.5,
  },
  light: { borderColor: colors.border, backgroundColor: colors.white },
  dark: { borderColor: "rgba(255,255,255,0.3)", backgroundColor: "transparent" },
  row: { flexDirection: "row", alignItems: "center", gap: spacing.xs },
});
