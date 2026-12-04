import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import Animated, { FadeInDown, useReducedMotion } from "react-native-reanimated";

export interface FadeInViewProps {
  children: ReactNode;
  /** Milliseconds before the fade starts. */
  delay?: number;
  style?: StyleProp<ViewStyle>;
}

/** Fades and lifts its content in once. Renders immediately (no animation) when reduced motion is on. */
export function FadeInView({ children, delay = 0, style }: FadeInViewProps) {
  const reduced = useReducedMotion();
  return (
    <Animated.View
      style={style}
      entering={reduced ? undefined : FadeInDown.duration(380).delay(delay).springify().damping(20)}
    >
      {children}
    </Animated.View>
  );
}
