import { StyleSheet, View } from "react-native";
import { PressableScale } from "@/components/motion";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { localeChip, localeConfig, locales } from "@/lib/i18n";
import { usePreferences } from "@/providers/PreferencesProvider";
import type { Locale } from "@/types";
import { colors, MIN_TOUCH, radius, spacing } from "@/theme";

/** The five languages, each written in itself, as a single-choice list. */
export function LanguageList({ onPicked }: { onPicked?: (locale: Locale) => void }) {
  const { locale, setLocale } = usePreferences();
  return (
    <View style={styles.list} accessibilityRole="radiogroup">
      {locales.map((code) => {
        const selected = code === locale;
        return (
          <PressableScale
            key={code}
            haptic="selection"
            onPress={() => {
              onPicked?.(code);
              if (!selected) setLocale(code);
            }}
            accessibilityRole="radio"
            accessibilityLabel={localeConfig[code].nativeName}
            accessibilityState={{ selected }}
            accessibilityLanguage={localeConfig[code].htmlLang}
            style={[styles.row, selected ? styles.rowSelected : styles.rowIdle]}
          >
            <View style={[styles.code, selected && styles.codeSelected]}>
              <Text variant="caption" color={selected ? colors.white : colors.navy} align="center">
                {localeChip[code]}
              </Text>
            </View>
            <Text variant="bodyStrong" style={styles.name} color={colors.ink}>
              {localeConfig[code].nativeName}
            </Text>
            {selected ? <Icon name="checkCircle" color={colors.navy} /> : null}
          </PressableScale>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.sm },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    minHeight: MIN_TOUCH + 12,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1.5,
  },
  rowIdle: { borderColor: colors.border, backgroundColor: colors.white },
  rowSelected: { borderColor: colors.navy, backgroundColor: colors.navySoft },
  code: {
    minWidth: 44,
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.xxs,
    borderRadius: radius.pill,
    backgroundColor: colors.navySoft,
  },
  codeSelected: { backgroundColor: colors.navy },
  name: { flex: 1 },
});
