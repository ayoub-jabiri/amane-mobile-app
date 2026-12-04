import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { Button, Card, Icon, Text, type IconName } from "@/components/ui";
import { openExternal } from "@/lib/links";
import { colors, spacing } from "@/theme";
import type { LegalSource } from "@/types";

/** A cited source: label, reference, and (when verified) a link opened in the in-app browser. */
export function SourceCard({ source, title }: { source: LegalSource; title?: string }) {
  const { t } = useTranslation();
  return (
    <Card tone="paper" style={styles.card}>
      <View style={styles.head}>
        <Icon name="legal" size={18} color={colors.navy} />
        <Text variant="smallStrong" style={styles.flex}>
          {title ?? source.label}
        </Text>
      </View>
      {title ? <Text variant="small">{source.label}</Text> : null}
      <Text variant="caption" color={colors.muted}>
        {source.reference}
      </Text>
      {source.url ? (
        <Button
          label={t("app.common.see")}
          variant="ghost"
          size="sm"
          icon="external"
          accessibilityHint={t("app.common.opensBrowser")}
          onPress={() => void openExternal(source.url ?? "")}
          style={styles.link}
        />
      ) : null}
    </Card>
  );
}

/** Bulleted list with an icon per line (signs, steps, things to bring). */
export function BulletList({
  items,
  icon = "check",
  color = colors.navy,
}: {
  items: readonly string[];
  icon?: IconName;
  color?: string;
}) {
  return (
    <View style={styles.list} accessibilityRole="list">
      {items.map((item) => (
        <View key={item} style={styles.item}>
          <Icon name={icon} size={18} color={color} />
          <Text style={styles.flex}>{item}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.xs, borderWidth: 1, borderColor: colors.border },
  head: { flexDirection: "row", gap: spacing.sm, alignItems: "center" },
  flex: { flex: 1 },
  link: { alignSelf: "flex-start" },
  list: { gap: spacing.sm },
  item: { flexDirection: "row", gap: spacing.sm, alignItems: "flex-start" },
});
