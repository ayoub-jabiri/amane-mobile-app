import { StyleSheet, View } from "react-native";
import Animated, { useAnimatedStyle, withTiming } from "react-native-reanimated";
import { Stagger } from "@/components/motion";
import { Card, Icon, Text } from "@/components/ui";
import { colors, radius, spacing } from "@/theme";

export interface Option<T extends string> {
  id: T;
  label: string;
  description?: string;
}

function Radio({ selected }: { selected: boolean }) {
  const dot = useAnimatedStyle(() => ({ transform: [{ scale: withTiming(selected ? 1 : 0, { duration: 160 }) }] }));
  return (
    <View style={[styles.radio, selected && styles.radioOn]}>
      <Animated.View style={[styles.radioDot, dot]} />
    </View>
  );
}

/** Single choice as large cards: each one is a radio button for screen readers. */
export function OptionList<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly Option<T>[];
  value: T | null;
  onChange: (value: T) => void;
  label: string;
}) {
  return (
    <View style={styles.list} accessibilityRole="radiogroup" accessibilityLabel={label}>
      <Stagger interval={50}>
        {options.map((option) => {
          const selected = option.id === value;
          return (
            <Card
              key={option.id}
              tone={selected ? "peach" : "white"}
              onPress={() => onChange(option.id)}
              selected={selected}
              accessibilityLabel={option.description ? `${option.label}. ${option.description}` : option.label}
              style={[styles.option, selected && styles.optionOn]}
            >
              <Radio selected={selected} />
              <View style={styles.texts}>
                <Text variant="bodyStrong">{option.label}</Text>
                {option.description ? (
                  <Text variant="small" color={colors.muted}>
                    {option.description}
                  </Text>
                ) : null}
              </View>
              {selected ? <Icon name="check" size={18} color={colors.accent} /> : null}
            </Card>
          );
        })}
      </Stagger>
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.sm },
  option: { flexDirection: "row", alignItems: "center", gap: spacing.md, borderWidth: 2, borderColor: "transparent" },
  optionOn: { borderColor: colors.orange },
  texts: { flex: 1, gap: spacing.xxs },
  radio: {
    width: 24,
    height: 24,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.navy,
    alignItems: "center",
    justifyContent: "center",
  },
  radioOn: { borderColor: colors.accent },
  radioDot: { width: 12, height: 12, borderRadius: radius.pill, backgroundColor: colors.accent },
});
