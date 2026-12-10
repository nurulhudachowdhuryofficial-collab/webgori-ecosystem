import crypto from "crypto";
import type { NextRequest } from "next/server";

/**
 * Webgori security helpers.
 *
 * - Session secret is NEVER a hard-coded public string in production. It comes from
 *   WEBGORI_AUTH_SECRET, or is derived (HMAC) from a server-only secret that already
 *   exists in Vercel (SUPABASE_SERVICE_ROLE_KEY / GEMINI_API_KEY). Both are private.
 * - Lightweight per-instance rate limiter for public endpoints (anti-spam / anti-quota-burn).
 * - SSRF-safe URL validation with manual redirect following.
 */

let cachedSecret: string | null = null;

export function getAuthSecret(): string {
  if (cachedSecret) return cachedSecret;
  const explicit = (process.env.WEBGORI_AUTH_SECRET || "").trim();
  if (explicit.length >= 24) {
    cachedSecret = explicit;
    return cachedSecret;
  }
  const serverOnlySeed = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.GEMINI_API_KEY ||
    ""
  ).trim();
  if (serverOnlySeed.length >= 16) {
    cachedSecret = crypto
      .createHmac("sha256", serverOnlySeed)
      .update("webgori-session-secret-v2")
      .digest("hex");
    return cachedSecret;
  }
  if (process.env.NODE_ENV === "production" || process.env.VERCEL) {
    // No server secret configured: use a random per-instance secret.
    // Sessions will reset on redeploy, but tokens can never be forged.
    cachedSecret = crypto.randomBytes(48).toString("hex");
    return cachedSecret;
  }
  cachedSecret = "webgori-local-development-only-secret";
  return cachedSecret;
}

export function getClientIp(req: NextRequest | Request): string {
  const h = req.headers;
  return (
    h.get("x-real-ip") ||
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "0.0.0.0"
  );
}

declare global {
  // eslint-disable-next-line no-var
  var __webgoriRateBuckets: Map<string, { count: number; resetAt: number }> | undefined;
}

/** Returns true if the request is allowed, false if the limit is exceeded. */
export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  if (!global.__webgoriRateBuckets) global.__webgoriRateBuckets = new Map();
  const buckets = global.__webgoriRateBuckets;
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    if (buckets.size > 5000) {
      for (const [k, v] of buckets) if (v.resetAt < now) buckets.delete(k);
    }
    return true;
  }
  bucket.count += 1;
  return bucket.count <= limit;
}

function isPrivateHost(host: string): boolean {
  const h = host.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    h === "localhost" ||
    h.endsWith(".localhost") ||
    h.endsWith(".local") ||
    h.endsWith(".internal") ||
    h === "metadata.google.internal"
  ) {
    return true;
  }
  // IPv6 loopback / link-local / unique-local
  if (h === "::1" || h === "::" || h.startsWith("fe80:") || h.startsWith("fc") || h.startsWith("fd")) {
    return h.includes(":");
  }
  // Pure numeric (decimal/hex/octal-encoded) hosts are rejected outright
  if (/^(0x[0-9a-f]+|\d+)$/i.test(h)) return true;
  const m = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (m) {
    const [a, b] = [Number(m[1]), Number(m[2])];
    if (a === 10 || a === 127 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
  }
  return false;
}

export function isSafePublicUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    if (parsed.username || parsed.password) return null;
    if (isPrivateHost(parsed.hostname)) return null;
    if (parsed.port && !["80", "443", ""].includes(parsed.port)) return null;
    return parsed;
  } catch {
    return null;
  }
}

/** fetch() that re-validates every redirect hop so a public URL can't bounce into internal networks. */
export async function safeFetch(
  rawUrl: string,
  init: RequestInit = {},
  maxHops = 3
): Promise<Response | null> {
  let current = isSafePublicUrl(rawUrl);
  for (let hop = 0; current && hop <= maxHops; hop++) {
    const res = await fetch(current.toString(), { ...init, redirect: "manual" });
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get("location");
      if (!loc) return null;
      current = isSafePublicUrl(new URL(loc, current).toString());
      continue;
    }
    return res;
  }
  return null;
}

/** Rejects oversized JSON bodies to protect the single-row cloud database. */
export async function readJsonBody<T = Record<string, unknown>>(
  req: NextRequest | Request,
  maxBytes = 1_500_000
): Promise<T | null> {
  const text = await req.text();
  if (Buffer.byteLength(text, "utf8") > maxBytes) return null;
  try {
    return JSON.parse(text || "{}") as T;
  } catch {
    return null;
  }
}

export function cleanText(v: unknown, max = 200): string {
  return String(v ?? "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim()
    .slice(0, max);
}
