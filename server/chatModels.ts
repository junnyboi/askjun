/**
 * Shared LLM fallback chain and request builder for both chat endpoints
 * (/api/chat/stream and tRPC chat.send).
 *
 * Parameter rules follow the live Forge proxy contract:
 * - OpenAI models use `max_completion_tokens` (never `max_tokens`) and omit
 *   `temperature`/`top_p` where unsupported (`gpt-6.1-sol`).
 * - Google Gemini models use `max_tokens` (never `max_completion_tokens`, which
 *   triggers `content: null` on the proxy) with headroom for low-effort reasoning.
 * - Each attempt enforces a response-header timeout so an upstream stall on the
 *   primary model cleanly fails over to the next model instead of hanging.
 */

export interface ChatTurn {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface ChatModelSpec {
  id: string;
  family: "openai" | "google";
  maxOutputTokens: number;
  reasoningEffort: "none" | "low";
  temperature?: number;
  /** Maximum milliseconds to wait for upstream HTTP response headers */
  connectTimeoutMs: number;
}

export const CHAT_MODEL_CHAIN: readonly ChatModelSpec[] = [
  {
    id: "gpt-6-luna",
    family: "openai",
    maxOutputTokens: 1024,
    reasoningEffort: "none",
    connectTimeoutMs: 6_000,
  },
  {
    id: "gpt-6.1-sol",
    family: "openai",
    maxOutputTokens: 1024,
    reasoningEffort: "low",
    connectTimeoutMs: 15_000,
  },
  {
    id: "gemini-3.8-flash",
    family: "google",
    maxOutputTokens: 2048,
    reasoningEffort: "low",
    temperature: 0.7,
    connectTimeoutMs: 20_000,
  },
] as const;

export function buildChatCompletionBody(
  spec: ChatModelSpec,
  messages: ChatTurn[],
  options: { stream: boolean }
): Record<string, unknown> {
  const body: Record<string, unknown> = {
    model: spec.id,
    messages,
    reasoning: { effort: spec.reasoningEffort },
  };

  if (spec.family === "openai") {
    body.max_completion_tokens = spec.maxOutputTokens;
  } else {
    body.max_tokens = spec.maxOutputTokens;
  }

  if (spec.temperature !== undefined) {
    body.temperature = spec.temperature;
  }

  if (options.stream) {
    body.stream = true;
  }

  return body;
}

export async function fetchWithModelFallback(
  llmUrl: string,
  apiKey: string,
  messages: ChatTurn[],
  options: { stream: boolean; logPrefix: string }
): Promise<{ response: globalThis.Response; model: string } | null> {
  for (const spec of CHAT_MODEL_CHAIN) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), spec.connectTimeoutMs);
    try {
      const r = await fetch(llmUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(buildChatCompletionBody(spec, messages, { stream: options.stream })),
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (r.ok && (!options.stream || r.body)) {
        console.log(`${options.logPrefix} Using model: ${spec.id}`);
        return { response: r, model: spec.id };
      }

      const errPreview = await r.text().catch(() => "");
      console.warn(
        `${options.logPrefix} Model ${spec.id} failed (${r.status}${errPreview ? `: ${errPreview.slice(0, 120)}` : ""}), trying next...`
      );
    } catch (err) {
      clearTimeout(timer);
      const reason = err instanceof Error ? err.message : String(err);
      console.warn(`${options.logPrefix} Model ${spec.id} error (${reason}), trying next...`);
    }
  }
  return null;
}
