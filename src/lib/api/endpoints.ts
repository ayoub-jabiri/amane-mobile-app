/**
 * Paths of the Amane Laravel API, relative to `API_URL` (`{APP_URL}/api/v1`). All routes are
 * anonymous. See the backend's routes/api.php and API_DOCS.md.
 */
const id = (value: number) => encodeURIComponent(String(value));

export const endpoints = {
  chat: "/chat",
  transcribe: "/chat/transcribe",
  cells: "/public/harassment/cells",
  reports: "/public/harassment/reports",
  flagCell: (cellId: string) => `/public/harassment/cells/${encodeURIComponent(cellId)}/flag`,
  centers: "/public/centers",
  communityPosts: "/public/community/posts",
  communityPost: (postId: number) => `/public/community/posts/${id(postId)}`,
  communityComments: (postId: number) => `/public/community/posts/${id(postId)}/comments`,
  communityReactions: (postId: number) => `/public/community/posts/${id(postId)}/reactions`,
  communityFlag: "/public/community/flag",
} as const;
