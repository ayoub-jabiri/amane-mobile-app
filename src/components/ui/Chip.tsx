import { StyleSheet, View } from "react-native";
import { PressableScale } from "@/components/motion";
import { colors, MIN_TOUCH, radius, spacing } from "@/theme";
import { Icon, type IconName } from "./Icon";
import { Text } from "./Text";

export interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: IconName;
  /** "radio" for single-choice filters (the default), "checkbox" for toggles. */
  role?: "radio" | "checkbox" | "button";
  accessibilityHint?: string;
}

/** Filter / choice chip. At least 44pt tall, label wraps rather than truncating. */
export function Chip({ label, selected = false, onPress, icon, role = "radio", accessibilityHint }: ChipProps) {
  const fg = selected ? colors.white : colors.navy;
  return (
    <PressableScale
      onPress={onPress}
      haptic={onPress ? "selection" : "none"}
      accessibilityRole={role}
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={role === "button" ? undefined : role === "radio" ? { selected } : { checked: selected }}
      style={[styles.chip, selected ? styles.selected : styles.idle]}
    >
      <View style={styles.row}>
        {icon ? <Icon name={icon} size={18} color={fg} /> : null}
        <Text variant="smallStrong" color={fg}>
          {label}
        </Text>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: MIN_TOUCH,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    justifyContent: "center",
  },
  idle: { backgroundColor: colors.white, borderColor: colors.border },
  selected: { backgroundColor: colors.navy, borderColor: colors.navy },
  row: { flexDirection: "row", alignItems: "center", gap: spacing.xs },
});
