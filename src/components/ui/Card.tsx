import type { ReactNode } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { PressableScale } from "@/components/motion";
import { colors, radius, shadow, spacing } from "@/theme";

export type CardTone = "white" | "navy" | "peach" | "mint" | "paper";

export interface CardProps {
  children: ReactNode;
  tone?: CardTone;
  /** Makes the whole card one tappable control. */
  onPress?: () => void;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  /** For cards used as choices: announced as a radio button with its checked state. */
  selected?: boolean;
  padded?: boolean;
  style?: StyleProp<ViewStyle>;
}

const backgrounds: Record<CardTone, string> = {
  white: colors.white,
  navy: colors.navy,
  peach: colors.peach,
  mint: colors.mint,
  paper: colors.paper,
};

export function Card({
  children,
  tone = "white",
  onPress,
  accessibilityLabel,
  accessibilityHint,
  selected,
  padded = true,
  style,
}: CardProps) {
  const cardStyle = [
    styles.card,
    { backgroundColor: backgrounds[tone] },
    tone === "white" && styles.outlined,
    padded && styles.padded,
    style,
  ];
  if (!onPress) return <View style={cardStyle}>{children}</View>;
  return (
    <PressableScale
      onPress={onPress}
      scaleTo={0.98}
      haptic={selected === undefined ? "none" : "selection"}
      accessibilityRole={selected === undefined ? "button" : "radio"}
      accessibilityState={selected === undefined ? undefined : { checked: selected }}
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      style={cardStyle}
    >
      {children}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.lg, overflow: "hidden", ...shadow.card },
  outlined: { borderWidth: 1, borderColor: colors.border },
  padded: { padding: spacing.lg },
});
