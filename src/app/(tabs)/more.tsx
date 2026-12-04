import Constants from "expo-constants";
import { router, type Href } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { LanguageList } from "@/components/features/language/LanguageList";
import { PressableScale } from "@/components/motion";
import { BottomSheet, Card, Header, Icon, Screen, Section, Text, type IconName } from "@/components/ui";
import { CONTENT_LAST_UPDATED } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { localeConfig } from "@/lib/i18n";
import { usePreferences } from "@/providers/PreferencesProvider";
import { useState } from "react";
import { colors, MIN_TOUCH, radius, spacing } from "@/theme";

interface Row {
  icon: IconName;
  label: string;
  href?: Href;
  onPress?: () => void;
  value?: string;
}

function LinkRow({ row, last }: { row: Row; last: boolean }) {
  return (
    <PressableScale
      scaleTo={0.98}
      haptic="selection"
      onPress={row.onPress ?? (() => row.href && router.push(row.href))}
      accessibilityRole="button"
      accessibilityLabel={row.value ? `${row.label}, ${row.value}` : row.label}
      style={[styles.row, !last && styles.rowBorder]}
    >
      <View style={styles.rowIcon}>
        <Icon name={row.icon} size={20} color={colors.navy} />
      </View>
      <Text variant="bodyStrong" style={styles.flex}>
        {row.label}
      </Text>
      {row.value ? (
        <Text variant="small" color={colors.muted}>
          {row.value}
        </Text>
      ) : null}
      <Icon name="forward" size={18} color={colors.subtle} />
    </PressableScale>
  );
}

function RowGroup({ rows }: { rows: Row[] }) {
  return (
    <Card padded={false}>
      {rows.map((row, index) => (
        <LinkRow key={row.label} row={row} last={index === rows.length - 1} />
      ))}
    </Card>
  );
}

export default function MoreScreen() {
  const { t } = useTranslation();
  const { locale } = usePreferences();
  const [languageOpen, setLanguageOpen] = useState(false);
  const version = Constants.expoConfig?.version ?? "1.0.0";

  const learn: Row[] = [
    { icon: "book", label: t("violence.eyebrow"), href: "/violence" },
    { icon: "balance", label: t("rights.eyebrow"), href: "/rights" },
    { icon: "route", label: t("pathway.eyebrow"), href: "/pathway" },
    { icon: "flag", label: t("mapReport.eyebrow"), href: "/report" },
  ];
  const settings: Row[] = [
    {
      icon: "language",
      label: t("app.language.title"),
      value: localeConfig[locale].nativeName,
      onPress: () => setLanguageOpen(true),
    },
    { icon: "lock", label: t("privacy.eyebrow"), href: "/privacy" },
    { icon: "legal", label: t("sources.eyebrow"), href: "/sources" },
  ];

  return (
    <Screen header={<Header title={t("app.tabs.more")} />}>
      <Section title={t("app.more.learn")}>
        <RowGroup rows={learn} />
      </Section>
      <Section title={t("app.more.settings")}>
        <RowGroup rows={settings} />
      </Section>
      <Card tone="mint" style={styles.exit}>
        <Icon name="exit" color={colors.mintDark} size={22} />
        <View style={styles.flex}>
          <Text variant="smallStrong">{t("app.quickExit.label")}</Text>
          <Text variant="small" color={colors.muted}>
            {t("app.quickExit.hint")}
          </Text>
        </View>
      </Card>
      <View style={styles.meta}>
        <Text variant="caption" color={colors.muted} align="center">
          {t("app.more.contentUpdated", { date: formatDate(CONTENT_LAST_UPDATED, locale) })}
        </Text>
        <Text variant="caption" color={colors.muted} align="center">
          {t("app.more.version", { version })}
        </Text>
      </View>
      <BottomSheet visible={languageOpen} onClose={() => setLanguageOpen(false)} title={t("app.language.title")}>
        <LanguageList onPicked={() => setLanguageOpen(false)} />
      </BottomSheet>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    minHeight: MIN_TOUCH + 12,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  rowBorder: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.navySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  flex: { flex: 1 },
  exit: { flexDirection: "row", gap: spacing.md, alignItems: "flex-start" },
  meta: { gap: spacing.xxs },
});
