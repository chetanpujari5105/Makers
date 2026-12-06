import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { getGuide, guides } from "@/content/guides";

/* Guide template: byline, last-updated date, table of contents. No ads on main (AdSense review). */

// All slugs (Cache Components needs at least one); drafts render notFound() on production.
export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return { title: "Page not found", robots: { index: false } };
  return {
    title: guide.title,
    description: guide.summary,
    alternates: { canonical: `/guides/${guide.slug}` },
    robots: guide.draft ? { index: false, follow: false } : undefined,
  };
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  return (
    <Container size="prose" className="flex flex-col gap-8 py-section">
      <header className="flex flex-col gap-3">
        {guide.draft ? (
          <p
            role="note"
            className="rounded-lg border border-warning/40 bg-warning-soft px-4 py-3 text-base text-warning"
          >
            <strong>Draft:</strong> owner review required. Not indexed.
          </p>
        ) : null}
        <h1 className="text-h1">{guide.title}</h1>
        <p className="text-base text-muted-foreground">
          By {guide.author} · Last updated{" "}
          <time dateTime={guide.updated}>
            {new Date(guide.updated).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
              timeZone: "UTC",
            })}
          </time>
        </p>
      </header>
      <nav aria-label="Table of contents" className="rounded-lg border border-border p-4">
        <h2 className="font-sans text-sm font-semibold">In this guide</h2>
        <ol className="mt-2 flex list-decimal flex-col gap-1 pl-5 text-base">
          {guide.sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{s.heading}</a>
            </li>
          ))}
        </ol>
      </nav>
      <article className="flex flex-col gap-6 text-base leading-relaxed">
        {guide.sections.map((s) => (
          <section key={s.id} id={s.id} className="flex scroll-mt-24 flex-col gap-3">
            <h2 className="text-h3">{s.heading}</h2>
            {s.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
        ))}
      </article>
    </Container>
  );
}
