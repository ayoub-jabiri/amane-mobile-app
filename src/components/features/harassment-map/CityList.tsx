import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { Stagger } from "@/components/motion";
import { Card, Icon, Text } from "@/components/ui";
import { colors, spacing } from "@/theme";
import type { HarassmentCityArea } from "@/types";
import { BandBubble, useBandLabel } from "./Band";

/** Cities with published areas: the accessible companion of the map, and its fallback without MapLibre. */
export function CityList({ cities, onPressCity }: { cities: HarassmentCityArea[]; onPressCity?: (city: HarassmentCityArea) => void }) {
  const { t } = useTranslation();
  const bandLabel = useBandLabel();
  return (
    <View style={styles.list} accessibilityRole="list">
      <Stagger interval={40}>
        {cities.map((city) => (
          <Card
            key={city.cityId}
            onPress={onPressCity ? () => onPressCity(city) : undefined}
            accessibilityLabel={`${city.name}. ${t("app.map.areasCount", { count: city.cellCount })}. ${bandLabel(city.band)}`}
            style={styles.row}
          >
            <BandBubble band={city.band} size={40} />
            <View style={styles.texts}>
              <Text variant="bodyStrong">{city.name}</Text>
              <Text variant="small" color={colors.muted}>
                {t("app.map.areasCount", { count: city.cellCount })} · {bandLabel(city.band)}
              </Text>
            </View>
            {onPressCity ? <Icon name="forward" size={18} color={colors.subtle} /> : null}
          </Card>
        ))}
      </Stagger>
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.sm },
  row: { flexDirection: "row", alignItems: "center", gap: spacing.md, paddingVertical: spacing.md },
  texts: { flex: 1, gap: spacing.xxs },
});
