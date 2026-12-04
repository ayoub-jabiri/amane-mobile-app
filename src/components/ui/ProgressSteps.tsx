import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring, withTiming } from "react-native-reanimated";
import { colors, radius, spacing } from "@/theme";
import { Text } from "./Text";

export interface ProgressStepsProps {
  /** 1-based. */
  current: number;
  labels: readonly string[];
}

/**
 * Wizard progress: an animated bar that fills from the reading start (right in Arabic) plus the step
 * names. The fill is anchored with `start`, so it follows the native layout direction.
 */
export function ProgressSteps({ current, labels }: ProgressStepsProps) {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const total = labels.length;
  const progress = useSharedValue(current / total);

  useEffect(() => {
    const target = current / total;
    progress.value = reduced ? withTiming(target, { duration: 0 }) : withSpring(target, { damping: 20, stiffness: 140 });
  }, [current, total, reduced, progress]);

  const fillStyle = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` }));
  const stepText = t("app.report.stepOf", { current, total });

  return (
    <View
      style={styles.wrap}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={`${stepText}: ${labels[current - 1] ?? ""}`}
      accessibilityValue={{ min: 1, max: total, now: current }}
    >
      <View style={styles.header}>
        <Text variant="smallStrong" color={colors.navy}>
          {labels[current - 1]}
        </Text>
        <Text variant="caption" color={colors.muted}>
          {stepText}
        </Text>
      </View>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, fillStyle]} />
      </View>
      <View style={styles.dots}>
        {labels.map((label, index) => (
          <View key={label} style={[styles.dot, index < current ? styles.dotDone : styles.dotTodo]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.sm },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", gap: spacing.md, flexWrap: "wrap" },
  track: { height: 8, borderRadius: radius.pill, backgroundColor: colors.navySoft, overflow: "hidden" },
  fill: { position: "absolute", start: 0, top: 0, bottom: 0, borderRadius: radius.pill, backgroundColor: colors.orange },
  dots: { flexDirection: "row", gap: spacing.xs },
  dot: { flex: 1, height: 3, borderRadius: radius.pill },
  dotDone: { backgroundColor: colors.navy },
  dotTodo: { backgroundColor: colors.border },
});
