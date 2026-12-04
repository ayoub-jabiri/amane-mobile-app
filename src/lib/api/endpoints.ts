/**
 * Paths of the Amane Laravel API, relative to `API_URL` (`{APP_URL}/api/v1`). See the backend's
 * API_DOCS.md: "Chat" and "Public harassment map" / "Public centers".
 */
export const endpoints = {
  chat: "/chat",
  transcribe: "/chat/transcribe",
  cells: "/public/harassment/cells",
  reports: "/public/harassment/reports",
  flagCell: (cellId: string) => `/public/harassment/cells/${encodeURIComponent(cellId)}/flag`,
  centers: "/public/centers",
} as const;
