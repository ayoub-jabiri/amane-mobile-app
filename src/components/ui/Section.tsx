import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { colors, spacing } from "@/theme";
import { Text } from "./Text";

/** Small eyebrow + optional body above a group of cards. */
export function Section({
  title,
  eyebrow,
  body,
  children,
  end,
}: {
  title?: string;
  eyebrow?: string;
  body?: string;
  children?: ReactNode;
  end?: ReactNode;
}) {
  return (
    <View style={styles.section}>
      {title || eyebrow || end ? (
        <View style={styles.head}>
          <View style={styles.texts}>
            {eyebrow ? (
              <Text variant="eyebrow" color={colors.accent}>
                {eyebrow}
              </Text>
            ) : null}
            {title ? (
              <Text variant="heading" accessibilityRole="header" balanced>
                {title}
              </Text>
            ) : null}
          </View>
          {end}
        </View>
      ) : null}
      {body ? (
        <Text variant="small" color={colors.muted}>
          {body}
        </Text>
      ) : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.md },
  head: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", gap: spacing.md },
  texts: { flex: 1, gap: spacing.xxs },
});
