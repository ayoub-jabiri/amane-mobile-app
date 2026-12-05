import type { BottomTabBarProps } from "expo-router/tabs";
import { useEffect, useState } from "react";
import { Keyboard, Platform, StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PressableScale } from "@/components/motion";
import { Icon, type IconName } from "@/components/ui/Icon";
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
    const show = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow",
      () => setVisible(true),
    );
    const hide = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide",
      () => setVisible(false),
    );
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

function TabItem({
  label,
  icon,
  focused,
  center,
  onPress,
  onLongPress,
}: TabItemProps) {
  const reduced = useReducedMotion();
  const active = useSharedValue(focused ? 1 : 0);

  useEffect(() => {
    active.value = reduced
      ? withTiming(focused ? 1 : 0, { duration: 0 })
      : withSpring(focused ? 1 : 0, { damping: 18 });
  }, [focused, reduced, active]);

  const pillStyle = useAnimatedStyle(() => ({
    opacity: active.value,
    transform: [{ scaleX: 0.6 + active.value * 0.4 }],
  }));

  const color = focused ? colors.navy : colors.muted;

  // PressableScale styles its inner view, so the equal-width cell is this wrapper.
  return (
    <View style={styles.cell}>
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
        {/* Same icon slot for every tab, so all labels share one baseline; the centre button rises out of it. */}
        <View style={styles.iconWrap}>
          {center ? (
            <View style={[styles.center, focused && styles.centerFocused]}>
              <Icon name={icon} size={26} color={colors.white} />
            </View>
          ) : (
            <>
              <Animated.View style={[styles.pill, pillStyle]} />
              <Icon name={icon} size={22} color={color} />
            </>
          )}
        </View>
        <Text
          variant="caption"
          color={center ? (focused ? colors.accent : colors.navy) : color}
          align="center"
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.8}
          maxFontSizeMultiplier={1.3}
          style={[styles.label, focused && styles.labelFocused]}
        >
          {label}
        </Text>
      </PressableScale>
    </View>
  );
}

/** Sketch tab bar: five tabs with a raised "Ask Amane" button in the middle. */
export function TabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const keyboardVisible = useKeyboardVisible();

  // Android resizes the window for the keyboard; the composer needs that room more than the tabs.
  if (keyboardVisible && Platform.OS === "android") return null;

  return (
    <View
      style={[
        styles.bar,
        { paddingBottom: Math.max(insets.bottom, spacing.sm) },
      ]}
      accessibilityRole="tablist"
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          typeof options.title === "string" ? options.title : route.name;
        const focused = state.index === index;
        return (
          <TabItem
            key={route.key}
            label={label}
            icon={tabIcons[route.name] ?? "home"}
            focused={focused}
            center={route.name === CENTER_ROUTE}
            onPress={() => {
              const event = emitter.emit({
                type: "tabPress",
                target: route.key,
                canPreventDefault: true,
              });
              if (!focused && !event.defaultPrevented) navigateToTab(route.key);
            }}
            onLongPress={() =>
              emitter.emit({ type: "tabLongPress", target: route.key })
            }
          />
        );
      })}
    </View>
  );
}

const CENTER_SIZE = 56;
const ICON_SLOT = 32;

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: colors.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.xs,
    ...shadow.raised,
  },
  cell: { flex: 1, minWidth: 0 },
  item: {
    alignSelf: "stretch",
    alignItems: "center",
    gap: spacing.xxs,
    minHeight: MIN_TOUCH,
    paddingHorizontal: spacing.xxs,
  },
  iconWrap: {
    width: 56,
    height: ICON_SLOT,
    alignItems: "center",
    justifyContent: "center",
  },
  pill: {
    ...StyleSheet.absoluteFill,
    borderRadius: radius.pill,
    backgroundColor: colors.navySoft,
  },
  center: {
    position: "absolute",
    // Bottom-aligned with the other icons, the rest rises above the bar.
    top: ICON_SLOT - CENTER_SIZE,
    width: CENTER_SIZE,
    height: CENTER_SIZE,
    borderRadius: CENTER_SIZE / 2,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.orange,
    borderWidth: 4,
    borderColor: colors.white,
    ...shadow.raised,
  },
  centerFocused: { backgroundColor: colors.orangeDark },
  // Tajawal's Arabic ascenders and dots overflow the 18 px caption line height.
  label: { lineHeight: 20, paddingBottom: 2, alignSelf: "stretch" },
  labelFocused: { fontFamily: fonts.bold },
});
