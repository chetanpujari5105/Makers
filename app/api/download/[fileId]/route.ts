import { z } from "zod";

import { getClaimAccess, getCustomerEmail, getOrderAccess } from "@/lib/auth/session";
import { authorizeDownload, claimDownloadEmail } from "@/lib/library/access";
import { orderDownloadEmail } from "@/lib/payments/orders";
import { hashIp } from "@/lib/security/crypto";
import { rateLimit } from "@/lib/security/rate-limit";
import { clientIp, isSameOrigin, redirectTo } from "@/lib/security/request";
import { downloadUrl, isStorageConfigured } from "@/lib/storage/files";

/*
 * POST /api/download/[fileId] — the only way to a paid or free file.
 * Signed-in customer (or the browser that paid for this file's order, see
 * ORDER_COOKIE, or that claimed this free product, see CLAIM_COOKIE) + active entitlement + download limit, then a
 * 60-second signed storage link (or the private external link). POST, not GET, so link
 * previews and prefetching can't use up downloads.
 */
export async function POST(request: Request, { params }: RouteContext<"/api/download/[fileId]">) {
  const { fileId } = await params;
  if (!isSameOrigin(request) || !z.uuid().safeParse(fileId).success)
    return redirectTo(request, "/library?download=denied");

  // Order access counts only when this file belongs to that paid order; errors then go back to its page.
  const orderId = await getOrderAccess();
  const orderEmail = orderId ? await orderDownloadEmail(orderId, fileId) : null;
  const back = (code: string) =>
    redirectTo(
      request,
      orderEmail
        ? `/checkout/success?order=${orderId}&download=${code}`
        : `/library?download=${code}`,
    );
  // A free claim counts only for files of that one free product; its errors go to My Library.
  const claimId = orderEmail ? null : await getClaimAccess();
  const claimEmail = claimId ? await claimDownloadEmail(claimId, fileId) : null;
  const email = orderEmail ?? claimEmail ?? (await getCustomerEmail());
  if (!email) return redirectTo(request, "/library");
  // Check storage before a download is counted.
  if (!isStorageConfigured()) return back("unavailable");

  try {
    if (!(await rateLimit("download", email))) return back("busy");
  } catch (error) {
    console.error("rate limit unavailable", error);
    return back("unavailable");
  }

  const result = await authorizeDownload(email, fileId, {
    ipHash: hashIp(clientIp(request)),
    userAgent: request.headers.get("user-agent"),
  });
  if (!result.ok) return back(result.reason === "limit_reached" ? "limit" : "denied");
  if (result.kind === "link") return Response.redirect(result.url, 303);
  return Response.redirect(await downloadUrl(result.fileKey, result.fileName), 303);
}
