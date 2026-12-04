import { router } from "expo-router";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { MapView } from "@/components/features/harassment-map/AmaneMap";
import { CellDetail } from "@/components/features/harassment-map/CellDetail";
import { CityList } from "@/components/features/harassment-map/CityList";
import { MapLegend } from "@/components/features/harassment-map/MapLegend";
import type { AmaneMapHandle } from "@/components/features/harassment-map/types";
import { useLocateMe } from "@/components/features/harassment-map/useLocateMe";
import { LanguageChip } from "@/components/features/language/LanguageChip";
import {
  BottomSheet,
  Button,
  Card,
  Chip,
  EmptyState,
  ErrorState,
  Header,
  Icon,
  IconButton,
  Screen,
  Skeleton,
  SkeletonList,
  Text,
} from "@/components/ui";
import { useMapClusters } from "@/lib/api/hooks";
import type { MapPeriod } from "@/lib/api/harassment";
import { usePreferences } from "@/providers/PreferencesProvider";
import { colors, radius, shadow, spacing } from "@/theme";
import type { HarassmentCell } from "@/types";

const CITY_ZOOM = 11.5;

export default function MapScreen() {
  const { t } = useTranslation();
  const { locale } = usePreferences();
  const [period, setPeriod] = useState<MapPeriod>("all");
  const [keyOpen, setKeyOpen] = useState(false);
  const [citiesOpen, setCitiesOpen] = useState(false);
  const [selected, setSelected] = useState<HarassmentCell | null>(null);
  const [mapFailed, setMapFailed] = useState(false);
  const map = useRef<AmaneMapHandle>(null);
  const clusters = useMapClusters(period);
  const locateMe = useLocateMe((position) => map.current?.flyTo(position.lat, position.lng, 13));

  const cities = clusters.data?.cities ?? [];
  const cells = clusters.data?.cells ?? [];
  const showMap = MapView !== null && !mapFailed;
  const cityName = (cell: HarassmentCell) => cities.find((city) => city.cityId === cell.cityId)?.name;

  const filters = (
    <View style={styles.filters} accessibilityRole="radiogroup" accessibilityLabel={t("app.map.filtersLabel")}>
      <Chip label={t("app.map.filterAll")} selected={period === "all"} onPress={() => setPeriod("all")} />
      <Chip label={t("app.map.filterRecent")} selected={period === "30d"} icon="clock" onPress={() => setPeriod("30d")} />
    </View>
  );

  const header = (
    <Header
      title={t("app.tabs.map")}
      end={
        <View style={styles.headerEnd}>
          <IconButton icon="info" label={t("app.map.keyButton")} variant="soft" onPress={() => setKeyOpen(true)} />
          <LanguageChip />
        </View>
      }
    />
  );

  const status = clusters.isPending ? (
    <SkeletonList label={t("harassmentMap.states.loading")} count={3} itemHeight={72} />
  ) : clusters.isError ? (
    <ErrorState
      title={t("harassmentMap.states.errorTitle")}
      body={t("harassmentMap.states.errorBody")}
      onRetry={() => clusters.refetch()}
    />
  ) : cells.length === 0 ? (
    <EmptyState
      icon="map"
      title={t("harassmentMap.states.emptyTitle")}
      body={t("harassmentMap.states.emptyBody")}
      actionLabel={period === "30d" ? t("harassmentMap.states.reset") : undefined}
      onAction={period === "30d" ? () => setPeriod("all") : undefined}
    />
  ) : null;

  const sheets = (
    <>
      <BottomSheet visible={keyOpen} onClose={() => setKeyOpen(false)} title={t("app.map.keyTitle")}>
        <MapLegend />
      </BottomSheet>
      <BottomSheet visible={selected !== null} onClose={() => setSelected(null)} title={t("app.map.detailTitle")}>
        {selected ? <CellDetail cell={selected} cityName={cityName(selected)} onClose={() => setSelected(null)} /> : null}
      </BottomSheet>
      <BottomSheet visible={citiesOpen} onClose={() => setCitiesOpen(false)} title={t("app.map.citiesTitle")}>
        <CityList
          cities={cities}
          onPressCity={(city) => {
            setCitiesOpen(false);
            map.current?.flyTo(city.lat, city.lng, CITY_ZOOM);
          }}
        />
      </BottomSheet>
    </>
  );

  if (!showMap) {
    return (
      <Screen header={header} refreshing={clusters.isRefetching} onRefresh={() => clusters.refetch()}>
        <Text variant="eyebrow" color={colors.accent}>
          {t("app.map.eyebrow")}
        </Text>
        <Text variant="title">{t("harassmentMap.titleLines.0")}</Text>
        {filters}
        <Card tone="mint" style={styles.notice}>
          <Icon name="info" color={colors.mintDark} size={20} />
          <View style={styles.flex}>
            <Text variant="bodyStrong">{t("app.map.unavailableTitle")}</Text>
            <Text variant="small" color={colors.muted}>
              {mapFailed ? t("harassmentMap.live.error") : t("app.map.unavailableBody")}
            </Text>
          </View>
        </Card>
        {status ?? <CityList cities={cities} />}
        <Text variant="small" color={colors.muted}>
          {t("harassmentMap.demoNotice")}
        </Text>
        {sheets}
      </Screen>
    );
  }

  return (
    <Screen header={header} scroll={false} contentStyle={styles.body}>
      {filters}
      <View style={styles.mapFrame}>
        {MapView ? (
          <MapView
            ref={map}
            locale={locale}
            cells={cells}
            selectedCellId={selected?.cellId}
            onPressCell={setSelected}
            userLocation={locateMe.position}
            onLoadError={() => setMapFailed(true)}
            accessibilityLabel={t("harassmentMap.live.mapLabel")}
          />
        ) : null}

        {clusters.isPending ? (
          <View style={styles.overlayCenter} pointerEvents="none">
            <Skeleton width={180} height={36} rounded={radius.pill} />
          </View>
        ) : null}

        <View style={styles.controls}>
          <IconButton
            icon="locate"
            label={locateMe.status === "locating" ? t("harassmentMap.live.locate.locating") : t("app.map.locate")}
            variant="white"
            disabled={locateMe.status === "locating"}
            onPress={locateMe.locate}
            style={styles.control}
          />
          <IconButton
            icon="refresh"
            label={t("harassmentMap.states.reset")}
            variant="white"
            onPress={() => map.current?.resetView()}
            style={styles.control}
          />
        </View>

        {locateMe.message ? (
          <View style={styles.toast} accessibilityLiveRegion="polite">
            <Text variant="small" color={colors.white}>
              {locateMe.message}
            </Text>
          </View>
        ) : null}
      </View>

      {clusters.isError || (!clusters.isPending && cells.length === 0) ? (
        status
      ) : (
        <View style={styles.actions}>
          <Button
            label={t("app.map.citiesTitle")}
            icon="list"
            variant="secondary"
            size="sm"
            disabled={!cities.length}
            onPress={() => setCitiesOpen(true)}
            style={styles.flex}
          />
          <Button
            label={t("harassmentMap.live.addReport.button")}
            icon="plus"
            size="sm"
            onPress={() => router.push("/report")}
            style={styles.flex}
          />
        </View>
      )}
      <Text variant="caption" color={colors.muted}>
        {t("harassmentMap.live.approximateNotice")} · {t("app.common.demoData")}
      </Text>
      {sheets}
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing.md, gap: spacing.md },
  headerEnd: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  filters: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  mapFrame: {
    flex: 1,
    minHeight: 280,
    borderRadius: radius.lg,
    overflow: "hidden",
    backgroundColor: colors.mint,
    borderWidth: 1,
    borderColor: colors.border,
  },
  overlayCenter: { ...StyleSheet.absoluteFill, alignItems: "center", justifyContent: "center" },
  controls: { position: "absolute", top: spacing.md, end: spacing.md, gap: spacing.sm },
  control: { ...shadow.card },
  toast: {
    position: "absolute",
    bottom: spacing.xxxl,
    start: spacing.md,
    end: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.navyDark,
  },
  actions: { flexDirection: "row", gap: spacing.sm },
  notice: { flexDirection: "row", gap: spacing.md, alignItems: "flex-start" },
  flex: { flex: 1 },
});
