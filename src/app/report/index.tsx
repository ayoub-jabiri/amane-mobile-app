import { router } from "expo-router";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { MapView } from "@/components/features/harassment-map/AmaneMap";
import type { AmaneMapHandle } from "@/components/features/harassment-map/types";
import { useReportDraft } from "@/components/features/report/ReportDraft";
import { ReportStep } from "@/components/features/report/ReportStep";
import { Stagger } from "@/components/motion";
import { Badge, Card, Chip, EmptyState, ErrorState, Icon, SearchField, SkeletonList, Text } from "@/components/ui";
import { locate } from "@/lib/api/harassment/logic";
import { useReportOptions } from "@/lib/api/hooks";
import { isInsideMorocco } from "@/lib/geo/morocco";
import { snapToCell } from "@/lib/geo/snapToCell";
import { joinPlace, normalizeSearch } from "@/lib/utils";
import { usePreferences } from "@/providers/PreferencesProvider";
import { colors, radius, spacing } from "@/theme";
import type { HarassmentCity } from "@/types";

export default function ReportLocationStep() {
  const { t } = useTranslation();
  const { locale } = usePreferences();
  const { draft, update } = useReportDraft();
  const options = useReportOptions();
  const [search, setSearch] = useState("");
  // `undefined` follows the drafted position's city; `null` means "show all cities".
  const [pickedCityId, setCityId] = useState<string | null | undefined>(undefined);
  const [outside, setOutside] = useState(false);
  const map = useRef<AmaneMapHandle>(null);

  const cities = options.data?.cities ?? [];
  const cityId =
    pickedCityId !== undefined
      ? pickedCityId
      : draft.position && cities.length
        ? locate(cities, draft.position.lat, draft.position.lng).cityId
        : null;
  const city = cities.find((item) => item.id === cityId) ?? null;
  const query = normalizeSearch(search);
  const matches = query ? cities.filter((item) => normalizeSearch(item.name).includes(query)) : cities;

  const placeLabel = (lat: number, lng: number) => {
    const found = locate(cities, lat, lng);
    const cityName = cities.find((item) => item.id === found.cityId)?.name ?? "";
    return { cityId: found.cityId, label: joinPlace([found.label, cityName], locale) };
  };

  const choosePoint = (lat: number, lng: number) => {
    if (!isInsideMorocco(lat, lng)) {
      setOutside(true);
      return;
    }
    setOutside(false);
    // The exact point stops here: only the snapped cell centre is kept.
    const position = snapToCell(lat, lng);
    const { cityId: nearest, label } = placeLabel(position.lat, position.lng);
    setCityId(nearest);
    update({ position, placeLabel: label });
  };

  const pickCity = (next: HarassmentCity) => {
    setCityId(next.id);
    setSearch("");
    map.current?.flyTo(next.lat, next.lng, 12.5);
  };

  return (
    <ReportStep
      step={1}
      title={t("app.report.locationTitle")}
      hint={t("mapReport.position.hint")}
      nextDisabled={!draft.position}
      onNext={() => router.push("/report/type")}
      footerNote={
        draft.position && draft.placeLabel ? (
          <View style={styles.selected} accessibilityLiveRegion="polite">
            <Icon name="pin" color={colors.accent} size={18} />
            <View style={styles.flex}>
              <Text variant="caption" color={colors.muted}>
                {t("app.report.selected")}
              </Text>
              <Text variant="smallStrong">{draft.placeLabel}</Text>
            </View>
            <Badge label={t("mapReport.position.approximate")} tone="mint" />
          </View>
        ) : null
      }
    >
      {options.isPending ? (
        <SkeletonList label={t("app.common.loading")} count={3} itemHeight={56} />
      ) : options.isError ? (
        <ErrorState onRetry={() => options.refetch()} />
      ) : (
        <>
          <SearchField
            value={search}
            onChangeText={setSearch}
            label={t("app.report.searchLabel")}
            placeholder={t("app.report.searchPlaceholder")}
            clearLabel={t("app.violence.searchClear")}
          />

          {!city || query ? (
            matches.length ? (
              <View style={styles.cities} accessibilityRole="radiogroup" accessibilityLabel={t("mapReport.position.city")}>
                {matches.map((item) => (
                  <Chip key={item.id} label={item.name} icon="pin" selected={item.id === cityId} onPress={() => pickCity(item)} />
                ))}
              </View>
            ) : (
              <EmptyState icon="search" title={t("app.report.noCity")} />
            )
          ) : (
            <View style={styles.block}>
              <View style={styles.cityHead}>
                <Text variant="heading" style={styles.flex}>
                  {t("app.report.areasTitle", { city: city.name })}
                </Text>
                <Chip label={t("mapReport.position.change")} role="button" icon="edit" onPress={() => setCityId(null)} />
              </View>
              <View accessibilityRole="radiogroup" accessibilityLabel={t("mapReport.position.area")} style={styles.areas}>
                <Stagger interval={40}>
                  {city.areas.map((area) => {
                    const cell = snapToCell(area.lat, area.lng);
                    const selected = draft.position?.cellId === cell.cellId;
                    return (
                      <Card
                        key={area.id}
                        tone={selected ? "peach" : "white"}
                        onPress={() => {
                          setOutside(false);
                          update({ position: cell, placeLabel: joinPlace([area.label, city.name], locale) });
                          map.current?.flyTo(cell.lat, cell.lng, 14);
                        }}
                        selected={selected}
                        accessibilityLabel={area.label}
                        style={styles.area}
                      >
                        <Icon name={selected ? "checkCircle" : "pin"} color={selected ? colors.accent : colors.subtle} size={20} />
                        <Text variant="bodyStrong" style={styles.flex}>
                          {area.label}
                        </Text>
                      </Card>
                    );
                  })}
                </Stagger>
              </View>
            </View>
          )}

          {MapView ? (
            <View style={styles.block}>
              <Text variant="heading">{t("mapReport.position.mapTitle")}</Text>
              <Text variant="small" color={colors.muted}>
                {t("app.report.mapHint")}
              </Text>
              <View style={styles.mapFrame}>
                <MapView
                  ref={map}
                  locale={locale}
                  pin={draft.position}
                  onPressMap={choosePoint}
                  accessibilityLabel={t("mapReport.position.mapLabel")}
                />
              </View>
              {outside ? (
                <Text variant="small" color={colors.danger} accessibilityLiveRegion="assertive">
                  {t("mapReport.position.outside")}
                </Text>
              ) : null}
              <Text variant="caption" color={colors.muted}>
                {t("mapReport.position.mapConsent")}
              </Text>
            </View>
          ) : null}
        </>
      )}
    </ReportStep>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  cities: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  block: { gap: spacing.sm },
  cityHead: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  areas: { gap: spacing.sm },
  area: { flexDirection: "row", alignItems: "center", gap: spacing.md, paddingVertical: spacing.md },
  mapFrame: { height: 300, borderRadius: radius.lg, overflow: "hidden", backgroundColor: colors.mint },
  selected: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.peach,
  },
});
