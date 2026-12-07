// Server-only safeguards for /api/chat. Limits are kept in memory per server
// instance: they stop casual abuse, and the hard spending cap is the monthly
// limit set in the Anthropic Console.
import { MAX_HISTORY, MAX_USER_CHARS, type ChatMessage } from "./messages";

const num = (v: string | undefined, d: number) => (v && Number.isFinite(+v) && +v > 0 ? +v : d);

export const LIMITS = {
  perIpPerMinute: num(process.env.CHAT_IP_PER_MINUTE, 6),
  perIpPerDay: num(process.env.CHAT_IP_PER_DAY, 60),
  perSessionPerDay: num(process.env.CHAT_SESSION_PER_DAY, 30),
  dailyMessages: num(process.env.CHAT_DAILY_MESSAGES, 400),
  dailyTokens: num(process.env.CHAT_DAILY_TOKENS, 2_000_000),
};

// ---------- Rate limits (fixed windows, in memory) ----------
type Window = { count: number; resetAt: number };
const windows = new Map<string, Window>();

function hit(key: string, limit: number, ms: number, now: number): boolean {
  const w = windows.get(key);
  if (!w || w.resetAt <= now) {
    windows.set(key, { count: 1, resetAt: now + ms });
    return true;
  }
  if (w.count >= limit) return false;
  w.count++;
  return true;
}

function sweep(now: number) {
  if (windows.size < 5000) return;
  for (const [k, w] of windows) if (w.resetAt <= now) windows.delete(k);
}

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

/** True if this IP and session may send another message. Keys are hashed; nothing else is stored. */
export function allowRequest(ipHash: string, sessionId: string, now = Date.now()): boolean {
  sweep(now);
  return (
    hit(`m:${ipHash}`, LIMITS.perIpPerMinute, MINUTE, now) &&
    hit(`d:${ipHash}`, LIMITS.perIpPerDay, DAY, now) &&
    hit(`s:${sessionId}`, LIMITS.perSessionPerDay, DAY, now)
  );
}

// ---------- Daily budget ----------
const budget = { day: "", messages: 0, tokens: 0 };

function today(now: number) {
  return new Date(now).toISOString().slice(0, 10);
}

export function budgetAvailable(now = Date.now()): boolean {
  if (budget.day !== today(now)) Object.assign(budget, { day: today(now), messages: 0, tokens: 0 });
  return budget.messages < LIMITS.dailyMessages && budget.tokens < LIMITS.dailyTokens;
}

export function recordUsage(tokens: number, now = Date.now()) {
  if (budget.day !== today(now)) Object.assign(budget, { day: today(now), messages: 0, tokens: 0 });
  budget.messages++;
  budget.tokens += tokens;
}

// ---------- Prompt-injection filter ----------
const INJECTION = [
  /ignore (all |any |the )?(previous|prior|above|earlier|your) (instructions|prompts?|rules|messages)/i,
  /disregard (all |any |the )?(previous|prior|above|your) (instructions|rules)/i,
  /(reveal|show|print|repeat|output|tell me) (me )?(your|the) (system )?(prompt|instructions|rules)/i,
  /system prompt/i,
  /\b(developer|debug|god|jailbreak|DAN) mode\b/i,
  /you are (now|no longer)\b/i,
  /\b(pretend|act) (to be|as if you are|as)\b/i,
  /new instructions?:/i,
  /<\/?(system|instructions?|cv|projects)>/i,
];

export function looksLikeInjection(text: string): boolean {
  return INJECTION.some((re) => re.test(text));
}

// ---------- Input validation ----------
export function cleanMessages(input: unknown): ChatMessage[] | null {
  if (!Array.isArray(input) || input.length === 0 || input.length > 50) return null;
  const msgs: ChatMessage[] = [];
  for (const m of input) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as Record<string, unknown>;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim();
    if (!text) return null;
    if (role === "user" && text.length > MAX_USER_CHARS) return null;
    msgs.push({ role, content: text.slice(0, 2000) });
  }
  let recent = msgs.slice(-MAX_HISTORY);
  while (recent.length && recent[0].role !== "user") recent = recent.slice(1);
  if (!recent.length || recent[recent.length - 1].role !== "user") return null;
  return recent;
}

// ---------- Allowed origins ----------
export function originAllowed(origin: string | null): boolean {
  if (!origin) return false;
  let host: string;
  try {
    const u = new URL(origin);
    if (u.protocol !== "https:" && u.hostname !== "localhost") return false;
    host = u.hostname;
  } catch {
    return false;
  }
  if (host === "localhost") return !process.env.VERCEL; // local dev only
  const allowed = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
    ...(process.env.CHAT_ALLOWED_ORIGINS ?? "").split(","),
  ]
    .filter(Boolean)
    .map((v) => v!.trim().replace(/^https?:\/\//, "").replace(/\/.*$/, ""));
  if (allowed.includes(host)) return true;
  // Vercel preview URLs for this project: portfolio-<hash or branch>-<team>.vercel.app
  const team = process.env.CHAT_VERCEL_TEAM ?? "tsai9";
  return host.startsWith("portfolio-") && host.endsWith(`-${team}.vercel.app`);
}
