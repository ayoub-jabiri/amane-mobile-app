import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { Stagger } from "@/components/motion";
import { Card, Header, Headline, Icon, Screen, Text, type IconName } from "@/components/ui";
import { colors, radius, spacing } from "@/theme";

const pointIcons: readonly IconName[] = ["lock", "hidden", "chat", "map", "locate"];

export default function Privacy() {
  const { t } = useTranslation();
  const points = t("app.privacy.points", { returnObjects: true });

  return (
    <Screen header={<Header back title={t("privacy.eyebrow")} />}>
      <Headline lines={t("privacy.titleLines", { returnObjects: true })} highlight={t("privacy.titleHighlight")} variant="title" />
      <Text color={colors.muted}>{t("privacy.lead")}</Text>
      <View style={styles.list}>
        <Stagger interval={50}>
          {points.map((point, index) => (
            <Card key={point.title} style={styles.card}>
              <View style={styles.icon}>
                <Icon name={pointIcons[index] ?? "shield"} size={22} color={colors.navy} />
              </View>
              <View style={styles.texts}>
                <Text variant="bodyStrong" accessibilityRole="header">
                  {point.title}
                </Text>
                <Text variant="small" color={colors.muted}>
                  {point.body}
                </Text>
              </View>
            </Card>
          ))}
        </Stagger>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.md },
  card: { flexDirection: "row", gap: spacing.md, alignItems: "flex-start" },
  icon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.mint,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: { flex: 1, gap: spacing.xs },
});
