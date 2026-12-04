import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, StyleSheet, View } from "react-native";
import { MapView } from "@/components/features/harassment-map/AmaneMap";
import type { AmaneMapHandle } from "@/components/features/harassment-map/types";
import { ServiceCard } from "@/components/features/services/ServiceCard";
import { Stagger } from "@/components/motion";
import { Chip, EmptyState, ErrorState, Header, Headline, Screen, Section, SkeletonList, Text } from "@/components/ui";
import { serviceGroupIds, serviceGroups, type ServiceGroup } from "@/lib/api/services";
import { useServices } from "@/lib/api/hooks";
import { usePreferences } from "@/providers/PreferencesProvider";
import { colors, radius, spacing } from "@/theme";

const groupLabelKey = {
  listening: "app.services.typeListening",
  legal: "app.services.typeLegal",
  security: "app.services.typeSecurity",
  health: "app.services.typeHealth",
  social: "app.services.typeSocial",
} as const satisfies Record<ServiceGroup, string>;

export default function ServicesScreen() {
  const { t } = useTranslation();
  const { locale } = usePreferences();
  const query = useServices();
  const [group, setGroup] = useState<ServiceGroup | null>(null);
  const [city, setCity] = useState<string | null>(null);
  const [view, setView] = useState<"list" | "map">("list");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const map = useRef<AmaneMapHandle>(null);

  const services = query.data?.services ?? [];
  const cities = query.data?.cities ?? [];
  const cityName = (id: string) => cities.find((item) => item.id === id)?.name;

  const filtered = services.filter(
    (service) =>
      (!group || serviceGroups[group].includes(service.type)) &&
      // National lines stay visible whatever the city: they answer everywhere.
      (!city || service.scope === "national" || service.city === city),
  );
  const national = filtered.filter((service) => service.scope === "national");
  const local = filtered.filter((service) => service.scope === "local");
  const places = filtered.flatMap((service) =>
    service.latitude !== undefined && service.longitude !== undefined
      ? [{ id: service.id, lat: service.latitude, lng: service.longitude }]
      : [],
  );
  const selected = filtered.find((service) => service.id === selectedId);
  const clear = () => {
    setGroup(null);
    setCity(null);
  };

  return (
    <Screen header={<Header title={t("app.tabs.services")} />} refreshing={query.isRefetching} onRefresh={() => query.refetch()}>
      <Text variant="eyebrow" color={colors.accent}>
        {t("services.eyebrow")}
      </Text>
      <Headline lines={t("services.titleLines", { returnObjects: true })} highlight={t("services.titleHighlight")} variant="title" />
      <Text color={colors.muted}>{t("services.lead")}</Text>

      <View style={styles.filterBlock}>
        <Text variant="smallStrong" color={colors.muted}>
          {t("app.services.typesLabel")}
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
          accessibilityRole="radiogroup"
          accessibilityLabel={t("app.services.typesLabel")}
        >
          <Chip label={t("app.services.typeAll")} selected={group === null} onPress={() => setGroup(null)} />
          {serviceGroupIds.map((id) => (
            <Chip key={id} label={t(groupLabelKey[id])} selected={group === id} onPress={() => setGroup(id)} />
          ))}
        </ScrollView>

        <Text variant="smallStrong" color={colors.muted}>
          {t("app.services.citiesLabel")}
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
          accessibilityRole="radiogroup"
          accessibilityLabel={t("app.services.citiesLabel")}
        >
          <Chip label={t("app.services.allCities")} selected={city === null} onPress={() => setCity(null)} />
          {cities.map((item) => (
            <Chip key={item.id} label={item.name} selected={city === item.id} onPress={() => setCity(item.id)} />
          ))}
        </ScrollView>
      </View>

      <View style={styles.toolbar}>
        <Text variant="smallStrong" style={styles.flex} accessibilityLiveRegion="polite">
          {query.isSuccess ? t("app.services.count", { count: filtered.length }) : ""}
        </Text>
        {MapView ? (
          <View style={styles.toggle} accessibilityRole="radiogroup" accessibilityLabel={t("services.viewLabel")}>
            <Chip label={t("app.services.viewList")} icon="list" selected={view === "list"} onPress={() => setView("list")} />
            <Chip label={t("app.services.viewMap")} icon="map" selected={view === "map"} onPress={() => setView("map")} />
          </View>
        ) : null}
      </View>

      {query.isPending ? (
        <SkeletonList label={t("app.common.loading")} count={3} itemHeight={180} />
      ) : query.isError ? (
        <ErrorState onRetry={() => query.refetch()} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon="filters"
          title={t("app.services.emptyTitle")}
          body={t("app.services.emptyBody")}
          actionLabel={t("app.services.clear")}
          onAction={clear}
        />
      ) : view === "map" && MapView ? (
        <View style={styles.mapBlock}>
          <View style={styles.mapFrame}>
            <MapView
              ref={map}
              locale={locale}
              places={places}
              selectedPlaceId={selectedId}
              onPressPlace={setSelectedId}
              accessibilityLabel={t("services.mapTitle")}
            />
          </View>
          <Text variant="caption" color={colors.muted}>
            {t("app.services.mapCaption")}
          </Text>
          {selected ? <ServiceCard service={selected} cityName={cityName(selected.city)} /> : null}
        </View>
      ) : (
        <>
          {national.length ? (
            <Section title={t("app.services.nationalTitle")}>
              <Stagger interval={50}>
                {national.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </Stagger>
            </Section>
          ) : null}
          {local.length ? (
            <Section title={t("app.services.localTitle")}>
              <Stagger interval={50}>
                {local.map((service) => (
                  <ServiceCard key={service.id} service={service} cityName={cityName(service.city)} />
                ))}
              </Stagger>
            </Section>
          ) : null}
        </>
      )}

      <View style={styles.note}>
        <Text variant="smallStrong">{t("services.verificationTitle")}</Text>
        <Text variant="small" color={colors.muted}>
          {t("services.verificationBody")}
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  filterBlock: { gap: spacing.sm },
  chips: { gap: spacing.sm, paddingEnd: spacing.xl },
  toolbar: { flexDirection: "row", alignItems: "center", gap: spacing.sm, flexWrap: "wrap" },
  toggle: { flexDirection: "row", gap: spacing.xs },
  flex: { flex: 1 },
  mapBlock: { gap: spacing.sm },
  mapFrame: { height: 360, borderRadius: radius.lg, overflow: "hidden", backgroundColor: colors.mint },
  note: { gap: spacing.xs, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.mint },
});
