import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { Badge, Button, Card, Text } from "@/components/ui";
import { colors, spacing } from "@/theme";

/** Home-screen invitation to the community space: read the stories, or open the composer directly. */
export function CommunityHomeCta() {
  const { t } = useTranslation();
  return (
    <Card tone="mint" style={styles.card}>
      <Badge label={t("community.homeCta.badge")} tone="navy" icon="groups" />
      <Text variant="heading">{t("community.homeCta.title")}</Text>
      <Text variant="small" color={colors.muted}>
        {t("community.homeCta.lead")}
      </Text>
      <View style={styles.actions}>
        <Button label={t("community.homeCta.read")} variant="navy" size="sm" icon="forward" iconAfter onPress={() => router.push("/community")} />
        <Button
          label={t("community.homeCta.share")}
          variant="secondary"
          size="sm"
          icon="edit"
          onPress={() => router.push({ pathname: "/community", params: { share: "1" } })}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.sm },
  actions: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, marginTop: spacing.xs },
});
