import { NextResponse } from "next/server";

import { CLAIM_ACCESS_SECONDS, CLAIM_COOKIE, claimAccessValue } from "@/lib/auth/session";
import { cookieOptions } from "@/lib/auth/signed-cookie";
import { createMagicLink } from "@/lib/auth/magic-link";
import { sendLinkEmail } from "@/lib/email/send";
import {
  findPublishedProduct,
  freeEntitlementId,
  grantFreeEntitlement,
  listProductFiles,
  saveLead,
} from "@/lib/library/access";
import { hashIp } from "@/lib/security/crypto";
import { guardPublicPost, jsonError } from "@/lib/security/request";
import { freeClaimSchema } from "@/lib/validators";
import { subscribe } from "@/lib/marketing/subscriptions";

/*
 * POST /api/free-claim — for published FREE products only.
 * 1. Save the lead (kept even if a later step fails).
 * 2. Find/create the customer and grant one entitlement (idempotent).
 * 3. Reply with this product's file list and a claim cookie (CLAIM_COOKIE) that
 *    unlocks THIS free product's files only, so the dialog can offer Download
 *    right away. The browser is not signed in to the email's library, so typing
 *    someone else's email can't open their other products.
 * 4. If the optional box was ticked, join the marketing list (lib/marketing).
 * 5. Email a one-time My Library link as a backup; a failed email is logged,
 *    not shown as an error, because the download is already available.
 */
export async function POST(request: Request) {
  const guard = await guardPublicPost(request, "claim");
  if ("error" in guard) return guard.error;

  const parsed = freeClaimSchema.safeParse(guard.body);
  if (!parsed.success)
    return jsonError(400, parsed.error.issues[0]?.message ?? "Please check the form.");
  const input = parsed.data;
  if (input.website) return Response.json({ ok: true, files: [], emailSent: false });

  const product = await findPublishedProduct(input.productSlug);
  if (!product) return jsonError(404, "This resource isn’t available.");
  if (!product.isFree) return jsonError(400, "This resource isn’t free.");

  await saveLead({
    name: input.name,
    email: input.email,
    productId: product.id,
    source: "free_download",
    marketingOptIn: input.marketingOptIn === true,
    ipHash: hashIp(guard.ip),
    utmSource: input.utmSource,
    utmMedium: input.utmMedium,
    utmCampaign: input.utmCampaign,
  });
  // The optional list tick: stored with the exact wording and time (separate from receipts/links).
  if (input.marketingOptIn === true) await subscribe(input.email);
  await grantFreeEntitlement(input.name, input.email, product.id);
  const entitlementId = await freeEntitlementId(input.email, product.id);
  if (!entitlementId) return jsonError(500, "Something went wrong. Please try again.");

  let emailSent = true;
  try {
    const link = await createMagicLink(input.email, `/library/${product.slug}`);
    await sendLinkEmail({
      to: input.email,
      subject: `Your free resource: ${product.title}`,
      heading: `${product.title} is ready`,
      intro:
        "It’s now in your library. Use the button below to open it and start with the setup steps.",
      linkLabel: "Open my library",
      link,
    });
  } catch (error) {
    console.error("free-claim email failed", error);
    emailSent = false;
  }

  const files = (await listProductFiles(product.id)).map(({ id, label, deliveryType }) => ({
    id,
    label,
    deliveryType,
  }));
  const response = NextResponse.json({ ok: true, files, emailSent });
  response.cookies.set(
    CLAIM_COOKIE,
    claimAccessValue(entitlementId),
    cookieOptions(CLAIM_ACCESS_SECONDS),
  );
  return response;
}
