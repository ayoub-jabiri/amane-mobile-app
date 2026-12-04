import { z } from "zod";
import { API_CLIENT_TIMEOUT_MS, API_URL } from "@/lib/constants";
import { localeConfig } from "@/lib/i18n";
import { envelope } from "@/lib/schemas/common";
import type { Locale } from "@/types";
import { ApiError, responseError, toApiError } from "./errors";

export * from "./errors";

export interface ApiRequestOptions<T extends z.ZodType> {
  /** Validates the envelope's `data`; a mismatch is an `invalid-response` error. */
  schema: T;
  method?: "GET" | "POST";
  /** Sent as JSON, or as multipart when it is `FormData` (the browser sets the boundary). */
  body?: unknown;
  /** Aborting it rejects with the original `AbortError` (not an `ApiError`). */
  signal?: AbortSignal;
  /** Only for endpoints that return translated content: adds `?locale=` and `Accept-Language`. */
  locale?: Locale;
}

const invalidResponse = (path: string, cause: unknown) =>
  new ApiError(`Invalid response from ${path}`, 502, undefined, "invalid-response", { cause });

/**
 * Calls the same-origin proxy and returns the validated `data` of its `{ success, message, data }`
 * envelope. Anonymous (no auth header, no cookies), aborted after API_CLIENT_TIMEOUT_MS.
 * Every failure is an `ApiError`, except an abort requested by the caller, which is rethrown as is.
 */
export async function apiRequest<T extends z.ZodType>(
  path: string,
  { schema, method = "GET", body, signal, locale }: ApiRequestOptions<T>,
): Promise<z.infer<T>> {
  const url = locale ? `${API_URL}${path}${path.includes("?") ? "&" : "?"}locale=${locale}` : API_URL + path;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), API_CLIENT_TIMEOUT_MS);
  const forwardAbort = () => controller.abort(signal?.reason);
  if (signal?.aborted) forwardAbort();
  signal?.addEventListener("abort", forwardAbort, { once: true });
  const isForm = typeof FormData !== "undefined" && body instanceof FormData;
  const isJson = body !== undefined && !isForm;

  try {
    const res = await fetch(url, {
      method,
      body: isForm ? (body as FormData) : isJson ? JSON.stringify(body) : undefined,
      credentials: "omit",
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        ...(isJson ? { "Content-Type": "application/json" } : {}),
        ...(locale ? { "Accept-Language": localeConfig[locale].htmlLang } : {}),
      },
    });
    if (!res.ok) throw await responseError(res, `Request to ${path} failed`);

    let json: unknown;
    try {
      json = await res.json();
    } catch (error) {
      throw invalidResponse(path, error);
    }
    const reply = envelope(z.unknown()).safeParse(json);
    if (!reply.success) throw invalidResponse(path, reply.error);
    if (!reply.data.success) {
      throw new ApiError(reply.data.message || `Request to ${path} failed`, res.status, undefined, "unknown");
    }
    const data = schema.safeParse(reply.data.data);
    if (!data.success) throw invalidResponse(path, data.error);
    return data.data;
  } catch (error) {
    if (signal?.aborted) throw error;
    throw toApiError(error);
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", forwardAbort);
  }
}
