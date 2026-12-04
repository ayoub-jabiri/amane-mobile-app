import * as Haptics from "expo-haptics";
import type { ReactNode } from "react";
import { Platform, Pressable, type GestureResponderEvent, type PressableProps, type StyleProp, type ViewStyle } from "react-native";
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring, withTiming } from "react-native-reanimated";

export type HapticKind = "none" | "light" | "selection" | "success" | "warning";

export interface PressableScaleProps extends Omit<PressableProps, "style" | "children"> {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  /** Scale while pressed. */
  scaleTo?: number;
  /** Used sparingly: primary actions and confirmations only. */
  haptic?: HapticKind;
}

export function triggerHaptic(kind: HapticKind) {
  if (kind === "none" || Platform.OS === "web") return;
  const run =
    kind === "light"
      ? Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
      : kind === "selection"
        ? Haptics.selectionAsync()
        : Haptics.notificationAsync(
            kind === "success" ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Warning,
          );
  run.catch(() => undefined);
}

/** Every tappable surface: shrinks slightly on press (opacity only when reduced motion is on). */
export function PressableScale({
  children,
  style,
  scaleTo = 0.97,
  haptic = "none",
  onPressIn,
  onPressOut,
  onPress,
  disabled,
  ...props
}: PressableScaleProps) {
  const reduced = useReducedMotion();
  const pressed = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: 1 - pressed.value * 0.12,
    transform: [{ scale: reduced ? 1 : 1 - pressed.value * (1 - scaleTo) }],
  }));

  return (
    <Pressable
      {...props}
      disabled={disabled}
      onPressIn={(event: GestureResponderEvent) => {
        pressed.value = withTiming(1, { duration: 90 });
        onPressIn?.(event);
      }}
      onPressOut={(event: GestureResponderEvent) => {
        pressed.value = withSpring(0, { damping: 18, stiffness: 260 });
        onPressOut?.(event);
      }}
      onPress={(event: GestureResponderEvent) => {
        triggerHaptic(haptic);
        onPress?.(event);
      }}
    >
      <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>
    </Pressable>
  );
}
