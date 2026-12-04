import { StyleSheet, View } from "react-native";
import { colors, typography, type TextVariant } from "@/theme";
import { Text } from "./Text";

export interface HeadlineProps {
  /** One string per intended line (from the dictionaries), so wrapping stays where the copywriter put it. */
  lines: readonly string[];
  /** The phrase to colour (a whole line or part of one). */
  highlight?: string;
  variant?: Extract<TextVariant, "display" | "title">;
  color?: string;
  highlightColor?: string;
  align?: "start" | "center";
}

function splitHighlight(line: string, highlight?: string) {
  if (!highlight) return [{ text: line, strong: false }];
  const index = line.indexOf(highlight);
  if (index < 0) return [{ text: line, strong: false }];
  return [
    { text: line.slice(0, index), strong: false },
    { text: highlight, strong: true },
    { text: line.slice(index + highlight.length), strong: false },
  ].filter((part) => part.text.length > 0);
}

/**
 * Big balanced heading. Each dictionary line is its own balanced block, so a narrow screen wraps
 * inside a line evenly and never leaves one orphan word below the rest.
 */
export function Headline({
  lines,
  highlight,
  variant = "display",
  color = colors.navy,
  highlightColor = colors.accent,
  align = "start",
}: HeadlineProps) {
  return (
    <View accessible accessibilityRole="header" accessibilityLabel={lines.join(" ")} style={styles.wrap}>
      {lines.map((line, index) => (
        <Text key={index} variant={variant} color={color} align={align} balanced>
          {splitHighlight(line, highlight).map((part, partIndex) => (
            <Text
              key={partIndex}
              variant={variant}
              color={part.strong ? highlightColor : color}
              style={part.strong ? styles.strong : undefined}
            >
              {part.text}
            </Text>
          ))}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 0 },
  strong: { fontFamily: typography.display.fontFamily },
});
