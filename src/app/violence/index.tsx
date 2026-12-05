import { router } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, StyleSheet, View } from "react-native";
import { Stagger } from "@/components/motion";
import {
  Badge,
  Button,
  Card,
  Chip,
  EmptyState,
  ErrorState,
  Header,
  Headline,
  Icon,
  Screen,
  SearchField,
  SkeletonList,
  Text,
} from "@/components/ui";
import { useViolenceTypes } from "@/lib/api/hooks";
import { normalizeSearch } from "@/lib/utils";
import { colors, spacing } from "@/theme";

export default function ViolenceIndex() {
  const { t } = useTranslation();
  const query = useViolenceTypes();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const types = query.data ?? [];
  const categories = [...new Set(types.map((type) => type.category))];
  const needle = normalizeSearch(search);
  const visible = types.filter(
    (type) =>
      (!category || type.category === category) &&
      (!needle || normalizeSearch(`${type.title} ${type.summary} ${type.category}`).includes(needle)),
  );
  const clear = () => {
    setSearch("");
    setCategory(null);
  };

  return (
    <Screen header={<Header back title={t("violence.eyebrow")} />}>
      <Headline lines={t("violence.titleLines", { returnObjects: true })} highlight={t("violence.titleHighlight")} variant="title" />
      <Text color={colors.muted}>{t("violence.lead")}</Text>

      <SearchField
        value={search}
        onChangeText={setSearch}
        label={t("violence.searchLabel")}
        placeholder={t("violence.searchPlaceholder")}
        clearLabel={t("app.violence.searchClear")}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}
        accessibilityRole="radiogroup"
        accessibilityLabel={t("violence.filtersLabel")}
      >
        <Chip label={t("violence.filterAll")} selected={category === null} onPress={() => setCategory(null)} />
        {categories.map((item) => (
          <Chip key={item} label={item} selected={category === item} onPress={() => setCategory(item)} />
        ))}
      </ScrollView>

      {query.isPending ? (
        <SkeletonList label={t("app.common.loading")} count={4} itemHeight={120} />
      ) : query.isError ? (
        <ErrorState onRetry={() => query.refetch()} />
      ) : visible.length === 0 ? (
        <EmptyState title={t("violence.emptyTitle")} body={t("violence.emptyBody")} actionLabel={t("services.reset")} onAction={clear} />
      ) : (
        <>
          <Text variant="smallStrong" color={colors.muted} accessibilityLiveRegion="polite">
            {t("app.violence.count", { count: visible.length })}
          </Text>
          <View style={styles.list}>
            <Stagger interval={50}>
              {visible.map((type) => (
                <Card key={type.id} onPress={() => router.push({ pathname: "/violence/[slug]", params: { slug: type.slug } })} style={styles.card}>
                  <View style={styles.cardHead}>
                    <Badge label={type.category} tone="orange" />
                    <Text variant="caption" color={colors.muted}>
                      {type.readingMinutes} {t("guide.readingTime")}
                    </Text>
                  </View>
                  <Text variant="heading">{type.title}</Text>
                  <Text variant="small" color={colors.muted}>
                    {type.summary}
                  </Text>
                  <View style={styles.more}>
                    <Text variant="smallStrong" color={colors.accent}>
                      {t("app.common.see")}
                    </Text>
                    <Icon name="arrowForward" size={16} color={colors.accent} />
                  </View>
                </Card>
              ))}
            </Stagger>
          </View>
        </>
      )}

      <Card tone="peach" style={styles.cta}>
        <Text variant="heading">{t("violence.cta.title")}</Text>
        <Text variant="small" color={colors.muted}>
          {t("violence.cta.body")}
        </Text>
        <Button label={t("violence.cta.button")} variant="navy" icon="route" onPress={() => router.push("/pathway")} />
      </Card>
      <Card tone="mint" style={styles.cta}>
        <Text variant="bodyStrong">{t("violence.cta.deviceTitle")}</Text>
        <Text variant="small" color={colors.muted}>
          {t("app.violence.deviceBody")}
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: { gap: spacing.sm, paddingEnd: spacing.xl },
  list: { gap: spacing.md },
  card: { gap: spacing.sm },
  cardHead: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: spacing.sm },
  more: { flexDirection: "row", alignItems: "center", gap: spacing.xs },
  cta: { gap: spacing.sm },
});
