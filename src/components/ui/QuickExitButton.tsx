import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { PressableScale } from "@/components/motion";
import { useQuickExit } from "@/providers/QuickExitProvider";
import { colors, MIN_TOUCH, radius, shadow, spacing } from "@/theme";
import { Icon } from "./Icon";
import { Text } from "./Text";

/**
 * The Quick Exit pill. It is never an overlay: it is laid out inside the tab bar, the bottom bar of
 * stack screens and every sheet, so it can never cover a CTA and always has room of its own.
 */
export function QuickExitButton({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation();
  const { exit } = useQuickExit();
  return (
    <PressableScale
      onPress={exit}
      scaleTo={0.94}
      accessibilityRole="button"
      accessibilityLabel={t("app.quickExit.label")}
      accessibilityHint={t("app.quickExit.hint")}
      style={[styles.pill, compact && styles.compact]}
    >
      <View style={styles.row}>
        <Icon name="exit" size={compact ? 16 : 18} color={colors.white} />
        <Text variant={compact ? "caption" : "smallStrong"} color={colors.white} maxFontSizeMultiplier={1.4}>
          {t("app.quickExit.label")}
        </Text>
      </View>
    </PressableScale>
  );
}

export const QUICK_EXIT_HEIGHT = MIN_TOUCH;

const styles = StyleSheet.create({
  pill: {
    minHeight: MIN_TOUCH,
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    backgroundColor: colors.navyDark,
    alignSelf: "flex-start",
    ...shadow.card,
  },
  compact: { paddingHorizontal: spacing.md },
  row: { flexDirection: "row", alignItems: "center", gap: spacing.xs },
});
