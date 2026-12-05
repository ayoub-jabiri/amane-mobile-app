import { useInfiniteQuery, useMutation, useQuery, useQueryClient, type InfiniteData, type QueryClient } from "@tanstack/react-query";
import { usePreferences } from "@/providers/PreferencesProvider";
import type { CommunityCommentBody, CommunityFeed, CommunityPostBody, CommunityThread, ReactionState, ReactionType } from "@/lib/schemas/community";
import type { HarassmentFilters, HarassmentReportInput } from "@/types";
import { sendMessage, transcribe, type SendMessageOptions, type VoiceClip } from "../chat";
import {
  createComment,
  createPost,
  flagContent,
  getFeed,
  getThread,
  type FeedQuery,
} from "../community";
import { getPathwaySteps, getRightTopics, getSources, getViolenceType, getViolenceTypes } from "../content";
import { toApiError } from "../errors";
import { toggleReaction } from "../community";
import {
  flagCell,
  getCategories,
  getCities,
  getGuidanceLinks,
  getMapClusters,
  getPeriods,
  submitReport,
} from "../harassment";
import { ALL_FILTERS } from "../harassment/logic";
import { serviceCities, getServices } from "../services";

/*
 * The only way screens read data. Query keys include the locale whenever the service returns
 * translated content.
 */

const STATIC = { staleTime: Infinity } as const;
const MAX_RETRIES = 2;

/**
 * Queries retry only what may pass on a second try (no connection, timeout, 503): a 4xx answer
 * would be the same again, and retrying a 429 only makes the wait longer.
 */
export function shouldRetry(failureCount: number, error: unknown): boolean {
  if (failureCount >= MAX_RETRIES) return false;
  const { kind } = toApiError(error);
  return kind === "network" || kind === "timeout" || kind === "unavailable";
}

export function useMapClusters(filters: HarassmentFilters = ALL_FILTERS) {
  const { locale } = usePreferences();
  return useQuery({
    queryKey: ["map-clusters", filters.category, filters.period, locale],
    queryFn: ({ signal }) => getMapClusters(filters, { locale, signal }),
    staleTime: 60 * 1000,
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

export function useFlagCell() {
  return useMutation({ mutationFn: (cellId: string) => flagCell(cellId) });
}

export function useServices() {
  const { locale } = usePreferences();
  return useQuery({
    queryKey: ["services", locale],
    queryFn: async ({ signal }) => {
      const services = await getServices(locale, signal);
      return { services, cities: serviceCities(services, locale) };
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
    mutationFn: ({ audio, signal }: { audio: VoiceClip; signal?: AbortSignal }) => transcribe(audio, { locale, signal }),
  });
}

/* ------------------------------------- community ------------------------------------- */

export type FeedFilters = Omit<FeedQuery, "page">;

const communityKeys = {
  all: ["community"] as const,
  feeds: ["community", "feed"] as const,
  feed: (filters: FeedFilters) => ["community", "feed", filters.category, filters.sort, filters.q.trim()] as const,
  thread: (id: number) => ["community", "thread", id] as const,
};

/** Posts are moderated and change often: always fresh on screen, never kept long. */
const COMMUNITY = { staleTime: 30 * 1000, gcTime: 5 * 60 * 1000 } as const;

export function useCommunityFeed(filters: FeedFilters) {
  return useInfiniteQuery({
    queryKey: communityKeys.feed(filters),
    queryFn: ({ pageParam, signal }) => getFeed({ ...filters, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: (last: CommunityFeed) => (last.page < last.lastPage ? last.page + 1 : undefined),
    ...COMMUNITY,
  });
}

export function useCommunityThread(id: number) {
  return useQuery({
    queryKey: communityKeys.thread(id),
    queryFn: ({ signal }) => getThread(id, signal),
    enabled: Number.isInteger(id) && id > 0,
    ...COMMUNITY,
  });
}

export function useCreatePost() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (input: CommunityPostBody) => createPost(input),
    onSuccess: (post) => {
      if (post.status !== "pending") void client.invalidateQueries({ queryKey: communityKeys.feeds });
    },
  });
}

export function useCreateComment(postId: number) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (input: CommunityCommentBody) => createComment(postId, input),
    onSuccess: () => {
      void client.invalidateQueries({ queryKey: communityKeys.thread(postId) });
      void client.invalidateQueries({ queryKey: communityKeys.feeds });
    },
  });
}

/** Writes a post's reaction state into every cached feed page and its thread. */
export function storeReactionState(client: QueryClient, postId: number, state: ReactionState) {
  client.setQueriesData<InfiniteData<CommunityFeed>>({ queryKey: communityKeys.feeds }, (data) =>
    data
      ? {
          ...data,
          pages: data.pages.map((page) => ({
            ...page,
            posts: page.posts.map((post) => (post.id === postId ? { ...post, ...state } : post)),
          })),
        }
      : data,
  );
  client.setQueryData<CommunityThread | null>(communityKeys.thread(postId), (thread) =>
    thread ? { ...thread, ...state } : thread,
  );
}

/** The toggle itself; the optimistic display and its rollback live in `ReactionBar`. */
export function useToggleReaction(postId: number) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (type: ReactionType) => toggleReaction(postId, type),
    onSuccess: (state) => storeReactionState(client, postId, state),
  });
}

export function useFlagContent() {
  return useMutation({
    mutationFn: ({ type, id, reason }: { type: "post" | "comment"; id: number; reason?: string }) =>
      flagContent(type, id, reason),
  });
}
