import { router, useGlobalSearchParams, useNavigation } from "expo-router";
import { createContext, use, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Alert } from "react-native";
import { isInsideMorocco } from "@/lib/geo/morocco";
import { snapToCell } from "@/lib/geo/snapToCell";
import type { HarassmentCategoryId, HarassmentPeriodId, SnappedPosition } from "@/types";

export interface ReportDraft {
  /** Already snapped to its ~150 m cell: the exact point is never kept. */
  position: SnappedPosition | null;
  /** What the person picked, shown back to her ("Maarif, Casablanca"). */
  placeLabel: string | null;
  category: HarassmentCategoryId | null;
  period: HarassmentPeriodId | null;
  consent: boolean;
}

const empty: ReportDraft = { position: null, placeLabel: null, category: null, period: null, consent: false };

/** "Report here" on the map opens the wizard with that (already public) cell centre and its label. */
function draftFromParams(params: { lat?: string; lng?: string; label?: string }): ReportDraft {
  const lat = Number(params.lat);
  const lng = Number(params.lng);
  if (!params.lat || !params.lng || !Number.isFinite(lat) || !Number.isFinite(lng) || !isInsideMorocco(lat, lng)) {
    return empty;
  }
  return { ...empty, position: snapToCell(lat, lng), placeLabel: params.label || null };
}

interface ReportDraftValue {
  draft: ReportDraft;
  update: (patch: Partial<ReportDraft>) => void;
  reset: () => void;
  /** Leaves the wizard (the whole `report` stack). */
  exit: () => void;
  /** Asks before leaving, since leaving erases the answers. */
  confirmCancel: () => void;
}

const ReportDraftContext = createContext<ReportDraftValue | null>(null);

/** The answers live in memory only, for as long as the wizard is open; nothing is persisted. */
export function ReportDraftProvider({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  // In a layout, this is the root stack's navigation for the `report` route.
  const navigation = useNavigation();
  const params = useGlobalSearchParams<{ lat?: string; lng?: string; label?: string }>();
  const [draft, setDraft] = useState<ReportDraft>(() => draftFromParams(params));

  const reset = () => setDraft(empty);
  const exit = () => {
    if (navigation.canGoBack()) navigation.goBack();
    else router.replace("/");
  };
  const confirmCancel = () =>
    Alert.alert(t("app.report.cancelTitle"), t("app.report.cancelBody"), [
      { text: t("app.report.cancelKeep"), style: "cancel" },
      {
        text: t("app.report.cancelConfirm"),
        style: "destructive",
        onPress: () => {
          reset();
          exit();
        },
      },
    ]);

  return (
    <ReportDraftContext
      value={{ draft, update: (patch) => setDraft((current) => ({ ...current, ...patch })), reset, exit, confirmCancel }}
    >
      {children}
    </ReportDraftContext>
  );
}

export function useReportDraft() {
  const value = use(ReportDraftContext);
  if (!value) throw new Error("useReportDraft must be used inside the report layout");
  return value;
}
