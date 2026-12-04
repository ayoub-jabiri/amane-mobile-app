import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { Accordion } from "@/components/features/content/Accordion";
import { SourceCard } from "@/components/features/content/SourceCard";
import { Stagger } from "@/components/motion";
import { Card, ErrorState, Header, Headline, Icon, Screen, SkeletonList, Text } from "@/components/ui";
import { useRightTopics } from "@/lib/api/hooks";
import { colors, spacing } from "@/theme";

export default function Rights() {
  const { t } = useTranslation();
  const query = useRightTopics();

  return (
    <Screen header={<Header back title={t("rights.eyebrow")} />}>
      <Headline lines={t("rights.titleLines", { returnObjects: true })} highlight={t("rights.titleHighlight")} variant="title" />
      <Text color={colors.muted}>{t("rights.lead")}</Text>

      <Card tone="peach" style={styles.note}>
        <View style={styles.noteHead}>
          <Icon name="info" size={20} color={colors.accent} />
          <Text variant="bodyStrong" style={styles.flex}>
            {t("rights.disclaimerTitle")}
          </Text>
        </View>
        <Text variant="small">{t("rights.disclaimerBody")}</Text>
      </Card>

      {query.isPending ? (
        <SkeletonList label={t("app.common.loading")} count={5} itemHeight={72} />
      ) : query.isError ? (
        <ErrorState onRetry={() => query.refetch()} />
      ) : (
        <View style={styles.list}>
          <Stagger interval={40}>
            {query.data.map((topic) => (
              <Accordion key={topic.id} eyebrow={topic.category} title={topic.title} subtitle={topic.summary}>
                {topic.body.map((paragraph) => (
                  <Text key={paragraph}>{paragraph}</Text>
                ))}
                {topic.steps?.length ? (
                  <View style={styles.steps}>
                    <Text variant="smallStrong" color={colors.navy}>
                      {t("rights.stepsTitle")}
                    </Text>
                    {topic.steps.map((step, index) => (
                      <View key={step} style={styles.step}>
                        <View style={styles.stepNumber}>
                          <Text variant="caption" color={colors.white}>
                            {index + 1}
                          </Text>
                        </View>
                        <Text style={styles.flex}>{step}</Text>
                      </View>
                    ))}
                  </View>
                ) : null}
                <SourceCard source={topic.source} title={t("common.source")} />
              </Accordion>
            ))}
          </Stagger>
        </View>
      )}

      <Card tone="paper" style={styles.note}>
        <Text variant="smallStrong">{t("rights.referenceTitle")}</Text>
        <Text variant="small" color={colors.muted}>
          {t("rights.referenceBody")}
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  note: { gap: spacing.xs },
  noteHead: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  flex: { flex: 1 },
  list: { gap: spacing.md },
  steps: { gap: spacing.sm },
  step: { flexDirection: "row", gap: spacing.sm, alignItems: "flex-start" },
  stepNumber: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.navy,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
});
