import { z } from "zod";
import { API_URL } from "@/lib/constants";
import { apiRequest, apiRequestPage } from "./client";
import { ApiError } from "./errors";

function reply(status: number, body: unknown, headers: Record<string, string> = {}) {
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: { get: (name: string) => headers[name] ?? null },
    json: async () => body,
  };
}

const fetchMock = jest.fn();

beforeEach(() => {
  fetchMock.mockReset();
  globalThis.fetch = fetchMock as unknown as typeof fetch;
});

describe("apiRequest", () => {
  it("returns the validated data of the envelope, without credentials", async () => {
    fetchMock.mockResolvedValue(reply(200, { success: true, message: "", data: { answer: "ok" } }));
    await expect(apiRequest("/chat", { schema: z.object({ answer: z.string() }) })).resolves.toEqual({ answer: "ok" });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${API_URL}/chat`);
    expect(init.credentials).toBe("omit");
    expect(init.headers.Authorization).toBeUndefined();
  });

  it("sends JSON bodies with a content type", async () => {
    fetchMock.mockResolvedValue(reply(201, { success: true, message: "", data: null }));
    await apiRequest("/x", { method: "POST", body: { a: 1 }, schema: z.null() });
    const [, init] = fetchMock.mock.calls[0];
    expect(init.body).toBe('{"a":1}');
    expect(init.headers["Content-Type"]).toBe("application/json");
  });

  it("turns a 422 into an invalid ApiError with the backend message", async () => {
    fetchMock.mockResolvedValue(reply(422, { message: "contact-details found", errors: {} }));
    const error = await apiRequest("/x", { schema: z.unknown() }).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 422, kind: "invalid", message: "contact-details found" });
  });

  it("reads Retry-After on a 429", async () => {
    fetchMock.mockResolvedValue(reply(429, { message: "slow down" }, { "Retry-After": "30" }));
    await expect(apiRequest("/x", { schema: z.unknown() })).rejects.toMatchObject({ kind: "rateLimited", retryAfter: 30 });
  });

  it("rejects data that doesn't match the schema", async () => {
    fetchMock.mockResolvedValue(reply(200, { success: true, message: "", data: { answer: 3 } }));
    await expect(apiRequest("/x", { schema: z.object({ answer: z.string() }) })).rejects.toMatchObject({ kind: "invalid-response" });
  });

  it("maps a fetch TypeError to a network error", async () => {
    fetchMock.mockRejectedValue(new TypeError("Network request failed"));
    await expect(apiRequest("/x", { schema: z.unknown() })).rejects.toMatchObject({ kind: "network" });
  });

  it("rethrows the caller's abort as is", async () => {
    const controller = new AbortController();
    fetchMock.mockImplementation(
      (_url: string, init: RequestInit) =>
        new Promise((_resolve, reject) => {
          init.signal?.addEventListener("abort", () => reject(Object.assign(new Error("aborted"), { name: "AbortError" })));
        }),
    );
    const pending = apiRequest("/x", { schema: z.unknown(), signal: controller.signal });
    controller.abort();
    const error = await pending.catch((e: unknown) => e);
    expect(error).not.toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ name: "AbortError" });
  });

  it("times out as a timeout ApiError", async () => {
    jest.useFakeTimers();
    try {
      fetchMock.mockImplementation(
        (_url: string, init: RequestInit) =>
          new Promise((_resolve, reject) => {
            init.signal?.addEventListener("abort", () => reject(Object.assign(new Error("aborted"), { name: "AbortError" })));
          }),
      );
      const pending = apiRequest("/x", { schema: z.unknown() });
      jest.runAllTimers();
      await expect(pending).rejects.toMatchObject({ kind: "timeout" });
    } finally {
      jest.useRealTimers();
    }
  });
});

describe("apiRequestPage", () => {
  it("returns data with its pagination meta", async () => {
    const meta = { current_page: 2, last_page: 3, per_page: 10, total: 25 };
    fetchMock.mockResolvedValue(reply(200, { success: true, message: "", data: [1, 2], meta }));
    await expect(apiRequestPage("/list", { schema: z.array(z.number()) })).resolves.toEqual({ data: [1, 2], meta });
  });

  it("rejects a page without meta", async () => {
    fetchMock.mockResolvedValue(reply(200, { success: true, message: "", data: [] }));
    await expect(apiRequestPage("/list", { schema: z.array(z.number()) })).rejects.toMatchObject({ kind: "invalid-response" });
  });
});
