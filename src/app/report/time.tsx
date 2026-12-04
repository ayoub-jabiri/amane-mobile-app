import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { OptionList } from "@/components/features/report/OptionList";
import { useReportDraft } from "@/components/features/report/ReportDraft";
import { ReportStep } from "@/components/features/report/ReportStep";
import { ErrorState, SkeletonList } from "@/components/ui";
import { useReportOptions } from "@/lib/api/hooks";

export default function ReportTimeStep() {
  const { t } = useTranslation();
  const { draft, update } = useReportDraft();
  const options = useReportOptions();

  return (
    <ReportStep
      step={3}
      title={t("app.report.timeTitle")}
      nextDisabled={!draft.period}
      onNext={() => router.push("/report/review")}
    >
      {options.isPending ? (
        <SkeletonList label={t("app.common.loading")} count={4} itemHeight={64} />
      ) : options.isError ? (
        <ErrorState onRetry={() => options.refetch()} />
      ) : (
        <OptionList
          label={t("mapReport.period.legend")}
          options={options.data.periods}
          value={draft.period}
          onChange={(period) => update({ period })}
        />
      )}
    </ReportStep>
  );
}
