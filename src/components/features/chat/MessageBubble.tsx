import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import Animated, { FadeInUp, useReducedMotion } from "react-native-reanimated";
import { Text } from "@/components/ui";
import { plainAnswer } from "@/lib/api/chat/logic";
import { colors, radius, spacing } from "@/theme";
import type { ChatMessage } from "@/types";

export function MessageBubble({ message }: { message: Pick<ChatMessage, "role" | "content"> }) {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const mine = message.role === "user";
  return (
    <Animated.View
      entering={reduced ? undefined : FadeInUp.duration(220)}
      style={[styles.row, mine ? styles.rowMine : styles.rowTheirs]}
    >
      <View
        style={[styles.bubble, mine ? styles.mine : styles.theirs]}
        accessible
        accessibilityLabel={`${mine ? t("chat.you") : t("chat.assistant")}: ${message.content}`}
      >
        <Text color={mine ? colors.white : colors.ink} selectable>
          {mine ? message.content : plainAnswer(message.content)}
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row" },
  rowMine: { justifyContent: "flex-end" },
  rowTheirs: { justifyContent: "flex-start" },
  bubble: { maxWidth: "86%", paddingHorizontal: spacing.lg, paddingVertical: spacing.md, borderRadius: radius.lg },
  mine: { backgroundColor: colors.navy, borderEndEndRadius: spacing.xs },
  theirs: { backgroundColor: colors.white, borderEndStartRadius: spacing.xs, borderWidth: 1, borderColor: colors.border },
});
