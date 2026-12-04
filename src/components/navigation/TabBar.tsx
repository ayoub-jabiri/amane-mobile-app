import type { BottomTabBarProps } from "expo-router/tabs";
import { useEffect, useState } from "react";
import { Keyboard, Platform, StyleSheet, View } from "react-native";
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PressableScale } from "@/components/motion";
import { Icon, type IconName } from "@/components/ui/Icon";
import { QuickExitButton } from "@/components/ui/QuickExitButton";
import { Text } from "@/components/ui/Text";
import { colors, fonts, MIN_TOUCH, radius, shadow, spacing } from "@/theme";

const tabIcons: Record<string, IconName> = {
  index: "home",
  map: "map",
  chat: "chat",
  services: "support",
  more: "more",
};

const CENTER_ROUTE = "chat";

function useKeyboardVisible() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const show = Keyboard.addListener(Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow", () => setVisible(true));
    const hide = Keyboard.addListener(Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide", () => setVisible(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  return visible;
}

interface TabItemProps {
  label: string;
  icon: IconName;
  focused: boolean;
  center: boolean;
  onPress: () => void;
  onLongPress: () => void;
}

function TabItem({ label, icon, focused, center, onPress, onLongPress }: TabItemProps) {
  const reduced = useReducedMotion();
  const active = useSharedValue(focused ? 1 : 0);

  useEffect(() => {
    active.value = reduced ? withTiming(focused ? 1 : 0, { duration: 0 }) : withSpring(focused ? 1 : 0, { damping: 18 });
  }, [focused, reduced, active]);

  const pillStyle = useAnimatedStyle(() => ({
    opacity: active.value,
    transform: [{ scaleX: 0.6 + active.value * 0.4 }],
  }));

  const color = focused ? colors.navy : colors.muted;

  return (
    <PressableScale
      onPress={onPress}
      onLongPress={onLongPress}
      haptic={focused ? "none" : "selection"}
      scaleTo={0.92}
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: focused }}
      style={styles.item}
    >
      {center ? (
        <View style={[styles.center, focused && styles.centerFocused]}>
          <Icon name={icon} size={26} color={colors.navyDark} />
        </View>
      ) : (
        <View style={styles.iconWrap}>
          <Animated.View style={[styles.pill, pillStyle]} />
          <Icon name={icon} size={22} color={color} />
        </View>
      )}
      <Text
        variant="caption"
        color={center ? colors.accent : color}
        align="center"
        numberOfLines={2}
        maxFontSizeMultiplier={1.3}
        style={focused ? styles.labelFocused : undefined}
      >
        {label}
      </Text>
    </PressableScale>
  );
}

/**
 * Sketch tab bar: five tabs with a raised "Ask Amane" in the middle. The Quick Exit strip is part of
 * the bar's own layout (above the tabs, at the reading start), so it never floats over content.
 */
export function TabBar({ state, descriptors, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const keyboardVisible = useKeyboardVisible();

  // Android resizes the window for the keyboard; the composer needs that room more than the tabs.
  if (keyboardVisible && Platform.OS === "android") return null;

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, spacing.sm) }]}>
      <View style={styles.exitRow}>
        <QuickExitButton compact />
      </View>
      <View style={styles.tabs} accessibilityRole="tablist">
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label = typeof options.title === "string" ? options.title : route.name;
          const focused = state.index === index;
          return (
            <TabItem
              key={route.key}
              label={label}
              icon={tabIcons[route.name] ?? "home"}
              focused={focused}
              center={route.name === CENTER_ROUTE}
              onPress={() => {
                const event = emitter.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
                if (!focused && !event.defaultPrevented) navigateToTab(route.key);
              }}
              onLongPress={() => emitter.emit({ type: "tabLongPress", target: route.key })}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: colors.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    paddingHorizontal: spacing.sm,
    ...shadow.raised,
  },
  exitRow: { paddingHorizontal: spacing.md, paddingTop: spacing.sm, alignItems: "flex-start" },
  tabs: { flexDirection: "row", alignItems: "flex-end" },
  item: { flex: 1, alignItems: "center", gap: spacing.xxs, minHeight: MIN_TOUCH + 12, paddingTop: spacing.xs },
  iconWrap: { width: 56, height: 32, alignItems: "center", justifyContent: "center" },
  pill: { ...StyleSheet.absoluteFill, borderRadius: radius.pill, backgroundColor: colors.navySoft },
  center: {
    width: 58,
    height: 58,
    marginTop: spacing.xxs,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.orange,
    borderWidth: 4,
    borderColor: colors.white,
    ...shadow.raised,
  },
  centerFocused: { backgroundColor: colors.orangeDark },
  labelFocused: { fontFamily: fonts.bold },
});
