import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { Badge, Button, Text } from "@/components/ui";
import { useReportOptions } from "@/lib/api/hooks";
import { joinPlace } from "@/lib/utils";
import { usePreferences } from "@/providers/PreferencesProvider";
import { colors, spacing } from "@/theme";
import type { HarassmentCell } from "@/types";
import { BandBubble, BandPill } from "./Band";

/** What one area may say: its band, its broad landmark, the top types and times. Never counts. */
export function CellDetail({ cell, cityName, onClose }: { cell: HarassmentCell; cityName?: string; onClose: () => void }) {
  const { t } = useTranslation();
  const { locale } = usePreferences();
  const { data: options } = useReportOptions();
  const categoryLabel = (id: string) => options?.categories.find((item) => item.id === id)?.label ?? id;
  const periodLabel = (id: string) => options?.periods.find((item) => item.id === id)?.label ?? id;

  return (
    <View style={styles.wrap}>
      <View style={styles.head}>
        <BandBubble band={cell.band} size={52} />
        <View style={styles.flex}>
          <Text variant="bodyStrong">{cell.label ?? t("harassmentMap.detail.unnamed")}</Text>
          {cityName ? (
            <Text variant="small" color={colors.muted}>
              {cityName}
            </Text>
          ) : null}
          <Badge label={t("harassmentMap.detail.approximate")} tone="neutral" icon="pin" />
        </View>
      </View>

      <View style={styles.group}>
        <Text variant="smallStrong" color={colors.muted}>
          {t("harassmentMap.detail.sharedReports")}
        </Text>
        <BandPill band={cell.band} />
      </View>

      {cell.topCategories.length ? (
        <View style={styles.group}>
          <Text variant="smallStrong" color={colors.muted}>
            {t("harassmentMap.detail.byCategory")}
          </Text>
          <View style={styles.tags}>
            {cell.topCategories.map((id) => (
              <Badge key={id} label={categoryLabel(id)} tone="navy" />
            ))}
          </View>
        </View>
      ) : null}

      {cell.periods.length ? (
        <View style={styles.group}>
          <Text variant="smallStrong" color={colors.muted}>
            {t("harassmentMap.detail.byPeriod")}
          </Text>
          <View style={styles.tags}>
            {cell.periods.map((id) => (
              <Badge key={id} label={periodLabel(id)} tone="mint" icon="clock" />
            ))}
          </View>
        </View>
      ) : null}

      <Button
        label={t("harassmentMap.detail.reportHere")}
        icon="plus"
        block
        onPress={() => {
          onClose();
          router.push({
            pathname: "/report",
            params: {
              lat: String(cell.centerLat),
              lng: String(cell.centerLng),
              label: joinPlace([cell.label, cityName], locale),
            },
          });
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.lg },
  head: { flexDirection: "row", gap: spacing.md, alignItems: "center" },
  flex: { flex: 1, gap: spacing.xxs },
  group: { gap: spacing.xs },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
});
