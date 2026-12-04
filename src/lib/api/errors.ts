/** What went wrong, independent of where the error was thrown. */
export type ApiErrorKind =
  | "invalid"
  | "rateLimited"
  | "unavailable"
  | "timeout"
  | "network"
  | "invalid-response"
  | "unknown";

/**
 * Status -> kind. A proxy 504 means the backend didn't answer in time, which the visitor sees as
 * "unavailable"; `timeout` is reserved for the browser giving up on the proxy itself.
 */
export function kindForStatus(status: number): ApiErrorKind {
  if (status === 400 || status === 422) return "invalid";
  if (status === 429) return "rateLimited";
  if (status === 503 || status === 504) return "unavailable";
  return "unknown";
}

/** The single error type thrown by the client data layer (`lib/api`). */
export class ApiError extends Error {
  readonly kind: ApiErrorKind;

  constructor(
    message: string,
    readonly status: number,
    /** Seconds from the `Retry-After` header (429/503), when the server sends one. */
    readonly retryAfter?: number,
    kind?: ApiErrorKind,
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = "ApiError";
    this.kind = kind ?? kindForStatus(status);
  }
}

/** `Retry-After` is either delay-seconds or an HTTP date. */
export function parseRetryAfter(value: string | null, now = Date.now()): number | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (/^\d+$/.test(trimmed)) return Number(trimmed);
  const date = Date.parse(trimmed);
  if (Number.isNaN(date)) return undefined;
  return Math.max(0, Math.ceil((date - now) / 1000));
}

// Checked by name: DOMException is not an Error subclass in every runtime.
export const isAbortError = (error: unknown) =>
  typeof error === "object" &&
  error !== null &&
  ((error as { name?: unknown }).name === "AbortError" || (error as { name?: unknown }).name === "TimeoutError");

/** Builds the error for a non-2xx response, using its `message` and `Retry-After` when present. */
export async function responseError(res: Response, fallback: string): Promise<ApiError> {
  let message = fallback;
  try {
    const body = (await res.json()) as { message?: unknown };
    if (typeof body.message === "string" && body.message) message = body.message;
  } catch {
    // Not JSON: keep the fallback.
  }
  return new ApiError(message, res.status, parseRetryAfter(res.headers.get("Retry-After")));
}

/**
 * Normalizes anything thrown around a request: fetch's `TypeError` is a network failure and an
 * abort/timeout signal a timeout. Callers rethrow aborts they started themselves before calling this.
 */
export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;
  if (isAbortError(error)) return new ApiError("The request timed out", 0, undefined, "timeout", { cause: error });
  if (error instanceof TypeError) return new ApiError("The network request failed", 0, undefined, "network", { cause: error });
  return new ApiError("Unexpected error", 0, undefined, "unknown", { cause: error });
}
