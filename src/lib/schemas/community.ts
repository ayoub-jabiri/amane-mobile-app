import { z } from "zod";

/*
 * Anonymous community space. Visitors have no account: the backend only keeps an HMAC of their IP,
 * so reactions and flags are scoped per visitor without ever storing who they are.
 * Ported from the web app (src/lib/schemas/community.ts), minus the proxy-only parts.
 */

export const communityCategories = ["experience", "advice", "healing", "question", "encouragement"] as const;
export const reactionTypes = ["heart", "strength", "hug"] as const;
export const communitySorts = ["recent", "popular"] as const;

export type CommunityCategory = (typeof communityCategories)[number];
export type ReactionType = (typeof reactionTypes)[number];
export type CommunitySort = (typeof communitySorts)[number];

/** Same limits as the backend (config/community.php). */
export const COMMUNITY_LIMITS = {
  alias: 40,
  title: 150,
  postMin: 10,
  postMax: 3000,
  commentMin: 2,
  commentMax: 1500,
  reason: 255,
  search: 100,
} as const;

export const communityCategorySchema = z.enum(communityCategories);
export const reactionTypeSchema = z.enum(reactionTypes);

export const reactionCountsSchema = z.object({ heart: z.number(), strength: z.number(), hug: z.number() });

export const communityPostSchema = z.object({
  id: z.number().int(),
  category: communityCategorySchema,
  title: z.string().nullable(),
  body: z.string(),
  author_alias: z.string().nullable(),
  status: z.string().optional(),
  created_at: z.string(),
  reactions_count: reactionCountsSchema,
  viewer_reactions: z.array(reactionTypeSchema),
  comments_count: z.number().int(),
});

const baseComment = z.object({
  id: z.number().int(),
  post_id: z.number().int(),
  parent_id: z.number().int().nullable(),
  author_alias: z.string().nullable(),
  body: z.string(),
  created_at: z.string(),
});

export const communityCommentSchema = baseComment;
export const communityThreadCommentSchema = baseComment.extend({ replies: z.array(baseComment) });
export const communityThreadSchema = communityPostSchema.extend({ comments: z.array(communityThreadCommentSchema) });

export const reactionStateSchema = z.object({ reactions_count: reactionCountsSchema, viewer_reactions: z.array(reactionTypeSchema) });
export const communityFlagResultSchema = z.object({ status: z.enum(["received", "already-flagged"]) });

/** One page of the feed, as the screens use it. */
export const communityFeedSchema = z.object({
  posts: z.array(communityPostSchema),
  page: z.number().int(),
  lastPage: z.number().int(),
  total: z.number().int(),
});

export type CommunityPost = z.infer<typeof communityPostSchema>;
export type CommunityComment = z.infer<typeof communityCommentSchema>;
export type CommunityThreadComment = z.infer<typeof communityThreadCommentSchema>;
export type CommunityThread = z.infer<typeof communityThreadSchema>;
export type CommunityFeed = z.infer<typeof communityFeedSchema>;
export type ReactionState = z.infer<typeof reactionStateSchema>;
export type CommunityFlagResult = z.infer<typeof communityFlagResultSchema>;

/* ------------------------------------ request bodies ------------------------------------ */

const optionalText = (max: number) =>
  z
    .string()
    .max(max)
    .nullish()
    .transform((value) => value?.trim() || undefined);

/** Checked before sending, so the backend only ever receives the fields it allows. */
export const communityPostBodySchema = z.object({
  category: communityCategorySchema,
  alias: optionalText(COMMUNITY_LIMITS.alias),
  title: optionalText(COMMUNITY_LIMITS.title),
  body: z.string().trim().min(COMMUNITY_LIMITS.postMin).max(COMMUNITY_LIMITS.postMax),
});

export const communityCommentBodySchema = z.object({
  body: z.string().trim().min(COMMUNITY_LIMITS.commentMin).max(COMMUNITY_LIMITS.commentMax),
  alias: optionalText(COMMUNITY_LIMITS.alias),
  parent_id: z.number().int().positive().nullish().transform((value) => value ?? undefined),
});

export const communityFlagBodySchema = z.object({
  type: z.enum(["post", "comment"]),
  id: z.number().int().positive(),
  reason: optionalText(COMMUNITY_LIMITS.reason),
});

export type CommunityPostBody = z.input<typeof communityPostBodySchema>;
export type CommunityCommentBody = z.input<typeof communityCommentBodySchema>;
