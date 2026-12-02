import { and, eq, isNull, sql } from "drizzle-orm";

import { getDb } from "@/db";
import { emailSubscriptions } from "@/db/schema";
import { hmac, requireSecret, safeEqual } from "@/lib/security/crypto";

import { MARKETING_CONSENT_TEXT } from "./consent";

/* The marketing email list. Transactional mail never reads this table. */

/** Adds the address, or re-subscribes it if it had unsubscribed (a fresh tick is fresh consent). */
export async function subscribe(email: string) {
  const now = new Date();
  await getDb()
    .insert(emailSubscriptions)
    .values({ email, consentAt: now, consentText: MARKETING_CONSENT_TEXT })
    .onConflictDoUpdate({
      target: emailSubscriptions.email,
      set: { consentAt: now, consentText: MARKETING_CONSENT_TEXT, unsubscribedAt: null },
    });
}

export async function unsubscribe(email: string) {
  await getDb()
    .update(emailSubscriptions)
    .set({ unsubscribedAt: new Date() })
    .where(and(eq(emailSubscriptions.email, email), isNull(emailSubscriptions.unsubscribedAt)));
}

export async function listSubscribers() {
  const rows = await getDb()
    .select({ email: emailSubscriptions.email })
    .from(emailSubscriptions)
    .where(isNull(emailSubscriptions.unsubscribedAt))
    .orderBy(sql`${emailSubscriptions.email}`);
  return rows.map((r) => r.email);
}

/* Unsubscribe links carry a signed token, so nobody can unsubscribe someone else's address. */
const sign = (email: string) => hmac(requireSecret("MAGIC_LINK_SECRET"), `unsub:${email}`);

export function unsubscribeToken(email: string) {
  return `${Buffer.from(email).toString("base64url")}.${sign(email)}`;
}

/** The address a valid token was made for, or null. */
export function emailFromUnsubscribeToken(token: string | null | undefined) {
  const [body, signature, extra] = (token ?? "").split(".");
  if (!body || !signature || extra !== undefined) return null;
  const email = Buffer.from(body, "base64url").toString();
  return safeEqual(signature, sign(email)) ? email : null;
}
