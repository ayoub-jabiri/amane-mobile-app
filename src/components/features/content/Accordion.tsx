import { useState, type ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { FadeIn, LinearTransition, useAnimatedStyle, useReducedMotion, withTiming } from "react-native-reanimated";
import { PressableScale } from "@/components/motion";
import { Icon, Text } from "@/components/ui";
import { colors, radius, shadow, spacing } from "@/theme";

/** Expandable card: a header button (announced as expanded/collapsed) and its content. */
export function Accordion({
  title,
  subtitle,
  eyebrow,
  children,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const chevron = useAnimatedStyle(() => ({
    transform: [{ rotate: withTiming(open ? "180deg" : "0deg", { duration: reduced ? 0 : 200 }) }],
  }));

  return (
    <Animated.View layout={reduced ? undefined : LinearTransition.duration(220)} style={styles.card}>
      <PressableScale
        scaleTo={0.99}
        haptic="selection"
        onPress={() => setOpen((value) => !value)}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        accessibilityLabel={subtitle ? `${title}. ${subtitle}` : title}
        style={styles.head}
      >
        <View style={styles.texts}>
          {eyebrow ? (
            <Text variant="eyebrow" color={colors.accent}>
              {eyebrow}
            </Text>
          ) : null}
          <Text variant="bodyStrong">{title}</Text>
          {subtitle ? (
            <Text variant="small" color={colors.muted}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        <Animated.View style={chevron}>
          <Icon name="expand" size={22} color={colors.navy} />
        </Animated.View>
      </PressableScale>
      {open ? (
        <Animated.View entering={reduced ? undefined : FadeIn.duration(200)} style={styles.body}>
          {children}
        </Animated.View>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card,
  },
  head: { flexDirection: "row", alignItems: "center", gap: spacing.md, padding: spacing.lg, minHeight: 56 },
  texts: { flex: 1, gap: spacing.xxs },
  body: { paddingHorizontal: spacing.lg, paddingBottom: spacing.lg, gap: spacing.md },
});
