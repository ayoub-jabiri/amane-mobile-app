import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { colors, radius, spacing } from "@/theme";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { Text } from "./Text";

export interface ErrorStateProps {
  title?: string;
  body?: string;
  onRetry?: () => void;
}

/** Calm, blame-free error with a retry. Announced to screen readers as soon as it appears. */
export function ErrorState({ title, body, onRetry }: ErrorStateProps) {
  const { t } = useTranslation();
  return (
    <View style={styles.wrap} accessibilityRole="alert" accessibilityLiveRegion="polite">
      <View style={styles.icon}>
        <Icon name="warning" size={26} color={colors.danger} />
      </View>
      <Text variant="heading" align="center" balanced>
        {title ?? t("states.errorTitle")}
      </Text>
      <Text variant="small" color={colors.muted} align="center" balanced>
        {body ?? t("states.errorBody")}
      </Text>
      {onRetry ? (
        <Button label={t("app.common.retry")} icon="refresh" onPress={onRetry} variant="secondary" size="sm" style={styles.action} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    gap: spacing.sm,
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.dangerSoft,
  },
  icon: {
    width: 52,
    height: 52,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.white,
  },
  action: { alignSelf: "center", marginTop: spacing.xs },
});
