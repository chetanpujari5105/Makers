import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { brand, legal } from "@/lib/brand";

// Draft: owner/lawyer review required. Not indexed until the owner says so.
export const metadata: Metadata = {
  title: "Delete my data",
  robots: { index: false, follow: false },
};

export default function DataDeletionPage() {
  const email = brand.supportEmail ?? legal.grievanceOfficer.email;
  return (
    <Container size="prose" className="flex flex-col gap-6 py-section">
      <h1 className="text-h1">Delete my data</h1>
      <p
        role="note"
        className="rounded-lg border border-warning/40 bg-warning-soft px-4 py-3 text-base text-warning"
      >
        <strong>Draft: owner/lawyer review required.</strong>
      </p>
      <p className="text-base">
        You can ask us to delete the personal data we hold about you: your name, email, marketing
        choice and sign-in links.
      </p>
      <ol className="flex list-decimal flex-col gap-2 pl-5 text-base">
        <li>
          Write to{" "}
          {email ? <a href={`mailto:${email}?subject=Delete%20my%20data`}>{email}</a> : "us"} from
          the email address you used here, with the subject “Delete my data”.
        </li>
        <li>We reply to confirm it was you, then delete your data.</li>
        <li>
          If you bought something, we must keep the order record (for tax and refund reasons). Your
          marketing and sign-in data are still deleted, and we tell you what was kept.
        </li>
      </ol>
      <p className="text-base">
        To only stop marketing emails, use the “Unsubscribe” link at the bottom of any of them.
      </p>
    </Container>
  );
}
