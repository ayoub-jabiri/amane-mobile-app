import { useEffect } from "react";
import { StyleSheet, View, type DimensionValue, type StyleProp, type ViewStyle } from "react-native";
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { colors, radius, spacing } from "@/theme";

export interface SkeletonProps {
  width?: DimensionValue;
  height?: number;
  rounded?: number;
  style?: StyleProp<ViewStyle>;
}

/** Placeholder block with a soft shimmer (a static tint when reduced motion is on). */
export function Skeleton({ width = "100%", height = 16, rounded = radius.sm, style }: SkeletonProps) {
  const reduced = useReducedMotion();
  const shimmer = useSharedValue(0);

  useEffect(() => {
    if (reduced) return;
    shimmer.value = withRepeat(withTiming(1, { duration: 1100, easing: Easing.inOut(Easing.ease) }), -1, true);
    return () => cancelAnimation(shimmer);
  }, [reduced, shimmer]);

  const animatedStyle = useAnimatedStyle(() => ({ opacity: 0.55 + shimmer.value * 0.45 }));

  return (
    <Animated.View
      style={[styles.block, { width, height, borderRadius: rounded }, animatedStyle, style]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    />
  );
}

/** A generic list of card-shaped skeletons, announced once as "loading". */
export function SkeletonList({ count = 3, itemHeight = 96, label }: { count?: number; itemHeight?: number; label: string }) {
  return (
    <View style={styles.list} accessible accessibilityLabel={label} accessibilityRole="progressbar">
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} height={itemHeight} rounded={radius.lg} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  block: { backgroundColor: colors.border },
  list: { gap: spacing.md },
});
