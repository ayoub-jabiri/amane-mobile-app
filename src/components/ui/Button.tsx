import { ActivityIndicator, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { PressableScale, type HapticKind } from "@/components/motion";
import { colors, MIN_TOUCH, radius, spacing } from "@/theme";
import { Icon, type IconName } from "./Icon";
import { Text } from "./Text";

export type ButtonVariant = "primary" | "secondary" | "navy" | "ghost" | "danger";

export interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  icon?: IconName;
  /** Icon after the label (e.g. a forward arrow) instead of before it. */
  iconAfter?: boolean;
  disabled?: boolean;
  loading?: boolean;
  /** Stretch to the container width. */
  block?: boolean;
  size?: "md" | "sm";
  accessibilityHint?: string;
  haptic?: HapticKind;
  style?: StyleProp<ViewStyle>;
}

const palette: Record<ButtonVariant, { bg: string; fg: string; border: string }> = {
  primary: { bg: colors.orange, fg: colors.ink, border: colors.orange },
  navy: { bg: colors.navy, fg: colors.white, border: colors.navy },
  secondary: { bg: colors.white, fg: colors.navy, border: colors.border },
  ghost: { bg: "transparent", fg: colors.navy, border: "transparent" },
  danger: { bg: colors.danger, fg: colors.white, border: colors.danger },
};

export function Button({
  label,
  onPress,
  variant = "primary",
  icon,
  iconAfter = false,
  disabled = false,
  loading = false,
  block = false,
  size = "md",
  accessibilityHint,
  haptic,
  style,
}: ButtonProps) {
  const { bg, fg, border } = palette[variant];
  const inactive = disabled || loading;
  const iconNode = loading ? (
    <ActivityIndicator color={fg} />
  ) : icon ? (
    <Icon name={icon} size={size === "sm" ? 18 : 20} color={fg} />
  ) : null;

  return (
    <PressableScale
      onPress={onPress}
      disabled={inactive}
      haptic={haptic ?? (variant === "primary" ? "light" : "none")}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: inactive, busy: loading }}
      style={[
        styles.base,
        size === "sm" ? styles.sm : styles.md,
        { backgroundColor: bg, borderColor: border },
        block && styles.block,
        inactive && styles.disabled,
        style,
      ]}
    >
      <View style={styles.row}>
        {!iconAfter && iconNode}
        <Text variant={size === "sm" ? "smallStrong" : "bodyStrong"} color={fg} align="center">
          {label}
        </Text>
        {iconAfter && iconNode}
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.pill,
    borderWidth: 1.5,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "flex-start",
  },
  md: { minHeight: 52, paddingHorizontal: spacing.xl, paddingVertical: spacing.sm },
  sm: { minHeight: MIN_TOUCH, paddingHorizontal: spacing.lg, paddingVertical: spacing.xs },
  block: { alignSelf: "stretch" },
  disabled: { opacity: 0.45 },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: spacing.sm, flexShrink: 1 },
});
