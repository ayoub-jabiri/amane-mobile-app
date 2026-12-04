import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
  type SharedValue,
} from "react-native-reanimated";
import { colors, radius } from "@/theme";

const BARS = [0.45, 0.8, 0.6, 1, 0.7, 0.9, 0.5, 0.75, 0.55, 0.85, 0.4];
const HEIGHT = 36;

function Bar({ peak, index, active, reduced }: { peak: number; index: number; active: boolean; reduced: boolean }) {
  const level: SharedValue<number> = useSharedValue(0.25);

  useEffect(() => {
    if (!active || reduced) {
      cancelAnimation(level);
      level.value = withTiming(active ? peak * 0.6 : 0.25, { duration: 200 });
      return;
    }
    level.value = withDelay(
      index * 70,
      withRepeat(
        withSequence(withTiming(peak, { duration: 320 + (index % 3) * 60 }), withTiming(0.2, { duration: 300 })),
        -1,
        true,
      ),
    );
    return () => cancelAnimation(level);
  }, [active, index, level, peak, reduced]);

  const style = useAnimatedStyle(() => ({ transform: [{ scaleY: level.value }] }));
  return <Animated.View style={[styles.bar, style]} />;
}

/** Decorative "listening" bars; hidden from screen readers (the status text says it). */
export function Waveform({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  return (
    <View style={styles.row} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {BARS.map((peak, index) => (
        <Bar key={index} peak={peak} index={index} active={active} reduced={reduced} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5, height: HEIGHT },
  bar: { width: 5, height: HEIGHT, borderRadius: radius.pill, backgroundColor: colors.orange },
});
