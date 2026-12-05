import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { Badge, Button, Icon, Text } from "@/components/ui";
import { toApiError } from "@/lib/api/errors";
import { useFlagCell, useReportOptions } from "@/lib/api/hooks";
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

      <FlagArea cellId={cell.cellId} />
    </View>
  );
}

/** "Report an error in this area": one anonymous flag, then a thank-you instead of the button. */
function FlagArea({ cellId }: { cellId: string }) {
  const { t } = useTranslation();
  const flag = useFlagCell();
  const kind = flag.error ? toApiError(flag.error).kind : null;
  const errorKey =
    kind === "rateLimited"
      ? "harassmentMap.detail.flagRateLimited"
      : kind === "unavailable"
        ? "harassmentMap.detail.flagUnavailable"
        : kind
          ? "harassmentMap.detail.flagError"
          : null;

  if (flag.data) {
    return (
      <View style={styles.flagDone} accessibilityLiveRegion="polite">
        <Icon name="checkCircle" size={18} color={colors.mintDark} />
        <Text variant="small" style={styles.flex}>
          {flag.data.status === "already-flagged" ? t("harassmentMap.detail.alreadyFlagged") : t("harassmentMap.detail.flagged")}
        </Text>
      </View>
    );
  }
  return (
    <View style={styles.group}>
      <Button
        label={flag.isPending ? t("harassmentMap.detail.flagging") : t("harassmentMap.detail.flag")}
        icon="flag"
        variant="ghost"
        size="sm"
        disabled={flag.isPending}
        onPress={() => flag.mutate(cellId)}
      />
      {errorKey ? (
        <Text variant="small" color={colors.danger} align="center" accessibilityLiveRegion="assertive">
          {t(errorKey)}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.lg },
  head: { flexDirection: "row", gap: spacing.md, alignItems: "center" },
  flex: { flex: 1, gap: spacing.xxs },
  group: { gap: spacing.xs },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
  flagDone: { flexDirection: "row", gap: spacing.sm, alignItems: "center", justifyContent: "center" },
});
