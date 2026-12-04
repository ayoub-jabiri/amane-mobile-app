import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { LanguageList } from "@/components/features/language/LanguageList";
import { FadeInView } from "@/components/motion";
import { Button, Card, Header, Icon, Screen, Text } from "@/components/ui";
import { usePreferences } from "@/providers/PreferencesProvider";
import { colors, spacing } from "@/theme";

/** Sketch page 2: language, then the privacy promise. Accepting unlocks the app. */
export default function OnboardingScreen() {
  const { t } = useTranslation();
  const { completeOnboarding } = usePreferences();

  return (
    <Screen
      header={<Header back title={t("app.onboarding.eyebrow")} end={<View />} />}
      footer={<Button label={t("app.onboarding.accept")} block haptic="success" onPress={completeOnboarding} />}
    >
      <FadeInView style={styles.block}>
        <Text variant="title" accessibilityRole="header">
          {t("app.onboarding.title")}
        </Text>
        <Text variant="small" color={colors.muted}>
          {t("app.onboarding.hint")}
        </Text>
      </FadeInView>
      <FadeInView delay={80}>
        <LanguageList />
      </FadeInView>
      <FadeInView delay={160}>
        <Card tone="mint" style={styles.privacy}>
          <Icon name="shield" color={colors.mintDark} />
          <View style={styles.block}>
            <Text variant="bodyStrong">{t("app.onboarding.privacyTitle")}</Text>
            <Text variant="small" color={colors.ink}>
              {t("app.onboarding.privacyBody")}
            </Text>
          </View>
        </Card>
      </FadeInView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  block: { gap: spacing.xs, flex: 1 },
  privacy: { flexDirection: "row", gap: spacing.md, alignItems: "flex-start" },
});
