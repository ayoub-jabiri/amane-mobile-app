import { useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { PressableScale } from "@/components/motion";
import { Icon, Text, type IconName } from "@/components/ui";
import { toggledState } from "@/lib/api/community";
import { toApiError } from "@/lib/api/errors";
import { useToggleReaction } from "@/lib/api/hooks";
import { reactionTypes, type ReactionState, type ReactionType } from "@/lib/schemas/community";
import { colors, radius, spacing } from "@/theme";

const icons: Record<ReactionType, IconName> = { heart: "heart", strength: "bolt", hug: "hand" };

/**
 * Supportive reactions only (support, courage, solidarity): there is no dislike. Each one toggles for
 * this visitor, updating the counts at once and settling on the server's answer, or rolling back.
 */
export function ReactionBar({ postId, state }: { postId: number; state: ReactionState }) {
  const { t } = useTranslation();
  const toggle = useToggleReaction(postId);
  const [optimistic, setOptimistic] = useState<ReactionState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const shown = optimistic ?? state;

  const press = (type: ReactionType) => {
    if (toggle.isPending) return;
    setError(null);
    setOptimistic(toggledState(shown, type));
    toggle.mutate(type, {
      onSettled: () => setOptimistic(null),
      onError: (cause) =>
        setError(toApiError(cause).kind === "rateLimited" ? t("community.states.rateLimited") : t("community.states.error")),
    });
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.row} accessibilityRole="toolbar" accessibilityLabel={t("community.post.reactionsLabel")}>
        {reactionTypes.map((type) => {
          const active = shown.viewer_reactions.includes(type);
          const count = shown.reactions_count[type];
          return (
            <PressableScale
              key={type}
              haptic="selection"
              disabled={toggle.isPending}
              onPress={() => press(type)}
              accessibilityRole="togglebutton"
              accessibilityState={{ checked: active, disabled: toggle.isPending }}
              accessibilityLabel={`${t(`community.post.${type}`)}, ${count}`}
              style={[styles.pill, active ? styles.active : styles.idle]}
            >
              <Icon name={icons[type]} size={16} color={active ? colors.ink : colors.navy} />
              <Text variant={active ? "smallStrong" : "small"} color={active ? colors.ink : colors.navy}>
                {t(`community.post.${type}`)}
              </Text>
              <Text variant="smallStrong" color={active ? colors.ink : colors.navy} style={styles.count}>
                {count}
              </Text>
            </PressableScale>
          );
        })}
      </View>
      {error ? (
        <Text variant="caption" color={colors.danger} accessibilityLiveRegion="assertive">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.xs },
  row: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    minHeight: 40,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
  },
  idle: { backgroundColor: colors.peach },
  active: { backgroundColor: colors.orange },
  count: { minWidth: 14, textAlign: "center", fontVariant: ["tabular-nums"] },
});
