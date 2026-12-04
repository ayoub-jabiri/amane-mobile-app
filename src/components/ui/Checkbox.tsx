import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring, withTiming } from "react-native-reanimated";
import { PressableScale } from "@/components/motion";
import { colors, MIN_TOUCH, radius, spacing } from "@/theme";
import { Icon } from "./Icon";
import { Text } from "./Text";

export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
}

/** A real checkbox: the whole row toggles it, and screen readers hear "checkbox, checked/unchecked". */
export function Checkbox({ checked, onChange, label, description }: CheckboxProps) {
  const reduced = useReducedMotion();
  const progress = useSharedValue(checked ? 1 : 0);

  useEffect(() => {
    progress.value = reduced ? withTiming(checked ? 1 : 0, { duration: 0 }) : withSpring(checked ? 1 : 0, { damping: 16 });
  }, [checked, reduced, progress]);

  const markStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ scale: 0.6 + progress.value * 0.4 }],
  }));

  return (
    <PressableScale
      onPress={() => onChange(!checked)}
      haptic="selection"
      scaleTo={0.99}
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityHint={description}
      accessibilityState={{ checked }}
      style={styles.row}
    >
      <View style={[styles.box, checked ? styles.boxChecked : styles.boxIdle]}>
        <Animated.View style={markStyle}>
          <Icon name="check" size={18} color={colors.white} />
        </Animated.View>
      </View>
      <View style={styles.texts}>
        <Text variant="bodyStrong">{label}</Text>
        {description ? (
          <Text variant="small" color={colors.muted}>
            {description}
          </Text>
        ) : null}
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.md,
    minHeight: MIN_TOUCH,
    paddingVertical: spacing.sm,
  },
  box: {
    width: 28,
    height: 28,
    marginTop: 1,
    borderRadius: radius.sm - 2,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  boxIdle: { borderColor: colors.navy, backgroundColor: colors.white },
  boxChecked: { borderColor: colors.navy, backgroundColor: colors.navy },
  texts: { flex: 1, gap: spacing.xxs },
});
