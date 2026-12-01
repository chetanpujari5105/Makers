import { cookies } from "next/headers";
import { connection } from "next/server";

import { cookieOptions, signValue, verifyValue } from "./signed-cookie";

/*
 * Buyer session: who signed in through a one-time email link. Holds only the
 * (normalised) email; entitlements are always re-read from the database.
 */
export const CUSTOMER_COOKIE = "makers_session";
const CUSTOMER_DAYS = 30;

// connection(): checking expiry reads the clock, which must happen at request time.
export async function getCustomerEmail() {
  await connection();
  const store = await cookies();
  return verifyValue(store.get(CUSTOMER_COOKIE)?.value, "customer")?.sub ?? null;
}

export async function startCustomerSession(email: string) {
  const maxAge = CUSTOMER_DAYS * 24 * 60 * 60;
  const value = signValue({ sub: email, kind: "customer", exp: Date.now() + maxAge * 1000 });
  (await cookies()).set(CUSTOMER_COOKIE, value, cookieOptions(maxAge));
}

export async function endCustomerSession() {
  (await cookies()).delete(CUSTOMER_COOKIE);
}

/*
 * Order access: set by /api/payments/verify only in the browser that completed
 * Razorpay Checkout (its signature proves that). It unlocks that one order's
 * files on the success page, never the rest of the email's library.
 * shortcut: one order per browser (the latest purchase wins); fine while each
 * checkout buys one product.
 */
export const ORDER_COOKIE = "makers_order";
export const ORDER_ACCESS_SECONDS = 7 * 24 * 60 * 60;

export const orderAccessValue = (orderId: string) =>
  signValue({ sub: orderId, kind: "order", exp: Date.now() + ORDER_ACCESS_SECONDS * 1000 });

export async function getOrderAccess() {
  await connection();
  const store = await cookies();
  return verifyValue(store.get(ORDER_COOKIE)?.value, "order")?.sub ?? null;
}

/*
 * Free-claim access: set by /api/free-claim in the browser that filled in the
 * form. It unlocks that one free entitlement's files, never the rest of the
 * email's library (anyone can type any email). Separate from ORDER_COOKIE so a
 * free claim never replaces a buyer's paid download.
 * shortcut: one claim per browser (the latest wins); older claims stay in My Library.
 */
export const CLAIM_COOKIE = "makers_claim";
export const CLAIM_ACCESS_SECONDS = 7 * 24 * 60 * 60;

export const claimAccessValue = (entitlementId: string) =>
  signValue({ sub: entitlementId, kind: "claim", exp: Date.now() + CLAIM_ACCESS_SECONDS * 1000 });

export async function getClaimAccess() {
  await connection();
  const store = await cookies();
  return verifyValue(store.get(CLAIM_COOKIE)?.value, "claim")?.sub ?? null;
}

/* Owner session for /admin. Shorter life; separate cookie. */
export const ADMIN_COOKIE = "makers_admin";
const ADMIN_HOURS = 8;

export async function isAdmin() {
  await connection();
  const store = await cookies();
  const payload = verifyValue(store.get(ADMIN_COOKIE)?.value, "admin");
  return Boolean(payload && payload.sub === process.env.ADMIN_EMAIL?.trim().toLowerCase());
}

export async function startAdminSession(email: string) {
  const maxAge = ADMIN_HOURS * 60 * 60;
  const value = signValue({ sub: email, kind: "admin", exp: Date.now() + maxAge * 1000 });
  (await cookies()).set(ADMIN_COOKIE, value, cookieOptions(maxAge));
}

export async function endAdminSession() {
  (await cookies()).delete(ADMIN_COOKIE);
}
