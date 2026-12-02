import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

import { hmac, requireSecret } from "@/lib/security/crypto";

/*
 * Rate limits for public endpoints (Upstash Redis, free plan). Works with the
 * variable names from Upstash directly or from the Vercel Marketplace.
 * Local development without Upstash uses a simple in-memory counter;
 * a deployed site without Upstash refuses the request rather than run unprotected.
 */
const limits = {
  lead: { tokens: 5, window: "10 m" },
  // Per IP, like `order`: a free kit shared in a reel brings many claims from one mobile-network IP.
  claim: { tokens: 30, window: "10 m" },
  magicLink: { tokens: 3, window: "15 m" },
  download: { tokens: 30, window: "60 m" },
  adminLogin: { tokens: 5, window: "15 m" },
  // Per IP; Indian mobile networks put many buyers behind one IP, so not too tight.
  order: { tokens: 30, window: "10 m" },
  // Own bucket: a paid buyer must never be blocked by checkouts from a shared IP.
  // The Razorpay signature already protects it; this only stops floods.
  verify: { tokens: 120, window: "10 m" },
  unsubscribe: { tokens: 20, window: "10 m" },
  review: { tokens: 5, window: "60 m" },
} as const;

export type LimitName = keyof typeof limits;

const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
const redis = url && token ? new Redis({ url, token }) : null;

const limiters = new Map<LimitName, Ratelimit>();

/** Keys are IPs or emails: only a salted hash ever reaches Upstash (no raw personal data stored). */
export const limitKey = (key: string) =>
  hmac(requireSecret("SESSION_SECRET"), `rl:${key}`).slice(0, 32);

export async function rateLimit(name: LimitName, rawKey: string) {
  const key = limitKey(rawKey);
  if (!redis) return localLimit(name, key);
  let limiter = limiters.get(name);
  if (!limiter) {
    const { tokens, window } = limits[name];
    limiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(tokens, window),
      prefix: `rl:${name}`,
    });
    limiters.set(name, limiter);
  }
  const { success } = await limiter.limit(key);
  return success;
}

// shortcut: per-process memory, development only; deployed sites need Upstash.
const local = new Map<string, number[]>();
function localLimit(name: LimitName, key: string) {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Rate limiting is not configured (UPSTASH_REDIS_REST_URL / _TOKEN).");
  }
  const { tokens, window } = limits[name];
  const ms = parseInt(window, 10) * 60 * 1000;
  const now = Date.now();
  const hits = (local.get(`${name}:${key}`) ?? []).filter((t) => now - t < ms);
  hits.push(now);
  local.set(`${name}:${key}`, hits);
  return hits.length <= tokens;
}
