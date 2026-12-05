import { COMMUNITY_PAGE_SIZE } from "@/lib/constants";
import { communityCommentBodySchema, communityPostBodySchema, type CommunityFeed, type CommunityPost } from "@/lib/schemas/community";
import { ApiError } from "../errors";
import { createPost, feedQuery, getFeed, getThread, mergePosts, toggledState } from "./index";

const post = (id: number): CommunityPost => ({
  id,
  category: "advice",
  title: null,
  body: "A body long enough",
  author_alias: null,
  created_at: "2025-01-01T00:00:00Z",
  reactions_count: { heart: 0, strength: 0, hug: 0 },
  viewer_reactions: [],
  comments_count: 0,
});

const fetchMock = jest.fn();
const reply = (status: number, body: unknown) => ({
  ok: status >= 200 && status < 300,
  status,
  headers: { get: () => null },
  json: async () => body,
});

beforeEach(() => {
  fetchMock.mockReset();
  globalThis.fetch = fetchMock as unknown as typeof fetch;
});

describe("feedQuery", () => {
  it("only sends what differs from the defaults", () => {
    expect(feedQuery({ category: "all", sort: "recent", q: "  ", page: 1 })).toBe(`per_page=${COMMUNITY_PAGE_SIZE}`);
  });

  it("sends category, sort, trimmed search and page", () => {
    const params = new URLSearchParams(feedQuery({ category: "healing", sort: "popular", q: " help ", page: 3 }));
    expect(Object.fromEntries(params)).toEqual({
      category: "healing",
      sort: "popular",
      q: "help",
      per_page: String(COMMUNITY_PAGE_SIZE),
      page: "3",
    });
  });
});

describe("getFeed", () => {
  it("maps the page and skips malformed posts", async () => {
    fetchMock.mockResolvedValue(
      reply(200, {
        success: true,
        message: "",
        data: [post(1), { id: "broken" }, post(2)],
        meta: { current_page: 1, last_page: 4, per_page: 10, total: 31 },
      }),
    );
    const feed = await getFeed({ category: "all", sort: "recent", q: "", page: 1 });
    expect(feed.posts.map((item) => item.id)).toEqual([1, 2]);
    expect(feed).toMatchObject({ page: 1, lastPage: 4, total: 31 });
  });
});

describe("getThread", () => {
  it("returns null for a missing post", async () => {
    fetchMock.mockResolvedValue(reply(404, { message: "Not found" }));
    await expect(getThread(9)).resolves.toBeNull();
  });

  it("propagates other errors", async () => {
    fetchMock.mockResolvedValue(reply(503, { message: "down" }));
    await expect(getThread(9)).rejects.toMatchObject({ kind: "unavailable" });
  });
});

describe("createPost", () => {
  it("refuses a too-short body without calling the API", async () => {
    await expect(createPost({ category: "advice", body: "short" })).rejects.toBeInstanceOf(ApiError);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("request bodies", () => {
  it("drops empty optional fields and trims the body", () => {
    expect(communityPostBodySchema.parse({ category: "question", alias: "  ", title: "", body: "  Enough text here  " })).toEqual({
      category: "question",
      alias: undefined,
      title: undefined,
      body: "Enough text here",
    });
  });

  it("enforces the comment length", () => {
    expect(communityCommentBodySchema.safeParse({ body: "x" }).success).toBe(false);
    expect(communityCommentBodySchema.parse({ body: "ok", parent_id: null })).toEqual({ body: "ok", alias: undefined, parent_id: undefined });
  });
});

describe("toggledState", () => {
  const state = { reactions_count: { heart: 2, strength: 0, hug: 1 }, viewer_reactions: ["hug" as const] };

  it("adds a reaction", () => {
    expect(toggledState(state, "heart")).toEqual({ reactions_count: { heart: 3, strength: 0, hug: 1 }, viewer_reactions: ["hug", "heart"] });
  });

  it("removes a reaction and never goes below zero", () => {
    expect(toggledState(state, "hug")).toEqual({ reactions_count: { heart: 2, strength: 0, hug: 0 }, viewer_reactions: [] });
    expect(toggledState({ ...state, reactions_count: { heart: 0, strength: 0, hug: 0 } }, "hug").reactions_count.hug).toBe(0);
  });
});

describe("mergePosts", () => {
  it("keeps the first occurrence of a post across pages", () => {
    const page = (ids: number[]): CommunityFeed => ({ posts: ids.map(post), page: 1, lastPage: 2, total: 4 });
    expect(mergePosts([page([1, 2]), page([2, 3])]).map((item) => item.id)).toEqual([1, 2, 3]);
  });
});
