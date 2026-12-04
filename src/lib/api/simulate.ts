import { MOCK_LATENCY_MS } from "@/lib/constants";

/** Waits like a request would, so the static data still exercises loading states. */
export const simulateLatency = (ms: number = MOCK_LATENCY_MS) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Keeps the items of an untrusted list that match `schema`; one bad entry never breaks the screen. */
export function validItems<T>(items: readonly unknown[], parse: (item: unknown) => { success: true; data: T } | { success: false }): T[] {
  return items.flatMap((item) => {
    const result = parse(item);
    return result.success ? [result.data] : [];
  });
}
