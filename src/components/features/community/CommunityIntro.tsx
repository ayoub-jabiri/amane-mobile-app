import { useTranslation } from "react-i18next";
import { Linking, StyleSheet, View } from "react-native";
import { Button, Card, Icon, Text } from "@/components/ui";
import { colors, spacing } from "@/theme";

/** Reassurance first: the space is anonymous, what not to share, and the emergency numbers. */
export function CommunityIntro() {
  const { t } = useTranslation();
  return (
    <View style={styles.wrap}>
      <Card tone="peach" style={styles.row}>
        <Icon name="lock" size={24} color={colors.navy} />
        <View style={styles.flex}>
          <Text variant="bodyStrong">{t("community.anonymous.title")}</Text>
          <Text variant="small">{t("community.anonymous.body")}</Text>
        </View>
      </Card>
      <Card tone="white" style={styles.row}>
        <Icon name="shield" size={24} color={colors.navy} />
        <View style={[styles.flex, styles.list]}>
          <Text variant="bodyStrong">{t("community.guidelines.title")}</Text>
          {t("community.guidelines.items", { returnObjects: true }).map((item) => (
            <View key={item} style={styles.item}>
              <View style={styles.dot} />
              <Text variant="small" style={styles.flex}>
                {item}
              </Text>
            </View>
          ))}
        </View>
      </Card>
      <Card tone="mint" style={styles.emergency}>
        <View style={styles.row}>
          <Icon name="call" size={20} color={colors.navy} />
          <Text variant="small" style={styles.flex}>
            {t("community.emergency.text")}
          </Text>
        </View>
        <View style={styles.calls}>
          <Button label={t("community.emergency.call19")} icon="call" size="sm" variant="navy" onPress={() => void Linking.openURL("tel:19")} />
          <Button label={t("community.emergency.call177")} icon="call" size="sm" variant="navy" onPress={() => void Linking.openURL("tel:177")} />
        </View>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.md },
  row: { flexDirection: "row", gap: spacing.md, alignItems: "flex-start" },
  list: { gap: spacing.xs },
  item: { flexDirection: "row", gap: spacing.sm, alignItems: "flex-start" },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.orange, marginTop: 8 },
  emergency: { gap: spacing.md },
  calls: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  flex: { flex: 1 },
});
