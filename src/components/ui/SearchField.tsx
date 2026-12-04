import { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { usePreferences } from "@/providers/PreferencesProvider";
import { colors, MIN_TOUCH, radius, spacing, typography } from "@/theme";
import { startAlign } from "@/theme/rtl";
import { Icon } from "./Icon";
import { IconButton } from "./IconButton";

export interface SearchFieldProps {
  value: string;
  onChangeText: (value: string) => void;
  label: string;
  placeholder?: string;
  clearLabel: string;
  autoFocus?: boolean;
}

export function SearchField({ value, onChangeText, label, placeholder, clearLabel, autoFocus }: SearchFieldProps) {
  const { isRTL } = usePreferences();
  const [focused, setFocused] = useState(false);
  return (
    <View style={[styles.field, focused && styles.focused]}>
      <Icon name="search" size={20} color={colors.muted} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        accessibilityLabel={label}
        placeholder={placeholder ?? label}
        placeholderTextColor={colors.subtle}
        autoFocus={autoFocus}
        autoCorrect={false}
        autoComplete="off"
        returnKeyType="search"
        maxFontSizeMultiplier={1.6}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[styles.input, { textAlign: startAlign(isRTL), writingDirection: isRTL ? "rtl" : "ltr" }]}
      />
      {value ? <IconButton icon="close" label={clearLabel} onPress={() => onChangeText("")} variant="plain" size={36} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    minHeight: 52,
    paddingStart: spacing.lg,
    paddingEnd: spacing.xs,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  focused: { borderColor: colors.navy },
  input: {
    ...typography.body,
    flex: 1,
    minHeight: MIN_TOUCH,
    color: colors.ink,
    paddingVertical: spacing.sm,
  },
});
