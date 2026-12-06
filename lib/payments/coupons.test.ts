import { describe, expect, it } from "vitest";

import { couponCodeSchema, priceAfterCoupon, type Coupon } from "./coupons";

const base: Coupon = {
  id: "c",
  discountType: "percent",
  percentOff: 10,
  amountOff: null,
  currency: null,
  maxUses: null,
  productId: null,
  usedCount: 0,
  expiresAt: null,
  active: true,
};

describe("priceAfterCoupon", () => {
  it("takes a percentage off in whole paise, rounding the discount down", () => {
    expect(priceAfterCoupon(9999, "p", { ...base, percentOff: 15 })).toEqual({
      ok: true,
      amount: 8500,
    });
  });
  it("takes a fixed rupee amount off", () => {
    const fixed = {
      ...base,
      discountType: "fixed" as const,
      percentOff: null,
      amountOff: 5000,
      currency: "INR",
    };
    expect(priceAfterCoupon(9900, "p", fixed)).toEqual({ ok: true, amount: 4900 });
  });
  it("refuses a USD fixed coupon on a rupee price", () => {
    const usd = {
      ...base,
      discountType: "fixed" as const,
      percentOff: null,
      amountOff: 100,
      currency: "USD",
    };
    expect(priceAfterCoupon(9900, "p", usd).ok).toBe(false);
  });
  it("a store-wide coupon never goes below ₹1", () => {
    expect(priceAfterCoupon(9900, "p", { ...base, percentOff: 100 }).ok).toBe(false);
    const big = {
      ...base,
      discountType: "fixed" as const,
      percentOff: null,
      amountOff: 9850,
      currency: "INR",
    };
    expect(priceAfterCoupon(9900, "p", big).ok).toBe(false);
  });
  it("a coupon for one product may make it free, but only that product", () => {
    const own = { ...base, percentOff: 100, productId: "p" };
    expect(priceAfterCoupon(9900, "p", own)).toEqual({ ok: true, amount: 0 });
    expect(priceAfterCoupon(9900, "q", own).ok).toBe(false);
    const overshoot = {
      ...own,
      discountType: "fixed" as const,
      percentOff: null,
      amountOff: 20000,
      currency: "INR",
    };
    expect(priceAfterCoupon(9900, "p", overshoot)).toEqual({ ok: true, amount: 0 });
    // Between ₹0 and ₹1 is still refused: Razorpay can't charge it.
    expect(priceAfterCoupon(9900, "p", { ...overshoot, amountOff: 9850 }).ok).toBe(false);
  });
  it("refuses inactive, expired and used-up coupons", () => {
    expect(priceAfterCoupon(9900, "p", { ...base, active: false }).ok).toBe(false);
    expect(
      priceAfterCoupon(9900, "p", { ...base, expiresAt: new Date(Date.now() - 1000) }).ok,
    ).toBe(false);
    expect(priceAfterCoupon(9900, "p", { ...base, maxUses: 2, usedCount: 2 }).ok).toBe(false);
    expect(priceAfterCoupon(9900, "p", { ...base, maxUses: 2, usedCount: 1 }).ok).toBe(true);
    // An open checkout from the last hour holds a use.
    expect(
      priceAfterCoupon(9900, "p", { ...base, maxUses: 2, usedCount: 1, heldCount: 1 }).ok,
    ).toBe(false);
  });
  it("normalises codes", () => {
    expect(couponCodeSchema.parse("  launch-10 ")).toBe("LAUNCH-10");
    expect(couponCodeSchema.safeParse("a b").success).toBe(false);
  });
});
