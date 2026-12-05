import { CHAT_HISTORY_MAX_TURNS, CHAT_MAX_LENGTH, VOICE_MAX_BYTES } from "@/lib/constants";
import { ApiError } from "../errors";
import { buildChatHistory, checkRecording, describeChatError, plainAnswer, validateChatMessage } from "./logic";

describe("validateChatMessage", () => {
  it("trims, and refuses empty or too long messages", () => {
    expect(validateChatMessage("  hello  ")).toEqual({ ok: true, message: "hello" });
    expect(validateChatMessage("   ")).toEqual({ ok: false, reason: "empty" });
    expect(validateChatMessage("a".repeat(CHAT_MAX_LENGTH + 1))).toEqual({ ok: false, reason: "tooLong" });
  });
});

describe("buildChatHistory", () => {
  it("keeps only the last non-empty turns", () => {
    const messages = Array.from({ length: CHAT_HISTORY_MAX_TURNS + 2 }, (_, i) => ({
      id: String(i),
      role: i % 2 ? ("assistant" as const) : ("user" as const),
      content: i === CHAT_HISTORY_MAX_TURNS + 1 ? "   " : `turn ${i}`,
    }));
    const history = buildChatHistory(messages);
    expect(history.length).toBeLessThanOrEqual(CHAT_HISTORY_MAX_TURNS);
    expect(history.every((turn) => turn.content.trim() !== "")).toBe(true);
    expect(history.at(-1)?.content).toBe(`turn ${CHAT_HISTORY_MAX_TURNS}`);
  });
});

describe("describeChatError", () => {
  it("maps rate limits to a cooldown", () => {
    const info = describeChatError(new ApiError("slow down", 429));
    expect(info.kind).toBe("rateLimited");
    expect(info.cooldown).toBeGreaterThan(0);
  });
});

describe("plainAnswer", () => {
  it("strips Markdown and keeps links as visible text", () => {
    expect(plainAnswer("## Title\n**Bold** see [Adala](https://adala.justice.gov.ma)\n- one")).toBe(
      "Title\nBold see Adala (https://adala.justice.gov.ma)\n• one",
    );
  });
});

describe("checkRecording", () => {
  it("refuses recordings too short or too large for the backend", () => {
    expect(checkRecording(400, 1000)).toBe("tooShort");
    expect(checkRecording(5000, 0)).toBe("tooShort");
    expect(checkRecording(5000, VOICE_MAX_BYTES + 1)).toBe("tooLarge");
  });

  it("accepts a normal recording, even when its size is unknown", () => {
    expect(checkRecording(5000, 40_000)).toBeNull();
    expect(checkRecording(5000, null)).toBeNull();
  });
});
