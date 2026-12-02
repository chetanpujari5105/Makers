import type { Metadata } from "next";
import { Suspense } from "react";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { emailFromUnsubscribeToken } from "@/lib/marketing/subscriptions";

// Draft: owner/lawyer review required. Never indexed; the token must not leak in a Referer.
export const metadata: Metadata = {
  title: "Unsubscribe",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function UnsubscribePage({ searchParams }: PageProps<"/unsubscribe">) {
  return (
    <Container size="prose" className="flex flex-col gap-6 py-section">
      <h1 className="text-h1">Unsubscribe</h1>
      <Suspense fallback={<p className="text-base">Loading…</p>}>
        <Body searchParams={searchParams} />
      </Suspense>
      <p role="note" className="text-sm text-muted-foreground">
        Draft: owner/lawyer review required.
      </p>
    </Container>
  );
}

async function Body({ searchParams }: Pick<PageProps<"/unsubscribe">, "searchParams">) {
  const { t, done } = await searchParams;
  const token = typeof t === "string" ? t : undefined;
  if (done === "1") {
    return (
      <p role="status" className="text-lead">
        You’re unsubscribed. You won’t get any more marketing emails. Download links and receipts
        you ask for will still arrive.
      </p>
    );
  }
  const email = emailFromUnsubscribeToken(token);
  if (!email) {
    return (
      <p role="alert" className="text-lead">
        This unsubscribe link isn’t valid. Open the link from the latest email, or write to us and
        we’ll remove you by hand.
      </p>
    );
  }
  return (
    <form method="post" action={`/api/unsubscribe?t=${encodeURIComponent(token!)}`}>
      <p className="mb-5 text-lead">
        Stop marketing emails to <strong>{email}</strong>?
      </p>
      <Button type="submit" size="lg">
        Unsubscribe
      </Button>
    </form>
  );
}
