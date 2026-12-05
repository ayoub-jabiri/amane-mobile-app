import { StyleSheet, TextInput, View } from "react-native";
import { Text } from "@/components/ui";
import { usePreferences } from "@/providers/PreferencesProvider";
import { colors, radius, spacing, typography } from "@/theme";
import { startAlign } from "@/theme/rtl";

export interface FieldProps {
  label: string;
  /** Keeps the label for screen readers only (it is still the input's accessible name). */
  hideLabel?: boolean;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  help?: string;
  maxLength?: number;
  multiline?: boolean;
  rows?: number;
}

/** A labelled text input for anonymous writing: no autocorrect learning, no autofill, no suggestions of names. */
export function Field({ label, hideLabel, value, onChangeText, placeholder, help, maxLength, multiline, rows = 5 }: FieldProps) {
  const { isRTL } = usePreferences();
  return (
    <View style={styles.wrap}>
      {hideLabel ? null : (
        <Text variant="smallStrong" importantForAccessibility="no" accessibilityElementsHidden>
          {label}
        </Text>
      )}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.subtle}
        accessibilityLabel={label}
        accessibilityHint={help}
        maxLength={maxLength}
        multiline={multiline}
        autoComplete="off"
        autoCorrect={false}
        textContentType="none"
        importantForAutofill="no"
        textAlignVertical={multiline ? "top" : "center"}
        style={[
          styles.input,
          multiline && { minHeight: rows * typography.body.lineHeight + spacing.md * 2 },
          { textAlign: startAlign(isRTL), writingDirection: isRTL ? "rtl" : "ltr" },
        ]}
      />
      {help ? (
        <Text variant="caption" color={colors.muted}>
          {help}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.xs },
  input: {
    ...typography.body,
    minHeight: 48,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    color: colors.ink,
  },
});
