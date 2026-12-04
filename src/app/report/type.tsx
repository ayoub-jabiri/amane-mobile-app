import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { OptionList } from "@/components/features/report/OptionList";
import { useReportDraft } from "@/components/features/report/ReportDraft";
import { ReportStep } from "@/components/features/report/ReportStep";
import { ErrorState, SkeletonList } from "@/components/ui";
import { useReportOptions } from "@/lib/api/hooks";

export default function ReportTypeStep() {
  const { t } = useTranslation();
  const { draft, update } = useReportDraft();
  const options = useReportOptions();

  return (
    <ReportStep
      step={2}
      title={t("app.report.typeTitle")}
      hint={t("mapReport.category.hint")}
      nextDisabled={!draft.category}
      onNext={() => router.push("/report/time")}
    >
      {options.isPending ? (
        <SkeletonList label={t("app.common.loading")} count={4} itemHeight={84} />
      ) : options.isError ? (
        <ErrorState onRetry={() => options.refetch()} />
      ) : (
        <OptionList
          label={t("mapReport.category.legend")}
          options={options.data.categories}
          value={draft.category}
          onChange={(category) => update({ category })}
        />
      )}
    </ReportStep>
  );
}
