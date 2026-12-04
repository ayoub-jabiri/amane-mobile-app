import { router, useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { BulletList, SourceCard } from "@/components/features/content/SourceCard";
import { FadeInView } from "@/components/motion";
import { Badge, Button, Card, EmptyState, ErrorState, Header, Headline, Screen, Section, Skeleton, Text } from "@/components/ui";
import { useViolenceType } from "@/lib/api/hooks";
import { colors, radius, spacing } from "@/theme";

export default function ViolenceGuide() {
  const { t } = useTranslation();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const query = useViolenceType(slug ?? "");
  const guide = query.data;

  return (
    <Screen header={<Header back title={guide?.title ?? t("violence.eyebrow")} />}>
      {query.isPending ? (
        <View style={styles.loading} accessibilityLabel={t("app.common.loading")} accessible>
          <Skeleton height={28} width="40%" rounded={radius.pill} />
          <Skeleton height={80} />
          <Skeleton height={160} rounded={radius.lg} />
        </View>
      ) : query.isError ? (
        <ErrorState onRetry={() => query.refetch()} />
      ) : !guide ? (
        <EmptyState
          icon="book"
          title={t("guide.notFound")}
          actionLabel={t("violence.eyebrow")}
          onAction={() => router.replace("/violence")}
        />
      ) : (
        <>
          <FadeInView style={styles.head}>
            <View style={styles.badges}>
              <Badge label={guide.category} tone="orange" />
              <Badge label={`${guide.readingMinutes} ${t("guide.readingTime")}`} tone="neutral" icon="clock" />
            </View>
            <Headline lines={guide.headline.lines} highlight={guide.headline.highlight} variant="title" />
            <Text color={colors.muted}>{guide.lead}</Text>
          </FadeInView>

          <Section title={`${t("guide.whatIs")} ${guide.title}${t("guide.questionMark")}`}>
            <Text>{guide.definition}</Text>
          </Section>

          <Section title={t("guide.signsTitle")} body={guide.warningSignsIntro}>
            <BulletList items={guide.warningSigns} icon="warning" color={colors.accent} />
          </Section>

          <Card tone="mint" style={styles.box}>
            <Text variant="smallStrong" color={colors.mintDark}>
              {t("guide.exampleTitle")}
            </Text>
            <Text>{guide.example}</Text>
          </Card>

          <Section title={t("guide.whatToDoTitle")} body={guide.whatToDoIntro}>
            <BulletList items={guide.whatToDo} icon="checkCircle" color={colors.success} />
          </Section>

          <Card tone="peach" style={styles.box}>
            <Text variant="smallStrong" color={colors.accent}>
              {t("guide.reminderTitle")}
            </Text>
            <Text>{guide.reminder}</Text>
          </Card>

          <SourceCard source={guide.source} />
          {!guide.lastReviewedAt ? (
            <Text variant="caption" color={colors.muted}>
              {t("guide.reviewNote")}
            </Text>
          ) : null}

          <Button label={t("guide.cta")} icon="route" variant="navy" block onPress={() => router.push("/pathway")} />
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  loading: { gap: spacing.md },
  head: { gap: spacing.sm },
  badges: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
  box: { gap: spacing.xs },
});
