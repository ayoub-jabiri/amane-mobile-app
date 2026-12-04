import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { usePreferences } from "@/providers/PreferencesProvider";
import { useQuickExit } from "@/providers/QuickExitProvider";
import { MIN_TOUCH, radius, spacing, typography } from "@/theme";
import { startAlign } from "@/theme/rtl";

const neutral = { bg: "#FFFFFF", ink: "#1C1C1E", muted: "#8E8E93", line: "#E5E5EA", tint: "#C79A1E" };

/**
 * What Quick Exit leaves on screen: a plain, unbranded notes page. Notes typed here stay in memory
 * only. A long press on the title (2 s) returns to a fresh Amane home screen.
 */
export function NeutralNotes() {
  const { t } = useTranslation();
  const { isRTL } = usePreferences();
  const { resume } = useQuickExit();
  const insets = useSafeAreaInsets();
  const [notes, setNotes] = useState<string[]>([]);

  return (
    <View style={[styles.root, { paddingTop: insets.top + spacing.md, paddingBottom: insets.bottom + spacing.md }]}>
      <Pressable onLongPress={resume} delayLongPress={2000} accessibilityRole="header">
        <Text variant="display" color={neutral.ink}>
          {t("app.exitScreen.title")}
        </Text>
      </Pressable>
      <View style={styles.list}>
        {notes.length === 0 ? (
          <Text variant="body" color={neutral.muted} align="center" style={styles.empty}>
            {t("app.exitScreen.empty")}
          </Text>
        ) : (
          notes.map((note, index) => (
            <TextInput
              key={index}
              value={note}
              onChangeText={(value) => setNotes((current) => current.map((item, i) => (i === index ? value : item)))}
              multiline
              autoFocus={index === notes.length - 1 && note === ""}
              accessibilityLabel={t("app.exitScreen.newNote")}
              style={[styles.note, { textAlign: startAlign(isRTL) }]}
            />
          ))
        )}
      </View>
      <Pressable
        onPress={() => setNotes((current) => [...current, ""])}
        accessibilityRole="button"
        accessibilityLabel={t("app.exitScreen.newNote")}
        style={styles.add}
      >
        <Icon name="edit" size={22} color={neutral.tint} />
        <Text variant="bodyStrong" color={neutral.tint}>
          {t("app.exitScreen.newNote")}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: neutral.bg, paddingHorizontal: spacing.xl, gap: spacing.lg },
  list: { flex: 1, gap: spacing.sm },
  empty: { marginTop: spacing.xxxl },
  note: {
    ...typography.body,
    color: neutral.ink,
    minHeight: MIN_TOUCH,
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: neutral.line,
  },
  add: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-end",
    gap: spacing.xs,
    minHeight: MIN_TOUCH,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
  },
});
