import { useEffect, type ReactNode } from "react";
import { StyleSheet, type StyleProp, type ViewStyle } from "react-native";
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring, withTiming } from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

export interface SheetTransitionProps {
  visible: boolean;
  /** Called once the closing animation has finished, so the host can unmount. */
  onHidden?: () => void;
  /** Extra downward offset while the user drags the sheet (from a gesture). */
  dragOffset?: { value: number };
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}

const HIDDEN_OFFSET = 600;

/** Slides a sheet up from the bottom edge (a plain fade when reduced motion is on). */
export function SheetTransition({ visible, onHidden, dragOffset, children, style }: SheetTransitionProps) {
  const reduced = useReducedMotion();
  const progress = useSharedValue(0);

  useEffect(() => {
    const done = (finished?: boolean) => {
      "worklet";
      if (finished && !visible && onHidden) scheduleOnRN(onHidden);
    };
    progress.value = visible
      ? reduced
        ? withTiming(1, { duration: 160 })
        : withSpring(1, { damping: 22, stiffness: 220, mass: 0.9 })
      : withTiming(0, { duration: reduced ? 140 : 220 }, done);
  }, [visible, reduced, onHidden, progress]);

  const animatedStyle = useAnimatedStyle(() => {
    const drag = dragOffset ? Math.max(0, dragOffset.value) : 0;
    return {
      opacity: reduced ? progress.value : Math.min(1, progress.value * 2),
      transform: [{ translateY: (reduced ? 0 : (1 - progress.value) * HIDDEN_OFFSET) + drag }],
    };
  });

  return <Animated.View style={[styles.sheet, style, animatedStyle]}>{children}</Animated.View>;
}

/** The dimmed backdrop that fades with the sheet. */
export function useBackdropStyle(visible: boolean) {
  const opacity = useSharedValue(0);
  useEffect(() => {
    opacity.value = withTiming(visible ? 1 : 0, { duration: 200 });
  }, [visible, opacity]);
  return useAnimatedStyle(() => ({ opacity: opacity.value }));
}

const styles = StyleSheet.create({
  sheet: { width: "100%" },
});
