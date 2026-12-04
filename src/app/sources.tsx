import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { SourceCard } from "@/components/features/content/SourceCard";
import { Badge, Card, ErrorState, Header, Headline, Icon, Screen, Section, SkeletonList, Text } from "@/components/ui";
import { useSources } from "@/lib/api/hooks";
import { openExternal } from "@/lib/links";
import { colors, spacing } from "@/theme";

export default function Sources() {
  const { t } = useTranslation();
  const query = useSources();
  const data = query.data;

  return (
    <Screen header={<Header back title={t("sources.eyebrow")} />}>
      <Headline lines={t("sources.titleLines", { returnObjects: true })} highlight={t("sources.titleHighlight")} variant="title" />
      <Text color={colors.muted}>{t("sources.lead")}</Text>

      {query.isPending ? (
        <SkeletonList label={t("app.common.loading")} count={5} itemHeight={64} />
      ) : query.isError || !data ? (
        <ErrorState onRetry={() => query.refetch()} />
      ) : (
        <>
          <Section title={t("app.sources.legal")}>
            <View style={styles.links}>
              {data.legalLinks.map((link) => (
                <Card
                  key={link.url}
                  onPress={() => void openExternal(link.url)}
                  accessibilityLabel={link.label}
                  accessibilityHint={t("app.common.opensBrowser")}
                  style={styles.linkCard}
                >
                  <Icon name="legal" size={20} color={colors.navy} />
                  <Text variant="smallStrong" style={styles.flex}>
                    {link.label}
                  </Text>
                  <Icon name="external" size={18} color={colors.muted} />
                </Card>
              ))}
            </View>
          </Section>

          <Section title={data.internationalCopy.title || t("app.sources.international")} body={data.internationalCopy.lead}>
            <View style={styles.list}>
              {data.international.map((item) => (
                <View key={item.id} style={styles.item}>
                  <Badge label={item.dateLabel ?? String(item.year)} tone="navy" />
                  <Text variant="bodyStrong">{item.title}</Text>
                  <Text variant="small" color={colors.muted}>
                    {item.focus}
                  </Text>
                  <SourceCard source={item.source} />
                </View>
              ))}
            </View>
            {data.internationalCopy.note ? (
              <Text variant="caption" color={colors.muted}>
                {data.internationalCopy.note}
              </Text>
            ) : null}
          </Section>

          <Section title={t("app.sources.directory")}>
            <SourceCard source={data.directory} />
          </Section>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.lg },
  links: { gap: spacing.sm },
  linkCard: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  flex: { flex: 1 },
  item: { gap: spacing.xs },
});
