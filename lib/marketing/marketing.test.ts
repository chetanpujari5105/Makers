// @vitest-environment node
import { existsSync } from "node:fs";

import { eq, like } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

import { seedProducts } from "@/db/seed-data";

/*
 * Growth integration tests against the DEVELOPMENT Neon branch (.env.local):
 * UTM tags and consent stored by the free claim, the marketing list, one-click
 * unsubscribe, the log-only email transport and erasing a person.
 * Own zz-test rows, removed afterwards. Skipped without a database.
 */
if (!process.env.VERCEL && existsSync(".env.local")) process.loadEnvFile(".env.local");
const hasDb = Boolean(process.env.DATABASE_URL && process.env.MAGIC_LINK_SECRET);

const run = `zz-test-${Date.now().toString(36)}`;
const slug = `${run}-free`;
const optIn = `${run}-in@example.test`;
const noOptIn = `${run}-out@example.test`;
const sample = seedProducts.find((p) => p.content.typeDetails.kind === "reading")!;

const post = (url: string, body?: unknown, headers: Record<string, string> = {}) =>
  new Request(`http://localhost:3000${url}`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "http://localhost:3000",
      "x-forwarded-for": `10.1.0.${Math.floor(Math.random() * 250)}`,
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

describe.skipIf(!hasDb)("growth: UTM, email list, unsubscribe (development database)", () => {
  let claim: typeof import("@/app/api/free-claim/route");
  let unsub: typeof import("@/app/api/unsubscribe/route");
  let subs: typeof import("./subscriptions");
  let send: typeof import("./send");
  let erase: typeof import("@/lib/privacy/erase");
  let consent: typeof import("./consent");
  let db: ReturnType<typeof import("@/db").getDb>;
  let s: typeof import("@/db/schema");

  const claimBody = (email: string, extra: Record<string, unknown> = {}) => ({
    productSlug: slug,
    name: "Test Person",
    email,
    ...extra,
  });

  beforeAll(async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    claim = await import("@/app/api/free-claim/route");
    unsub = await import("@/app/api/unsubscribe/route");
    subs = await import("./subscriptions");
    send = await import("./send");
    erase = await import("@/lib/privacy/erase");
    consent = await import("./consent");
    s = await import("@/db/schema");
    db = (await import("@/db")).getDb();
    (await import("@/db/target")).describeTarget();
    const [category] = await db.select({ id: s.categories.id }).from(s.categories).limit(1);
    await db.insert(s.products).values({
      slug,
      title: `Test free ${run}`,
      tagline: "Test",
      shortDescription: "Test fixture",
      productType: sample.productType,
      categoryId: category!.id,
      level: "beginner",
      isFree: true,
      status: "published",
      requirements: sample.requirements,
      contentJson: sample.content,
    });
  });

  afterAll(async () => {
    if (!db) return;
    await db.delete(s.emailSubscriptions).where(like(s.emailSubscriptions.email, `${run}%`));
    await db.delete(s.leads).where(like(s.leads.email, `${run}%`));
    await db.delete(s.magicTokens).where(like(s.magicTokens.email, `${run}%`));
    const custs = await db
      .select()
      .from(s.customers)
      .where(like(s.customers.email, `${run}%`));
    for (const c of custs)
      await db.delete(s.entitlements).where(eq(s.entitlements.customerId, c.id));
    await db.delete(s.customers).where(like(s.customers.email, `${run}%`));
    await db.delete(s.products).where(like(s.products.slug, `${run}%`));
  });

  it("stores the Reel tags with the claim, and drops invalid ones", async () => {
    const ok = await claim.POST(
      post(
        "/api/free-claim",
        claimBody(noOptIn, {
          utmSource: "instagram",
          utmMedium: "reel",
          utmCampaign: "gmail-guide-dec",
        }),
      ),
    );
    expect(ok.status).toBe(200);
    const bad = await claim.POST(
      post(
        "/api/free-claim",
        claimBody(noOptIn, { utmSource: "=HYPERLINK(1)", utmMedium: "reel" }),
      ),
    );
    expect(bad.status).toBe(200);
    const rows = await db.select().from(s.leads).where(eq(s.leads.email, noOptIn));
    expect(rows.map((r) => [r.utmSource, r.utmMedium, r.utmCampaign])).toContainEqual([
      "instagram",
      "reel",
      "gmail-guide-dec",
    ]);
    expect(rows.map((r) => [r.utmSource, r.utmMedium])).toContainEqual([null, "reel"]);
  });

  it("an unticked box makes no marketing-list entry", async () => {
    expect(await subs.listSubscribers()).not.toContain(noOptIn);
  });

  it("a ticked box stores the exact wording and time", async () => {
    await claim.POST(post("/api/free-claim", claimBody(optIn, { marketingOptIn: true })));
    const [row] = await db
      .select()
      .from(s.emailSubscriptions)
      .where(eq(s.emailSubscriptions.email, optIn));
    expect(row?.consentText).toBe(consent.MARKETING_CONSENT_TEXT);
    expect(row?.consentAt).toBeInstanceOf(Date);
    expect(row?.unsubscribedAt).toBeNull();
    expect(await subs.listSubscribers()).toContain(optIn);
  });

  it("marketing mail goes only to subscribers, with one-click unsubscribe headers (log transport)", async () => {
    const sent: import("./send").Message[] = [];
    await send.sendCampaign(
      {
        subject: "Test",
        heading: "Hi",
        paragraphs: ["Body"],
        buttonLabel: "Go",
        buttonLink: "https://example.test/",
      },
      async (m) => void sent.push(m),
    );
    const mine = sent.filter((m) => m.to.startsWith(run));
    expect(mine.map((m) => m.to)).toEqual([optIn]); // the unticked claimer (a customer) gets none
    expect(mine[0]!.headers["List-Unsubscribe-Post"]).toBe("List-Unsubscribe=One-Click");
    expect(mine[0]!.headers["List-Unsubscribe"]).toMatch(/\/unsubscribe\?t=/);
    expect(mine[0]!.html).toContain("Unsubscribe");
  });

  it("rejects a forged unsubscribe token and changes nothing", async () => {
    const token = subs.unsubscribeToken(optIn);
    const forged = `${Buffer.from(noOptIn).toString("base64url")}.${token.split(".")[1]}`;
    expect(subs.emailFromUnsubscribeToken(forged)).toBeNull();
    const res = await unsub.POST(post(`/api/unsubscribe?t=${forged}`));
    expect(res.status).toBe(400);
    expect(await subs.listSubscribers()).toContain(optIn);
  });

  it("one click unsubscribes (mail-app style POST), and a plain GET link would not (POST only)", async () => {
    expect("GET" in unsub).toBe(false);
    const res = await unsub.POST(
      post(`/api/unsubscribe?t=${subs.unsubscribeToken(optIn)}`, undefined, {
        "sec-fetch-site": "cross-site",
      }),
    );
    expect(res.status).toBe(200);
    expect(await subs.listSubscribers()).not.toContain(optIn);
    const [row] = await db
      .select()
      .from(s.emailSubscriptions)
      .where(eq(s.emailSubscriptions.email, optIn));
    expect(row?.unsubscribedAt).toBeInstanceOf(Date);
  });

  it("ticking again after unsubscribing re-subscribes", async () => {
    await claim.POST(post("/api/free-claim", claimBody(optIn, { marketingOptIn: true })));
    expect(await subs.listSubscribers()).toContain(optIn);
  });

  it("erasing a person removes leads, list entry and customer", async () => {
    const result = await erase.eraseByEmail(` ${optIn.toUpperCase()} `);
    expect(result.subscription).toBeGreaterThan(0);
    expect(result.leads).toBeGreaterThan(0);
    expect(result.customer).toBe("deleted");
    expect(await subs.listSubscribers()).not.toContain(optIn);
    expect(await db.select().from(s.leads).where(eq(s.leads.email, optIn))).toHaveLength(0);
  });
});

