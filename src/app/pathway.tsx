import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { BulletList } from "@/components/features/content/SourceCard";
import { Stagger } from "@/components/motion";
import { Button, Card, ErrorState, Header, Headline, Icon, Screen, Section, SkeletonList, Text } from "@/components/ui";
import { usePathway } from "@/lib/api/hooks";
import { colors, radius, spacing } from "@/theme";

export default function Pathway() {
  const { t } = useTranslation();
  const query = usePathway();

  return (
    <Screen header={<Header back title={t("pathway.eyebrow")} />}>
      <Headline lines={t("pathway.titleLines", { returnObjects: true })} highlight={t("pathway.titleHighlight")} variant="title" />
      <Text color={colors.muted}>{t("pathway.lead")}</Text>

      <Card tone="navy" style={styles.box}>
        <View style={styles.row}>
          <Icon name="shield" size={22} color={colors.orange} />
          <Text variant="bodyStrong" color={colors.white} style={styles.flex}>
            {t("pathway.safetyTitle")}
          </Text>
        </View>
        <Text variant="small" color={colors.white}>
          {t("pathway.safetyBody")}
        </Text>
        <Button label={t("pathway.findService")} icon="support" variant="primary" onPress={() => router.push("/services")} />
      </Card>

      <Section title={t("pathway.stepsLabel")}>
        {query.isPending ? (
          <SkeletonList label={t("app.common.loading")} count={6} itemHeight={88} />
        ) : query.isError ? (
          <ErrorState onRetry={() => query.refetch()} />
        ) : (
          <View accessibilityRole="list">
            <Stagger interval={50}>
              {query.data.map((step, index) => {
                const last = index === query.data.length - 1;
                return (
                  <View key={step.id} style={styles.step} accessible accessibilityLabel={`${index + 1}. ${step.title}. ${step.description}. ${step.helpLabel}: ${step.helpText}`}>
                    <View style={styles.rail}>
                      <View style={styles.dot}>
                        <Text variant="smallStrong" color={colors.white}>
                          {index + 1}
                        </Text>
                      </View>
                      {!last ? <View style={styles.line} /> : null}
                    </View>
                    <View style={[styles.stepBody, !last && styles.stepGap]}>
                      <Text variant="bodyStrong">{step.title}</Text>
                      <Text variant="small" color={colors.muted}>
                        {step.description}
                      </Text>
                      <View style={styles.help}>
                        <Text variant="caption" color={colors.mintDark}>
                          {step.helpLabel}
                        </Text>
                        <Text variant="small">{step.helpText}</Text>
                      </View>
                    </View>
                  </View>
                );
              })}
            </Stagger>
          </View>
        )}
      </Section>

      <Card tone="mint" style={styles.box}>
        <Text variant="bodyStrong">{t("pathway.beforeTitle")}</Text>
        <Text variant="small">{t("pathway.beforeBody")}</Text>
      </Card>

      <Card tone="paper" style={styles.box}>
        <Text variant="bodyStrong">{t("pathway.bringTitle")}</Text>
        <BulletList items={t("pathway.bringItems", { returnObjects: true })} />
        <Text variant="caption" color={colors.muted}>
          {t("pathway.bringNote")}
        </Text>
      </Card>

      <Card tone="peach" style={styles.box}>
        <Text variant="bodyStrong">{t("pathway.closingTitle")}</Text>
        <Text variant="small">{t("pathway.closingBody")}</Text>
        <Button label={t("pathway.findService")} icon="support" variant="navy" onPress={() => router.push("/services")} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  box: { gap: spacing.sm },
  row: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  flex: { flex: 1 },
  step: { flexDirection: "row", gap: spacing.md },
  rail: { alignItems: "center", width: 32 },
  dot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.navy,
    alignItems: "center",
    justifyContent: "center",
  },
  line: { flex: 1, width: 2, backgroundColor: colors.border, marginVertical: spacing.xs },
  stepBody: { flex: 1, gap: spacing.xs, paddingTop: spacing.xs },
  stepGap: { paddingBottom: spacing.lg },
  help: { backgroundColor: colors.mint, borderRadius: radius.md, padding: spacing.sm, gap: spacing.xxs, marginTop: spacing.xs },
});
