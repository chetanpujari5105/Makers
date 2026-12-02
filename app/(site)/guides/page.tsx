import type { Metadata } from "next";
import Link from "next/link";

import { guides } from "@/content/guides";
import { Container } from "@/components/layout/container";

// Draft section: not indexed until the owner approves guides (docs/ADSENSE_READINESS.md).
export const metadata: Metadata = {
  title: "Guides",
  robots: { index: false, follow: false },
};

export default function GuidesIndex() {
  return (
    <Container size="prose" className="flex flex-col gap-8 py-section">
      <h1 className="text-h1">Guides</h1>
      <ul className="flex flex-col gap-6">
        {guides.map((guide) => (
          <li key={guide.slug} className="flex flex-col gap-1">
            <h2 className="text-h3">
              <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
              {guide.draft ? <span className="ml-2 text-sm text-warning">Draft</span> : null}
            </h2>
            <p className="text-base text-muted-foreground">{guide.summary}</p>
          </li>
        ))}
      </ul>
    </Container>
  );
}
