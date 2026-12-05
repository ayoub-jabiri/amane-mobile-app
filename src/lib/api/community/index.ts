import { z } from "zod";
import { COMMUNITY_PAGE_SIZE } from "@/lib/constants";
import {
  COMMUNITY_LIMITS,
  communityCommentBodySchema,
  communityCommentSchema,
  communityFlagBodySchema,
  communityFlagResultSchema,
  communityPostBodySchema,
  communityPostSchema,
  communityThreadSchema,
  reactionStateSchema,
  type CommunityCategory,
  type CommunityComment,
  type CommunityCommentBody,
  type CommunityFeed,
  type CommunityFlagResult,
  type CommunityPost,
  type CommunityPostBody,
  type CommunitySort,
  type CommunityThread,
  type ReactionState,
  type ReactionType,
} from "@/lib/schemas/community";
import { apiRequest, apiRequestPage } from "../client";
import { endpoints } from "../endpoints";
import { ApiError } from "../errors";
import { validItems } from "../validate";

/*
 * Anonymous community space, called directly on the Laravel API (`/public/community/*`).
 * No account, token or cookie. Failures are `ApiError`s: `rateLimited` (429), `invalid` (422; a
 * message containing "contact-details" means a phone number or an email was found), `unavailable`
 * (503/504). A missing post is a 404.
 */

export interface FeedQuery {
  category: CommunityCategory | "all";
  sort: CommunitySort;
  q: string;
  page: number;
}

/** Query string of the feed: only what differs from the defaults, plus the page size. */
export function feedQuery({ category, sort, q, page }: FeedQuery): string {
  const params = new URLSearchParams();
  if (category !== "all") params.set("category", category);
  if (sort !== "recent") params.set("sort", sort);
  const search = q.trim().slice(0, COMMUNITY_LIMITS.search);
  if (search) params.set("q", search);
  params.set("per_page", String(COMMUNITY_PAGE_SIZE));
  if (page > 1) params.set("page", String(page));
  return params.toString();
}

export async function getFeed(query: FeedQuery, signal?: AbortSignal): Promise<CommunityFeed> {
  const { data, meta } = await apiRequestPage(`${endpoints.communityPosts}?${feedQuery(query)}`, {
    schema: z.array(z.unknown()),
    signal,
  });
  return {
    // One malformed post never hides the others.
    posts: validItems(data, (item) => communityPostSchema.safeParse(item)),
    page: meta.current_page,
    lastPage: meta.last_page,
    total: meta.total,
  };
}

/** The post with its comments and their replies; `null` when it doesn't exist (or isn't public). */
export async function getThread(id: number, signal?: AbortSignal): Promise<CommunityThread | null> {
  try {
    return await apiRequest(endpoints.communityPost(id), { schema: communityThreadSchema, signal });
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

/** Fails before any request with an `invalid` ApiError when the input breaks the backend's rules. */
function checked<T extends z.ZodType>(schema: T, input: unknown): z.infer<T> {
  const parsed = schema.safeParse(input);
  if (!parsed.success) throw new ApiError("The text could not be accepted", 422, undefined, "invalid");
  return parsed.data;
}

export async function createPost(input: CommunityPostBody): Promise<CommunityPost> {
  return apiRequest(endpoints.communityPosts, {
    method: "POST",
    body: checked(communityPostBodySchema, input),
    schema: communityPostSchema,
  });
}

export async function createComment(postId: number, input: CommunityCommentBody): Promise<CommunityComment> {
  return apiRequest(endpoints.communityComments(postId), {
    method: "POST",
    body: checked(communityCommentBodySchema, input),
    schema: communityCommentSchema,
  });
}

/** Adds the visitor's reaction, or removes it when it was already there. */
export function toggleReaction(postId: number, type: ReactionType): Promise<ReactionState> {
  return apiRequest(endpoints.communityReactions(postId), { method: "POST", body: { type }, schema: reactionStateSchema });
}

export async function flagContent(type: "post" | "comment", id: number, reason?: string): Promise<CommunityFlagResult> {
  return apiRequest(endpoints.communityFlag, {
    method: "POST",
    body: checked(communityFlagBodySchema, { type, id, reason }),
    schema: communityFlagResultSchema,
  });
}

/** The reaction state right after toggling `type`, before the server answers. */
export function toggledState(state: ReactionState, type: ReactionType): ReactionState {
  const active = state.viewer_reactions.includes(type);
  return {
    reactions_count: { ...state.reactions_count, [type]: Math.max(0, state.reactions_count[type] + (active ? -1 : 1)) },
    viewer_reactions: active ? state.viewer_reactions.filter((item) => item !== type) : [...state.viewer_reactions, type],
  };
}

/** The loaded pages as one list, skipping any post already seen on an earlier page. */
export function mergePosts(pages: readonly CommunityFeed[]): CommunityPost[] {
  const seen = new Set<number>();
  return pages.flatMap((page) =>
    page.posts.filter((post) => {
      if (seen.has(post.id)) return false;
      seen.add(post.id);
      return true;
    }),
  );
}