describe("marketing send gate (no database)", () => {
  const env = (vars: Record<string, string>) => {
    for (const k of ["MARKETING_EMAILS_ENABLED", "RESEND_API_KEY", "EMAIL_FROM"])
      vi.stubEnv(k, vars[k] ?? "");
  };
  afterAll(() => vi.unstubAllEnvs());

  it("is off by default, and off while the sender is Resend's test address", async () => {
    const { marketingSendsEnabled } = await import("./send");
    env({});
    expect(marketingSendsEnabled()).toBe(false);
    env({ MARKETING_EMAILS_ENABLED: "true", RESEND_API_KEY: "k", EMAIL_FROM: "x@resend.dev" });
    expect(marketingSendsEnabled()).toBe(false);
    env({ MARKETING_EMAILS_ENABLED: "true", RESEND_API_KEY: "k" });
    expect(marketingSendsEnabled()).toBe(false);
    env({ RESEND_API_KEY: "k", EMAIL_FROM: "hello@example.com" });
    expect(marketingSendsEnabled()).toBe(false); // flag missing
    env({ MARKETING_EMAILS_ENABLED: "true", RESEND_API_KEY: "k", EMAIL_FROM: "hello@example.com" });
    expect(marketingSendsEnabled()).toBe(true);
  });

  it("the transactional email module never imports marketing code", async () => {
    const { readFileSync } = await import("node:fs");
    for (const f of ["lib/email/send.tsx", "emails/link-email.tsx"])
      expect(readFileSync(f, "utf8")).not.toMatch(/marketing/i);
  });

  it("the claim form shows the same wording the server stores", async () => {
    const { readFileSync } = await import("node:fs");
    const dialog = readFileSync("components/product/claim-dialog.tsx", "utf8");
    expect(dialog).toContain("MARKETING_CONSENT_TEXT");
    expect(readFileSync("lib/marketing/subscriptions.ts", "utf8")).toContain(
      "MARKETING_CONSENT_TEXT",
    );
  });
});
