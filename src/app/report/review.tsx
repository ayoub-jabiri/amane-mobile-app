import { router, type Href } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { useReportDraft } from "@/components/features/report/ReportDraft";
import { ReportStep } from "@/components/features/report/ReportStep";
import { Card, Checkbox, Chip, Icon, Text, type IconName } from "@/components/ui";
import { toApiError } from "@/lib/api/errors";
import { useReportOptions, useSubmitReport } from "@/lib/api/hooks";
import { colors, spacing } from "@/theme";

function SummaryRow({ icon, label, value, href }: { icon: IconName; label: string; value: string; href: Href }) {
  const { t } = useTranslation();
  return (
    <View style={styles.row}>
      <Icon name={icon} size={20} color={colors.navy} />
      <View style={styles.flex}>
        <Text variant="caption" color={colors.muted}>
          {label}
        </Text>
        <Text variant="bodyStrong">{value}</Text>
      </View>
      <Chip
        label={t("app.report.edit")}
        role="button"
        icon="edit"
        accessibilityHint={label}
        // `navigate` goes back to the step already in the stack instead of pushing a copy.
        onPress={() => router.navigate(href)}
      />
    </View>
  );
}

export default function ReportReviewStep() {
  const { t } = useTranslation();
  const { draft, update, reset } = useReportDraft();
  const options = useReportOptions();
  const submit = useSubmitReport();

  const category = options.data?.categories.find((item) => item.id === draft.category)?.label;
  const period = options.data?.periods.find((item) => item.id === draft.period)?.label;
  const complete = Boolean(draft.position && draft.category && draft.period);

  const errorMessage = (() => {
    if (!submit.error) return null;
    switch (toApiError(submit.error).kind) {
      case "invalid":
        return t("mapReport.invalid");
      case "rateLimited":
        return t("mapReport.rateLimited");
      case "unavailable":
        return t("mapReport.unavailable");
      default:
        return t("mapReport.submitError");
    }
  })();

  const send = () => {
    if (!draft.position || !draft.category || !draft.period || !draft.consent) return;
    submit.mutate(
      { position: draft.position, category: draft.category, period: draft.period, consent: true },
      {
        onSuccess: () => {
          // Nothing of the answers survives the submission.
          reset();
          router.replace("/report/done");
        },
      },
    );
  };

  return (
    <ReportStep
      step={4}
      title={t("app.report.reviewTitle")}
      nextLabel={submit.isPending ? t("mapReport.submitting") : t("mapReport.submit")}
      nextDisabled={!complete || !draft.consent}
      nextLoading={submit.isPending}
      onNext={send}
      footerNote={
        errorMessage ? (
          <Text variant="small" color={colors.danger} accessibilityLiveRegion="assertive">
            {errorMessage}
          </Text>
        ) : !draft.consent ? (
          <Text variant="caption" color={colors.muted}>
            {t("mapReport.consentRequired")}
          </Text>
        ) : null
      }
    >
      <Card style={styles.summary}>
        <Text variant="smallStrong" color={colors.muted}>
          {t("mapReport.consent.summaryTitle")}
        </Text>
        <SummaryRow
          icon="pin"
          label={t("app.report.place")}
          value={draft.placeLabel ?? t("mapReport.consent.notSpecified")}
          href="/report"
        />
        <SummaryRow
          icon="category"
          label={t("app.report.type")}
          value={category ?? t("mapReport.consent.notSpecified")}
          href="/report/type"
        />
        <SummaryRow
          icon="clock"
          label={t("app.report.time")}
          value={period ?? t("mapReport.consent.notSpecified")}
          href="/report/time"
        />
      </Card>

      <Card tone="mint" style={styles.points}>
        {t("mapReport.consent.points", { returnObjects: true }).map((point) => (
          <View key={point} style={styles.point}>
            <Icon name="shield" size={18} color={colors.mintDark} />
            <Text variant="small" style={styles.flex}>
              {point}
            </Text>
          </View>
        ))}
      </Card>

      <Card style={styles.neverAsk}>
        <Text variant="smallStrong">{t("mapReport.neverAskTitle")}</Text>
        {t("mapReport.neverAsk", { returnObjects: true }).map((item) => (
          <View key={item} style={styles.point}>
            <Icon name="hidden" size={16} color={colors.muted} />
            <Text variant="small" color={colors.muted} style={styles.flex}>
              {item}
            </Text>
          </View>
        ))}
      </Card>

      <Checkbox
        checked={draft.consent}
        onChange={(consent) => update({ consent })}
        label={t("mapReport.consent.checkbox")}
      />
    </ReportStep>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  summary: { gap: spacing.md },
  row: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  points: { gap: spacing.sm },
  neverAsk: { gap: spacing.sm },
  point: { flexDirection: "row", gap: spacing.sm, alignItems: "flex-start" },
});
