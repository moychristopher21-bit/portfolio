import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import Anthropic from "@anthropic-ai/sdk";
import {
  allowRequest,
  budgetAvailable,
  cleanMessages,
  looksLikeInjection,
  originAllowed,
  recordUsage,
} from "@/lib/chat/guard";
import {
  BUDGET_REPLY,
  ERROR_REPLY,
  OFF_TOPIC_REPLY,
  RATE_LIMIT_REPLY,
  UNKNOWN_REPLY,
} from "@/lib/chat/messages";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const MODEL = process.env.ANTHROPIC_MODEL || "claude-haiku-5-5";
const MAX_OUTPUT_TOKENS = 400;

let systemPrompt: string | null = null;

/** The system prompt from content/, with the CV and projects inserted. Read once per instance. */
function getSystemPrompt(): string {
  if (systemPrompt) return systemPrompt;
  const read = (f: string) => fs.readFileSync(path.join(process.cwd(), "content", f), "utf8");
  const template = read("ask-chris-system-prompt.md");
  const body = template.slice(template.indexOf("\n---\n") + 5).trim();
  systemPrompt = body.replace("{{CV}}", read("cv.md")).replace("{{PROJECTS}}", read("projects.md"));
  return systemPrompt;
}

let client: Anthropic | null = null;

function text(body: string, status = 200, origin?: string | null) {
  return new Response(body, { status, headers: corsHeaders(origin) });
}

function corsHeaders(origin?: string | null): HeadersInit {
  const h: Record<string, string> = {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    Vary: "Origin",
  };
  if (origin) {
    h["Access-Control-Allow-Origin"] = origin;
    h["Access-Control-Allow-Methods"] = "POST, OPTIONS";
    h["Access-Control-Allow-Headers"] = "Content-Type, X-Chat-Session";
  }
  return h;
}

export function OPTIONS(req: Request) {
  const origin = req.headers.get("origin");
  if (!originAllowed(origin)) return new Response(null, { status: 403 });
  return new Response(null, { status: 204, headers: corsHeaders(origin) });
}

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (!originAllowed(origin)) return text("Forbidden", 403);

  // Hash the IP so the raw address is never stored, even in memory.
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  const ipHash = createHash("sha256").update(ip).digest("hex").slice(0, 16);
  const session = (req.headers.get("x-chat-session") ?? "").replace(/[^a-zA-Z0-9-]/g, "").slice(0, 64) || ipHash;

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return text("Bad request", 400, origin);
  }
  const messages = cleanMessages((payload as { messages?: unknown })?.messages);
  if (!messages) return text("Bad request", 400, origin);

  if (!allowRequest(ipHash, session)) return text(RATE_LIMIT_REPLY, 429, origin);
  if (!budgetAvailable()) return text(BUDGET_REPLY, 200, origin);

  const last = messages[messages.length - 1].content;
  if (looksLikeInjection(last)) return text(OFF_TOPIC_REPLY, 200, origin);

  if (!process.env.ANTHROPIC_API_KEY) return text(BUDGET_REPLY, 200, origin);
  client ??= new Anthropic({ maxRetries: 1, timeout: 25_000 });

  const stream = client.messages.stream({
    model: MODEL,
    max_tokens: MAX_OUTPUT_TOKENS,
    thinking: { type: "disabled" },
    output_config: { effort: "low" },
    system: [{ type: "text", text: getSystemPrompt(), cache_control: { type: "ephemeral" } }],
    messages,
  });

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sent = false;
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            sent = true;
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await stream.finalMessage();
        const u = final.usage;
        recordUsage(
          u.input_tokens + u.output_tokens + (u.cache_creation_input_tokens ?? 0) + (u.cache_read_input_tokens ?? 0) / 10,
        );
        if (final.stop_reason === "refusal" && !sent) controller.enqueue(encoder.encode(UNKNOWN_REPLY));
      } catch (error) {
        // Log only the error type and status, never message contents or IPs.
        const status = error instanceof Anthropic.APIError ? error.status : undefined;
        console.error("chat_error", error instanceof Error ? error.name : "unknown", status ?? "");
        if (!sent) {
          const reply = error instanceof Anthropic.RateLimitError ? BUDGET_REPLY : ERROR_REPLY;
          controller.enqueue(encoder.encode(reply));
        }
      } finally {
        controller.close();
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(body, { headers: corsHeaders(origin) });
}
