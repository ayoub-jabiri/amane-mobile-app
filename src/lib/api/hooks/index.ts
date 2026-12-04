import { useMutation, useQuery } from "@tanstack/react-query";
import { usePreferences } from "@/providers/PreferencesProvider";
import type { HarassmentReportInput } from "@/types";
import { getPathwaySteps, getRightTopics, getSources, getViolenceType, getViolenceTypes } from "../content";
import { sendMessage, transcribe, type SendMessageOptions, type VoiceClip } from "../chat";
import {
  getCategories,
  getCities,
  getGuidanceLinks,
  getMapClusters,
  getPeriods,
  submitReport,
  type MapPeriod,
} from "../harassment";
import { getServiceCities, getServices } from "../services";

/*
 * The only way screens read data. Query keys always include the locale, because every service
 * returns translated content.
 */

const STATIC = { staleTime: Infinity } as const;

export function useMapClusters(period: MapPeriod = "all") {
  const { locale } = usePreferences();
  return useQuery({
    queryKey: ["map-clusters", period, locale],
    queryFn: ({ signal }) => getMapClusters({ period, locale, signal }),
    staleTime: 5 * 60 * 1000,
  });
}

export function useReportOptions() {
  const { locale } = usePreferences();
  return useQuery({
    queryKey: ["report-options", locale],
    queryFn: async () => {
      const [categories, periods, cities] = await Promise.all([
        getCategories(locale),
        getPeriods(locale),
        getCities(locale),
      ]);
      return { categories, periods, cities };
    },
    ...STATIC,
  });
}

export function useGuidanceLinks() {
  const { locale } = usePreferences();
  return useQuery({ queryKey: ["guidance", locale], queryFn: () => getGuidanceLinks(locale), ...STATIC });
}

export function useSubmitReport() {
  return useMutation({ mutationFn: (input: HarassmentReportInput) => submitReport(input) });
}

export function useServices() {
  const { locale } = usePreferences();
  return useQuery({
    queryKey: ["services", locale],
    queryFn: async ({ signal }) => {
      const [services, cities] = await Promise.all([getServices(locale, signal), getServiceCities(locale)]);
      return { services, cities };
    },
    staleTime: 30 * 60 * 1000,
  });
}

export function useViolenceTypes() {
  const { locale } = usePreferences();
  return useQuery({ queryKey: ["violence", locale], queryFn: () => getViolenceTypes(locale), ...STATIC });
}

export function useViolenceType(slug: string) {
  const { locale } = usePreferences();
  return useQuery({ queryKey: ["violence", locale, slug], queryFn: () => getViolenceType(slug, locale), ...STATIC });
}

export function useRightTopics() {
  const { locale } = usePreferences();
  return useQuery({ queryKey: ["rights", locale], queryFn: () => getRightTopics(locale), ...STATIC });
}

export function usePathway() {
  const { locale } = usePreferences();
  return useQuery({ queryKey: ["pathway", locale], queryFn: () => getPathwaySteps(locale), ...STATIC });
}

export function useSources() {
  const { locale } = usePreferences();
  return useQuery({ queryKey: ["sources", locale], queryFn: () => getSources(locale), ...STATIC });
}

export function useSendMessage() {
  const { locale } = usePreferences();
  return useMutation({
    mutationFn: ({ message, ...options }: SendMessageOptions & { message: string }) =>
      sendMessage(message, locale, options),
  });
}

export function useTranscribe() {
  const { locale } = usePreferences();
  return useMutation({
    mutationFn: ({ audio, signal }: { audio: VoiceClip | null; signal?: AbortSignal }) =>
      transcribe(audio, { locale, signal }),
  });
}
