import { router } from "expo-router";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { LanguageChip } from "@/components/features/language/LanguageChip";
import { colors, spacing } from "@/theme";
import { IconButton } from "./IconButton";
import { Logo } from "./Logo";
import { Text } from "./Text";

export interface HeaderProps {
  /** Defaults to the brand name. */
  title?: string;
  /** Show a back button instead of the logo. */
  back?: boolean;
  onBack?: () => void;
  /** Replaces the language chip at the end. */
  end?: ReactNode;
}

/** Sketch header: logo + title at the start, language chip at the end, a thin divider below. */
export function Header({ title, back = false, onBack, end }: HeaderProps) {
  const { t } = useTranslation();
  const goBack = onBack ?? (() => (router.canGoBack() ? router.back() : router.replace("/")));

  return (
    <View style={styles.bar}>
      <View style={styles.start}>
        {back ? (
          <IconButton icon="back" label={t("app.common.back")} onPress={goBack} variant="white" />
        ) : (
          <Logo kind="mark" height={40} />
        )}
        <Text variant="heading" color={colors.navy} numberOfLines={2} accessibilityRole="header" style={styles.title}>
          {title ?? t("brand.name")}
        </Text>
      </View>
      {end ?? <LanguageChip />}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    backgroundColor: colors.paper,
  },
  start: { flexDirection: "row", alignItems: "center", gap: spacing.md, flex: 1 },
  title: { flex: 1 },
});
