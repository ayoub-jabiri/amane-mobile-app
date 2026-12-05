import { useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { PressableScale } from "@/components/motion";
import { BottomSheet, Button, Icon, Text } from "@/components/ui";
import { toApiError } from "@/lib/api/errors";
import { useFlagContent } from "@/lib/api/hooks";
import { COMMUNITY_LIMITS } from "@/lib/schemas/community";
import { colors, spacing } from "@/theme";
import { Field } from "./Field";

/** Discreet "Report" action on any story or comment; one tap opens a short, reassuring confirmation. */
export function FlagButton({ type, id }: { type: "post" | "comment"; id: number }) {
  const { t } = useTranslation();
  const flag = useFlagContent();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");

  if (flag.data) {
    return (
      <View style={styles.trigger} accessibilityLiveRegion="polite" accessible>
        <Icon name="check" size={14} color={colors.muted} />
        <Text variant="caption" color={colors.muted}>
          {flag.data.status === "received" ? t("community.flagDialog.done") : t("community.flagDialog.already")}
        </Text>
      </View>
    );
  }

  const errorText = flag.error
    ? toApiError(flag.error).kind === "rateLimited"
      ? t("community.states.rateLimited")
      : t("community.states.error")
    : null;

  return (
    <>
      <PressableScale
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={t("community.post.flag")}
        style={styles.trigger}
      >
        <Icon name="flag" size={14} color={colors.muted} />
        <Text variant="caption" color={colors.muted}>
          {t("community.post.flag")}
        </Text>
      </PressableScale>
      <BottomSheet
        visible={open}
        onClose={() => setOpen(false)}
        title={t("community.flagDialog.title")}
        footer={
          <View style={styles.actions}>
            <Button label={t("community.flagDialog.cancel")} variant="secondary" onPress={() => setOpen(false)} style={styles.flex} />
            <Button
              label={t("community.flagDialog.confirm")}
              icon="flag"
              loading={flag.isPending}
              disabled={flag.isPending}
              onPress={() =>
                flag.mutate({ type, id, reason: reason.trim() || undefined }, { onSuccess: () => setOpen(false) })
              }
              style={styles.flex}
            />
          </View>
        }
      >
        <Text>{t("community.flagDialog.body")}</Text>
        <Field
          label={t("community.flagDialog.reason")}
          value={reason}
          onChangeText={setReason}
          maxLength={COMMUNITY_LIMITS.reason}
          multiline
          rows={3}
        />
        {errorText ? (
          <Text variant="small" color={colors.danger} accessibilityLiveRegion="assertive">
            {errorText}
          </Text>
        ) : null}
      </BottomSheet>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: { flexDirection: "row", alignItems: "center", gap: spacing.xs, minHeight: 44, paddingHorizontal: spacing.xs },
  actions: { flexDirection: "row", gap: spacing.sm },
  flex: { flex: 1 },
});
