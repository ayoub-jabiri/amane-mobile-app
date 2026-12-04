import { Image } from "expo-image";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { LanguageChip } from "@/components/features/language/LanguageChip";
import { FadeInView, Stagger } from "@/components/motion";
import { Button, Card, Headline, Icon, Logo, Screen, Text, type IconName } from "@/components/ui";
import { colors, radius, spacing } from "@/theme";

const hero = require("../../assets/images/hero-women-courtyard.jpg");

export default function WelcomeScreen() {
  const { t } = useTranslation();
  const points: { icon: IconName; title: string; body: string }[] = [
    { icon: "lock", title: t("app.welcome.noAccountTitle"), body: t("app.welcome.noAccountBody") },
    { icon: "language", title: t("app.welcome.languageTitle"), body: t("app.welcome.languageBody") },
  ];

  return (
    <Screen
      footer={
        <Button
          label={t("app.welcome.start")}
          icon="arrowForward"
          iconAfter
          block
          onPress={() => router.push("/onboarding")}
        />
      }
    >
      <View style={styles.top}>
        <Logo height={44} />
        <LanguageChip />
      </View>
      <FadeInView>
        <Image
          source={hero}
          style={styles.hero}
          contentFit="cover"
          accessible
          accessibilityLabel={t("home.heroImageAlt")}
        />
      </FadeInView>
      <FadeInView delay={80} style={styles.texts}>
        <Text variant="eyebrow" color={colors.accent}>
          {t("app.welcome.eyebrow")}
        </Text>
        <Headline
          lines={t("app.welcome.titleLines", { returnObjects: true })}
          highlight={t("app.welcome.titleHighlight")}
        />
        <Text color={colors.muted}>{t("app.welcome.lead")}</Text>
      </FadeInView>
      <View style={styles.points}>
        <Stagger initialDelay={160}>
          {points.map((point) => (
            <Card key={point.title} style={styles.point}>
              <View style={styles.pointIcon}>
                <Icon name={point.icon} color={colors.navy} />
              </View>
              <View style={styles.pointText}>
                <Text variant="bodyStrong">{point.title}</Text>
                <Text variant="small" color={colors.muted}>
                  {point.body}
                </Text>
              </View>
            </Card>
          ))}
        </Stagger>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: spacing.md },
  hero: { width: "100%", aspectRatio: 16 / 9, borderRadius: radius.xl, backgroundColor: colors.navySoft },
  texts: { gap: spacing.sm },
  points: { gap: spacing.md },
  point: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  pointIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.navySoft,
  },
  pointText: { flex: 1, gap: spacing.xxs },
});
