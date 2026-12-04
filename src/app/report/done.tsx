import { router, useFocusEffect } from "expo-router";
import { useTranslation } from "react-i18next";
import { BackHandler, StyleSheet, View } from "react-native";
import Animated, { ZoomIn, useReducedMotion } from "react-native-reanimated";
import { useReportDraft } from "@/components/features/report/ReportDraft";
import { Stagger } from "@/components/motion";
import { Button, Card, Header, Headline, Icon, IconButton, Screen, Text } from "@/components/ui";
import { USE_MOCK } from "@/lib/constants";
import { colors, radius, spacing } from "@/theme";

export default function ReportDone() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const { exit } = useReportDraft();

  // Going "back" from the confirmation must leave the wizard, not reopen the sent form.
  useFocusEffect(() => {
    const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
      exit();
      return true;
    });
    return () => subscription.remove();
  });

  return (
    <Screen
      header={
        <Header
          title={t("mapReport.eyebrow")}
          end={<IconButton icon="close" label={t("app.common.close")} variant="soft" onPress={exit} />}
        />
      }
      footer={
        <View style={styles.buttons}>
          <Button
            label={t("mapReport.confirmation.again")}
            variant="secondary"
            icon="plus"
            onPress={() => router.dismissAll()}
            style={styles.flex}
          />
          <Button
            label={t("mapReport.confirmation.backToMap")}
            icon="map"
            onPress={() => {
              exit();
              router.navigate("/map");
            }}
            style={styles.flex}
          />
        </View>
      }
    >
      <Animated.View entering={reduced ? undefined : ZoomIn.springify().damping(14)} style={styles.badge}>
        <Icon name="checkCircle" size={44} color={colors.white} />
      </Animated.View>
      <Text variant="eyebrow" color={colors.accent} align="center">
        {t("app.report.doneEyebrow")}
      </Text>
      <Headline lines={t("app.report.doneTitleLines", { returnObjects: true })} highlight={t("app.report.doneHighlight")} align="center" />
      <Text color={colors.muted} align="center" accessibilityLiveRegion="polite">
        {USE_MOCK ? t("app.report.staticNotice") : t("mapReport.confirmation.body")}
      </Text>

      <Card style={styles.facts}>
        <Stagger interval={70} initialDelay={200}>
          {t("mapReport.confirmation.facts", { returnObjects: true }).map((fact) => (
            <View key={fact} style={styles.fact}>
              <Icon name="check" size={18} color={colors.success} />
              <Text variant="small" style={styles.flex}>
                {fact}
              </Text>
            </View>
          ))}
        </Stagger>
      </Card>

      <Card tone="peach" style={styles.support}>
        <Text variant="bodyStrong">{t("app.report.notEmergencyTitle")}</Text>
        <Text variant="small" color={colors.muted}>
          {t("app.report.notEmergencyBody")}
        </Text>
        <Button
          label={t("app.report.toDirectory")}
          variant="navy"
          size="sm"
          icon="call"
          onPress={() => {
            exit();
            router.navigate("/services");
          }}
        />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  buttons: { flexDirection: "row", gap: spacing.sm },
  badge: {
    alignSelf: "center",
    width: 84,
    height: 84,
    borderRadius: radius.pill,
    backgroundColor: colors.success,
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.lg,
  },
  facts: { gap: spacing.sm },
  fact: { flexDirection: "row", gap: spacing.sm, alignItems: "flex-start" },
  support: { gap: spacing.sm },
});
