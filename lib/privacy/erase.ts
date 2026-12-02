import { eq } from "drizzle-orm";

import { getDb } from "@/db";
import {
  customers,
  emailSubscriptions,
  entitlements,
  leads,
  magicTokens,
  orders,
  reviews,
} from "@/db/schema";

/*
 * Deletes one person's data on request (owner runs it after checking the
 * request really came from that email address; see docs/HANDOFF.md).
 * Leads, marketing-list row, sign-in tokens, access and reviews always go. The
 * customer record is deleted, or anonymised if they ever placed an order (order
 * records are kept for tax and refund purposes). Same steps as docs/DATA_MAP.md.
 */
export async function eraseByEmail(rawEmail: string) {
  const email = rawEmail.trim().toLowerCase();
  const db = getDb();
  const removed = {
    leads: (await db.delete(leads).where(eq(leads.email, email)).returning({ id: leads.id }))
      .length,
    subscription: (
      await db
        .delete(emailSubscriptions)
        .where(eq(emailSubscriptions.email, email))
        .returning({ e: emailSubscriptions.email })
    ).length,
    magicTokens: (
      await db
        .delete(magicTokens)
        .where(eq(magicTokens.email, email))
        .returning({ id: magicTokens.id })
    ).length,
    customer: "none" as "none" | "deleted" | "anonymised (order record kept)",
  };
  const [customer] = await db
    .select({ id: customers.id })
    .from(customers)
    .where(eq(customers.email, email))
    .limit(1);
  if (!customer) return removed;
  await db.delete(reviews).where(eq(reviews.customerId, customer.id));
  await db.delete(entitlements).where(eq(entitlements.customerId, customer.id));
  const hasOrders = await db
    .select({ id: orders.id })
    .from(orders)
    .where(eq(orders.customerId, customer.id))
    .limit(1);
  if (hasOrders.length > 0) {
    await db
      .update(customers)
      .set({ name: "Deleted customer", email: `deleted-${customer.id}@deleted.invalid` })
      .where(eq(customers.id, customer.id));
    return { ...removed, customer: "anonymised (order record kept)" as const };
  }
  await db.delete(customers).where(eq(customers.id, customer.id));
  return { ...removed, customer: "deleted" as const };
}
