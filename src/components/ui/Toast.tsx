import { useEffect, useEffectEvent } from "react";
import { AccessibilityInfo, StyleSheet, View } from "react-native";
import Animated, { FadeInDown, FadeOutDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, radius, shadow, spacing } from "@/theme";
import { Icon } from "./Icon";
import { Text } from "./Text";

export interface ToastProps {
  /** Shown while not null; a new message restarts the timer. */
  message: string | null;
  onHide: () => void;
  tone?: "success" | "error";
  durationMs?: number;
}

/** A short confirmation floating above the bottom edge, announced to screen readers, hidden after a few seconds. */
export function Toast({ message, onHide, tone = "success", durationMs = 4000 }: ToastProps) {
  const insets = useSafeAreaInsets();
  const hide = useEffectEvent(onHide);

  useEffect(() => {
    if (!message) return;
    AccessibilityInfo.announceForAccessibility(message);
    const timer = setTimeout(hide, durationMs);
    return () => clearTimeout(timer);
  }, [message, durationMs]);

  if (!message) return null;
  return (
    <View pointerEvents="box-none" style={[styles.host, { bottom: insets.bottom + spacing.lg }]}>
      <Animated.View
        entering={FadeInDown.duration(220)}
        exiting={FadeOutDown.duration(180)}
        style={[styles.toast, tone === "error" && styles.error]}
        accessibilityRole="alert"
        accessibilityLiveRegion="polite"
      >
        <Icon name={tone === "error" ? "warning" : "checkCircle"} size={20} color={tone === "error" ? colors.peach : colors.mint} />
        <Text variant="small" color={colors.white} style={styles.text}>
          {message}
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  host: { position: "absolute", start: spacing.xl, end: spacing.xl, alignItems: "center" },
  toast: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    maxWidth: 480,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.navyDark,
    ...shadow.card,
  },
  error: { backgroundColor: colors.danger },
  text: { flexShrink: 1 },
});
