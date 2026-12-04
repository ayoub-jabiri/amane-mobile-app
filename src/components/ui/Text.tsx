import { Text as RNText, StyleSheet, type TextProps as RNTextProps, type TextStyle } from "react-native";
import { usePreferences } from "@/providers/PreferencesProvider";
import { colors, typography, type TextVariant } from "@/theme";
import { endAlign, startAlign } from "@/theme/rtl";

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  color?: string;
  /** Logical alignment: follows the reading direction. */
  align?: "start" | "center" | "end";
  /** Evens out line lengths so a heading never ends with a single word on its own line. */
  balanced?: boolean;
}

/**
 * The app's only text component: Tajawal, the reading direction and dynamic type (scaled up to 1.8x,
 * never with fixed heights, so large text wraps instead of clipping).
 */
export function Text({
  variant = "body",
  color = colors.ink,
  align = "start",
  balanced = false,
  style,
  maxFontSizeMultiplier = 1.8,
  ...props
}: TextProps) {
  const { isRTL } = usePreferences();
  const textAlign: TextStyle["textAlign"] =
    align === "center" ? "center" : align === "end" ? endAlign(isRTL) : startAlign(isRTL);

  return (
    <RNText
      {...props}
      maxFontSizeMultiplier={maxFontSizeMultiplier}
      textBreakStrategy={balanced ? "balanced" : "highQuality"}
      lineBreakStrategyIOS={balanced ? "push-out" : "standard"}
      style={[
        typography[variant],
        styles.base,
        { color, textAlign, writingDirection: isRTL ? "rtl" : "ltr" },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  base: { flexShrink: 1 },
});
