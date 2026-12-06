import type { Metadata } from "next";
import Link from "next/link";

import { publishedGuides, visibleGuides } from "@/content/guides";
import { Container } from "@/components/layout/container";

// Indexed only once the owner has approved at least one guide; proxy.ts 404s it on production until then.
export const metadata: Metadata = {
  title: "Guides",
  description: "Free, practical how-to guides from Fieldkitt.",
  alternates: { canonical: "/guides" },
  robots: publishedGuides.length > 0 ? undefined : { index: false, follow: false },
};

export default function GuidesIndex() {
  return (
    <Container size="prose" className="flex flex-col gap-8 py-section">
      <h1 className="text-h1">Guides</h1>
      <ul className="flex flex-col gap-6">
        {visibleGuides().map((guide) => (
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
