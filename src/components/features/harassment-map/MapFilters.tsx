import { useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { BottomSheet, Button, Chip, Text } from "@/components/ui";
import { useReportOptions } from "@/lib/api/hooks";
import { ALL_FILTERS } from "@/lib/api/harassment/logic";
import { spacing } from "@/theme";
import type { HarassmentFilters } from "@/types";

export const isFiltered = (filters: HarassmentFilters) => filters.category !== "all" || filters.period !== "all";

/** A "Filters" button that opens a sheet with the type and time-of-day choices the backend accepts. */
export function MapFilters({ value, onChange }: { value: HarassmentFilters; onChange: (next: HarassmentFilters) => void }) {
  const { t } = useTranslation();
  const { data: options } = useReportOptions();
  const [open, setOpen] = useState(false);
  const active = [
    options?.categories.find((item) => item.id === value.category)?.label,
    options?.periods.find((item) => item.id === value.period)?.label,
  ].filter(Boolean);

  return (
    <>
      <View style={styles.row}>
        <Chip
          label={active.length ? active.join(" · ") : t("harassmentMap.live.fullscreen.filters")}
          icon="filters"
          role="button"
          selected={active.length > 0}
          accessibilityHint={t("harassmentMap.filters.label")}
          onPress={() => setOpen(true)}
        />
        {isFiltered(value) ? (
          <Button label={t("harassmentMap.states.reset")} variant="ghost" size="sm" onPress={() => onChange(ALL_FILTERS)} />
        ) : null}
      </View>

      <BottomSheet
        visible={open}
        onClose={() => setOpen(false)}
        title={t("harassmentMap.filters.label")}
        footer={<Button label={t("app.common.close")} variant="navy" block onPress={() => setOpen(false)} />}
      >
        <Text variant="smallStrong">{t("harassmentMap.filters.category")}</Text>
        <View style={styles.chips} accessibilityRole="radiogroup" accessibilityLabel={t("harassmentMap.filters.category")}>
          <Chip
            label={t("harassmentMap.filters.allCategories")}
            role="radio"
            selected={value.category === "all"}
            onPress={() => onChange({ ...value, category: "all" })}
          />
          {options?.categories.map((item) => (
            <Chip
              key={item.id}
              label={item.label}
              role="radio"
              selected={value.category === item.id}
              onPress={() => onChange({ ...value, category: item.id })}
            />
          ))}
        </View>
        <Text variant="smallStrong">{t("harassmentMap.filters.period")}</Text>
        <View style={styles.chips} accessibilityRole="radiogroup" accessibilityLabel={t("harassmentMap.filters.period")}>
          <Chip
            label={t("harassmentMap.filters.allPeriods")}
            role="radio"
            selected={value.period === "all"}
            onPress={() => onChange({ ...value, period: "all" })}
          />
          {options?.periods.map((item) => (
            <Chip
              key={item.id}
              label={item.label}
              icon="clock"
              role="radio"
              selected={value.period === item.id}
              onPress={() => onChange({ ...value, period: item.id })}
            />
          ))}
        </View>
      </BottomSheet>
    </>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: spacing.sm },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
});
