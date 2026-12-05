import { router, type Href } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { CommunityHomeCta } from "@/components/features/community/CommunityHomeCta";
import { MapPreview } from "@/components/features/harassment-map/MapPreview";
import { FadeInView, Stagger } from "@/components/motion";
import {
  Button,
  Card,
  ErrorState,
  Header,
  Headline,
  Icon,
  Screen,
  Section,
  Skeleton,
  Text,
  type IconName,
} from "@/components/ui";
import { useMapClusters } from "@/lib/api/hooks";
import { MIN_PUBLISH_REPORTS } from "@/lib/constants";
import { colors, radius, spacing } from "@/theme";

interface Tile {
  labelKey: "app.home.tileReport" | "app.home.tileViolence" | "app.home.tileRights" | "app.home.tilePathway";
  icon: IconName;
  href: Href;
  tone: "peach" | "mint" | "white";
}

const tiles: Tile[] = [
  { labelKey: "app.home.tileReport", icon: "flag", href: "/report", tone: "peach" },
  { labelKey: "app.home.tileViolence", icon: "book", href: "/violence", tone: "white" },
  { labelKey: "app.home.tileRights", icon: "balance", href: "/rights", tone: "white" },
  { labelKey: "app.home.tilePathway", icon: "route", href: "/pathway", tone: "mint" },
];

export default function HomeScreen() {
  const { t } = useTranslation();
  const clusters = useMapClusters();
  const summary = clusters.data?.summary;

  const stats = summary
    ? [
        { value: summary.areas, label: t("app.home.statAreas") },
        { value: summary.cities, label: t("app.home.statCities") },
        { value: summary.categories, label: t("app.home.statCategories") },
      ]
    : [];

  return (
    <Screen header={<Header />} refreshing={clusters.isRefetching} onRefresh={() => clusters.refetch()}>
      <FadeInView style={styles.hero}>
        <Text variant="eyebrow" color={colors.accent}>
          {t("app.home.eyebrow")}
        </Text>
        <Headline lines={t("home.titleLines", { returnObjects: true })} highlight={t("home.titleHighlight")} />
        <Text color={colors.muted}>{t("app.home.lead")}</Text>
      </FadeInView>

      <Card tone="navy" padded={false} style={styles.mapCard}>
        <View style={styles.mapCardBody}>
          <View style={styles.rowBetween}>
            <Icon name="map" color={colors.white} size={20} />
          </View>
          <Text variant="heading" color={colors.white}>
            {t("app.home.mapTitle")}
          </Text>

          {clusters.isPending ? (
            <View style={styles.stats}>
              {[0, 1, 2].map((index) => (
                <Skeleton key={index} height={64} rounded={radius.md} style={styles.statSkeleton} />
              ))}
            </View>
          ) : clusters.isError ? null : (
            <View style={styles.stats} accessible accessibilityRole="summary" accessibilityLabel={`${t("app.home.statsLabel")}: ${stats.map((stat) => `${stat.value} ${stat.label}`).join("، ")}`}>
              {stats.map((stat) => (
                <View key={stat.label} style={styles.stat}>
                  <Text variant="title" color={colors.white} align="center">
                    {stat.value}
                  </Text>
                  <Text variant="caption" color={colors.navySoft} align="center">
                    {stat.label}
                  </Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {clusters.data ? (
          <View style={styles.previewWrap} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            <MapPreview cities={clusters.data.cities} height={150} />
          </View>
        ) : null}

        <View style={styles.mapCardFooter}>
          <Text variant="small" color={colors.navySoft}>
            {t("app.home.statsNote", { min: MIN_PUBLISH_REPORTS })}
          </Text>
          <Button
            label={t("home.mapCta")}
            icon="forward"
            iconAfter
            block
            onPress={() => router.navigate("/map")}
          />
        </View>
      </Card>

      {clusters.isError ? <ErrorState onRetry={() => clusters.refetch()} /> : null}

      <Section title={t("app.home.tilesLabel")}>
        <View style={styles.grid}>
          <Stagger interval={60} itemStyle={styles.tileSlot}>
            {tiles.map((tile) => (
              <Card key={tile.labelKey} tone={tile.tone} onPress={() => router.push(tile.href)} style={styles.tile}>
                <View style={styles.tileIcon}>
                  <Icon name={tile.icon} size={22} color={colors.navy} />
                </View>
                <Text variant="bodyStrong">{t(tile.labelKey)}</Text>
              </Card>
            ))}
          </Stagger>
        </View>
      </Section>

      <CommunityHomeCta />

      <Card tone="peach" style={styles.support}>
        <View style={styles.supportHead}>
          <View style={styles.supportIcon}>
            <Icon name="support" size={22} color={colors.accent} />
          </View>
          <Text variant="heading" style={styles.flex}>
            {t("app.home.supportTitle")}
          </Text>
        </View>
        <Text color={colors.muted}>{t("app.home.supportBody")}</Text>
        <Button label={t("app.home.supportCta")} variant="navy" icon="call" onPress={() => router.navigate("/services")} />
      </Card>

      <Text variant="small" color={colors.muted} align="center">
        {t("home.reassurance")}
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { gap: spacing.sm },
  mapCard: { gap: 0 },
  mapCardBody: { padding: spacing.lg, gap: spacing.md },
  mapCardFooter: { padding: spacing.lg, gap: spacing.md },
  rowBetween: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  stats: { flexDirection: "row", gap: spacing.sm },
  stat: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  statSkeleton: { flex: 1, opacity: 0.25 },
  previewWrap: { paddingHorizontal: spacing.lg },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md },
  tileSlot: { width: "47%", flexGrow: 1 },
  tile: { minHeight: 112, gap: spacing.md, justifyContent: "space-between" },
  tileIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  support: { gap: spacing.md },
  supportHead: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  supportIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  flex: { flex: 1 },
});
