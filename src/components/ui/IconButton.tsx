import { StyleSheet, type StyleProp, type ViewStyle } from "react-native";
import { PressableScale } from "@/components/motion";
import { colors, MIN_TOUCH, radius } from "@/theme";
import { Icon, type IconName } from "./Icon";

export interface IconButtonProps {
  icon: IconName;
  /** Required: icon-only controls must still say what they do. */
  label: string;
  onPress: () => void;
  variant?: "plain" | "soft" | "navy" | "white";
  size?: number;
  disabled?: boolean;
  accessibilityHint?: string;
  style?: StyleProp<ViewStyle>;
}

const palette = {
  plain: { bg: "transparent", fg: colors.navy },
  soft: { bg: colors.navySoft, fg: colors.navy },
  navy: { bg: colors.navy, fg: colors.white },
  white: { bg: colors.white, fg: colors.navy },
} as const;

export function IconButton({
  icon,
  label,
  onPress,
  variant = "soft",
  size = MIN_TOUCH,
  disabled,
  accessibilityHint,
  style,
}: IconButtonProps) {
  const { bg, fg } = palette[variant];
  return (
    <PressableScale
      onPress={onPress}
      disabled={disabled}
      scaleTo={0.92}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: !!disabled }}
      hitSlop={Math.max(0, (MIN_TOUCH - size) / 2)}
      style={[
        styles.base,
        { width: size, height: size, backgroundColor: bg },
        variant === "white" && styles.outlined,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Icon name={icon} size={Math.round(size * 0.5)} color={fg} />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: { borderRadius: radius.pill, alignItems: "center", justifyContent: "center" },
  outlined: { borderWidth: 1, borderColor: colors.border },
  disabled: { opacity: 0.4 },
});
