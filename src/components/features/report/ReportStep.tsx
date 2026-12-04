import { router, useFocusEffect } from "expo-router";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { BackHandler, StyleSheet, View } from "react-native";
import { FadeInView } from "@/components/motion";
import { Button, Header, IconButton, ProgressSteps, Screen, Text } from "@/components/ui";
import { colors, spacing } from "@/theme";
import { useReportDraft } from "./ReportDraft";

export interface ReportStepProps {
  step: 1 | 2 | 3 | 4;
  title: string;
  hint?: string;
  children: ReactNode;
  nextLabel?: string;
  nextDisabled?: boolean;
  nextLoading?: boolean;
  onNext: () => void;
  /** Extra content above the buttons (e.g. a validation message). */
  footerNote?: ReactNode;
  scroll?: boolean;
}

/** Shared frame of every wizard step: progress, title, content, then Back / Next in the bottom bar. */
export function ReportStep({
  step,
  title,
  hint,
  children,
  nextLabel,
  nextDisabled,
  nextLoading,
  onNext,
  footerNote,
  scroll = true,
}: ReportStepProps) {
  const { t } = useTranslation();
  const { confirmCancel } = useReportDraft();
  const labels = t("app.report.steps", { returnObjects: true });

  // Android back on the first step would drop the whole wizard: ask first.
  useFocusEffect(() => {
    if (step !== 1) return;
    const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
      confirmCancel();
      return true;
    });
    return () => subscription.remove();
  });

  return (
    <Screen
      scroll={scroll}
      header={
        <Header
          title={t("mapReport.eyebrow")}
          back
          onBack={step === 1 ? confirmCancel : () => router.back()}
          end={<IconButton icon="close" label={t("mapReport.cancel")} variant="soft" onPress={confirmCancel} />}
        />
      }
      footer={
        <View style={styles.footer}>
          {footerNote}
          <View style={styles.buttons}>
            {step > 1 ? (
              <Button label={t("mapReport.back")} variant="secondary" icon="back" onPress={() => router.back()} style={styles.back} />
            ) : null}
            <Button
              label={nextLabel ?? t("mapReport.next")}
              icon={step === 4 ? "send" : "forward"}
              iconAfter={step !== 4}
              disabled={nextDisabled}
              loading={nextLoading}
              haptic={step === 4 ? "success" : "light"}
              onPress={onNext}
              style={styles.next}
            />
          </View>
        </View>
      }
    >
      <ProgressSteps current={step} labels={labels} />
      <FadeInView style={styles.head}>
        <Text variant="title" balanced accessibilityRole="header">
          {title}
        </Text>
        {hint ? <Text color={colors.muted}>{hint}</Text> : null}
      </FadeInView>
      {children}
    </Screen>
  );
}

const styles = StyleSheet.create({
  footer: { gap: spacing.sm },
  buttons: { flexDirection: "row", gap: spacing.sm },
  back: { flexShrink: 0 },
  next: { flex: 1 },
  head: { gap: spacing.xs },
});
