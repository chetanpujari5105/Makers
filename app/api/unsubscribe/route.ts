import { redirectTo, clientIp, jsonError } from "@/lib/security/request";
import { emailFromUnsubscribeToken, unsubscribe } from "@/lib/marketing/subscriptions";

/*
 * POST /api/unsubscribe?t=<signed token> — one click, no login.
 * Used by the page's button and by mail apps' one-click unsubscribe
 * (they POST "List-Unsubscribe=One-Click"). Cross-site POSTs are fine here:
 * the signed token is the proof, and it can only unsubscribe, never subscribe.
 * A plain GET never changes anything (mail scanners open links).
 */
export async function POST(request: Request) {
  const token = new URL(request.url).searchParams.get("t");
  try {
    const { rateLimit } = await import("@/lib/security/rate-limit");
    if (!(await rateLimit("unsubscribe", clientIp(request) ?? "unknown"))) {
      return jsonError(429, "Too many tries. Please wait a few minutes and try again.");
    }
  } catch (error) {
    console.error("rate limit unavailable", error);
    return jsonError(503, "This isn’t available right now. Please try again later.");
  }
  const email = emailFromUnsubscribeToken(token);
  if (!email) return jsonError(400, "This unsubscribe link isn’t valid.");
  await unsubscribe(email);
  // A browser form wants a page; a mail app wants a plain 200.
  const wantsPage = request.headers.get("accept")?.includes("text/html");
  return wantsPage ? redirectTo(request, "/unsubscribe?done=1") : Response.json({ ok: true });
}
