import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { z } from "zod";

import { Container } from "@/components/layout/container";
import { downloadNotices, FileDownloads } from "@/components/library/file-downloads";
import { Button } from "@/components/ui/button";
import { getOrderAccess } from "@/lib/auth/session";
import { getOrderFiles, getOrderSummary } from "@/lib/payments/orders";

export const metadata: Metadata = {
  title: "Payment",
  robots: { index: false },
};

/*
 * Shown after the server has checked the payment. It reports the order's
 * status from the database and shows no email or payment details. Download
 * buttons appear only in the browser that paid (its order-access cookie must
 * match ?order=), so sharing or guessing the address reveals no files.
 */
export default function CheckoutSuccessPage({ searchParams }: PageProps<"/checkout/success">) {
  return (
    <Container size="prose" className="flex flex-col items-start gap-6 py-section">
      <Suspense
        fallback={<p className="text-lead text-muted-foreground">Checking your payment…</p>}
      >
        <OrderStatus searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}

async function OrderStatus({ searchParams }: Pick<PageProps<"/checkout/success">, "searchParams">) {
  await connection();
  const params = await searchParams;
  const id = z.uuid().safeParse(params.order);
  const order = id.success ? await getOrderSummary(id.data) : null;

  if (order?.status === "paid") {
    const files = (await getOrderAccess()) === id.data ? await getOrderFiles(id.data) : [];
    const notice = typeof params.download === "string" ? downloadNotices[params.download] : null;
    const left = files[0] ? Math.max(files[0].downloadLimit - files[0].downloadCount, 0) : 0;
    return (
      <>
        <h1 className="text-h1">{order.amount === 0 ? "Coupon applied" : "Payment confirmed"}</h1>
        <p className="text-lead">
          Thank you — <strong>{order.title}</strong> is yours.{" "}
          {files.length > 0
            ? "Download your files below. We’ve also emailed your receipt with a link to My Library."
            : "We’ve emailed your receipt with a one-time link to My Library, where your files and setup steps are waiting."}
        </p>
        {notice ? (
          <p role="alert" className="rounded-lg border border-border bg-card p-4 text-base">
            {notice}
          </p>
        ) : null}
        {files.length > 0 ? (
          <section aria-labelledby="files-title" className="flex w-full flex-col gap-4">
            <h2 id="files-title" className="text-h2">
              Your files
            </h2>
            <FileDownloads files={files} />
            <p className="text-sm text-muted-foreground">
              Downloads left: {left} of {files[0]!.downloadLimit}. Keep this page open or bookmark
              it — it works in this browser for 7 days.
            </p>
          </section>
        ) : null}
        <p className="text-base text-muted-foreground">
          No email after a few minutes? Check your spam folder, or ask for a new link on the My
          Library page.
        </p>
        <Button asChild size="lg" variant={files.length > 0 ? "outline" : "default"}>
          <Link href="/library">Go to My Library</Link>
        </Button>
      </>
    );
  }
  if (order?.status === "created") {
    return (
      <>
        <h1 className="text-h1">Confirming your payment</h1>
        <p className="text-lead">
          Razorpay hasn’t confirmed this payment yet. This usually takes a minute. Check again
          shortly — your download appears here once it’s confirmed, and we’ll email you too. You
          don’t need to pay again.
        </p>
        <Button asChild size="lg" variant="outline">
          <Link href={`/checkout/success?order=${id.data}`}>Check again</Link>
        </Button>
      </>
    );
  }
  return (
    <>
      <h1 className="text-h1">We couldn’t find a confirmed payment</h1>
      <p className="text-lead">
        Nothing here has been confirmed. If money left your account, you’ll receive an email once
        Razorpay confirms it, or you can contact us.
      </p>
      <Button asChild size="lg" variant="outline">
        <Link href="/library">Go to My Library</Link>
      </Button>
    </>
  );
}
