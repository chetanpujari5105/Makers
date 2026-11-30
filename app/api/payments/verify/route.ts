import { NextResponse } from "next/server";

import { cookieOptions } from "@/lib/auth/signed-cookie";
import { ORDER_ACCESS_SECONDS, ORDER_COOKIE, orderAccessValue } from "@/lib/auth/session";
import { findOrderByProviderId, fulfilPaidOrder, sendReceipt } from "@/lib/payments/orders";
import { paymentsConfigured, razorpay } from "@/lib/payments/razorpay";
import { guardPublicPost, jsonError } from "@/lib/security/request";
import { paymentVerifySchema } from "@/lib/validators";

/*
 * POST /api/payments/verify — the browser's fast path after Checkout succeeds.
 * Checks the Razorpay signature, then asks Razorpay itself whether the payment
 * is captured and matches the order's amount and currency. Only then is access
 * granted. The browser is NOT signed in to the email's library (anyone can
 * type any email into the form); once the signature checks out it gets an
 * order-access cookie for THIS order only, so the success page can offer its
 * files. The webhook does the same work independently, so either may arrive first.
 */
export async function POST(request: Request) {
  if (!paymentsConfigured()) return jsonError(503, "Paid checkout isn’t open yet.");
  const guard = await guardPublicPost(request, "verify");
  if ("error" in guard) return guard.error;

  const parsed = paymentVerifySchema.safeParse(guard.body);
  if (!parsed.success) return jsonError(400, "We couldn’t confirm this payment.");
  const {
    razorpay_order_id: providerOrderId,
    razorpay_payment_id: paymentId,
    razorpay_signature: signature,
  } = parsed.data;

  const order = await findOrderByProviderId(providerOrderId);
  const provider = razorpay();
  if (!order || !provider.verifyCheckoutSignature({ providerOrderId, paymentId, signature })) {
    return jsonError(400, "We couldn’t confirm this payment.");
  }
  // Every non-error reply from here on carries the order-access cookie.
  const reply = (status: "paid" | "pending") => {
    const response = NextResponse.json({ ok: true, status, orderId: order.id });
    response.cookies.set(
      ORDER_COOKIE,
      orderAccessValue(order.id),
      cookieOptions(ORDER_ACCESS_SECONDS),
    );
    return response;
  };
  if (order.status === "paid") return reply("paid");

  let payment;
  try {
    payment = await provider.fetchPayment(paymentId);
  } catch (error) {
    console.error("razorpay payment lookup failed", error);
    return reply("pending");
  }
  if (
    payment.orderId !== providerOrderId ||
    payment.amount !== order.amount ||
    payment.currency !== order.currency
  ) {
    return jsonError(400, "We couldn’t confirm this payment.");
  }
  if (payment.status === "authorized") {
    return reply("pending");
  }
  if (payment.status !== "captured") return jsonError(400, "This payment didn’t go through.");

  const paid = await fulfilPaidOrder({
    providerOrderId,
    paymentId,
    amount: payment.amount,
    currency: payment.currency,
  });
  if (paid) await sendReceipt(paid.id);
  return reply("paid");
}
