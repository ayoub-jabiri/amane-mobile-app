import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { colors, radius, spacing } from "@/theme";
import { Icon, type IconName } from "./Icon";
import { Text } from "./Text";

export type BadgeTone = "navy" | "orange" | "mint" | "neutral" | "danger" | "onNavy";

const palette: Record<BadgeTone, { bg: string; fg: string }> = {
  navy: { bg: colors.navySoft, fg: colors.navy },
  orange: { bg: colors.peach, fg: colors.accent },
  mint: { bg: colors.mint, fg: colors.mintDark },
  neutral: { bg: colors.paper, fg: colors.muted },
  danger: { bg: colors.dangerSoft, fg: colors.danger },
  onNavy: { bg: "rgba(255,255,255,0.14)", fg: colors.white },
};

export interface BadgeProps {
  label: string;
  tone?: BadgeTone;
  icon?: IconName;
  style?: StyleProp<ViewStyle>;
}

export function Badge({ label, tone = "navy", icon, style }: BadgeProps) {
  const { bg, fg } = palette[tone];
  return (
    <View style={[styles.badge, { backgroundColor: bg }, style]}>
      {icon ? <Icon name={icon} size={14} color={fg} /> : null}
      <Text variant="caption" color={fg}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: spacing.xs,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xxs + 1,
    borderRadius: radius.pill,
  },
});
