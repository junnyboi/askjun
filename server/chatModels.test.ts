import { describe, expect, it } from "vitest";
import { buildChatCompletionBody, CHAT_MODEL_CHAIN } from "./chatModels";

describe("chatModels", () => {
  it("uses the active catalog fallback chain gpt-6-luna -> gpt-6.1-sol -> gemini-3.8-flash", () => {
    expect(CHAT_MODEL_CHAIN.map(m => m.id)).toEqual([
      "gpt-6-luna",
      "gpt-6.1-sol",
      "gemini-3.8-flash",
    ]);
  });

  it("builds OpenAI requests with max_completion_tokens and without unsupported temperature on gpt-6.1-sol", () => {
    const luna = buildChatCompletionBody(
      CHAT_MODEL_CHAIN[0],
      [{ role: "user", content: "hi" }],
      { stream: true }
    );
    expect(luna.model).toBe("gpt-6-luna");
    expect(luna.max_completion_tokens).toBe(1024);
    expect(luna.max_tokens).toBeUndefined();
    expect(luna.reasoning).toEqual({ effort: "none" });
    expect(luna.stream).toBe(true);

    const sol = buildChatCompletionBody(
      CHAT_MODEL_CHAIN[1],
      [{ role: "user", content: "hi" }],
      { stream: false }
    );
    expect(sol.model).toBe("gpt-6.1-sol");
    expect(sol.max_completion_tokens).toBe(1024);
    expect(sol.temperature).toBeUndefined();
    expect(sol.reasoning).toEqual({ effort: "low" });
    expect(sol.stream).toBeUndefined();
  });

  it("builds Gemini fallback requests with max_tokens instead of max_completion_tokens", () => {
    const gemini = buildChatCompletionBody(
      CHAT_MODEL_CHAIN[2],
      [{ role: "user", content: "hi" }],
      { stream: true }
    );
    expect(gemini.model).toBe("gemini-3.8-flash");
    expect(gemini.max_tokens).toBe(2048);
    expect(gemini.max_completion_tokens).toBeUndefined();
    expect(gemini.reasoning).toEqual({ effort: "low" });
    expect(gemini.temperature).toBe(0.7);
  });
});
