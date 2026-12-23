import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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
        <ol className="mt-2 flex list-decimal flex-col gap-1 pl-8 text-base">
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
            {s.bullets ? (
              <ul className="flex list-disc flex-col gap-2 pl-6 marker:text-primary">
                {s.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            {s.steps ? (
              <ol className="flex list-decimal flex-col gap-2 pl-6 marker:text-primary">
                {s.steps.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            ) : null}
            {s.prompt ? (
              <figure className="flex flex-col gap-2 rounded-lg border border-border bg-card p-4">
                <figcaption className="font-semibold">{s.prompt.label}</figcaption>
                <blockquote className="whitespace-pre-line select-all">{s.prompt.text}</blockquote>
              </figure>
            ) : null}
            {s.figures?.map((f) => (
              <figure key={f.src} className="flex flex-col gap-2 py-2">
                <Image
                  src={f.src}
                  alt={f.alt}
                  width={f.width}
                  height={f.height}
                  sizes="(min-width: 48rem) 44rem, 100vw"
                  className="h-auto w-full rounded-lg border border-border"
                />
                <figcaption className="text-sm text-muted-foreground">{f.caption}</figcaption>
              </figure>
            ))}
            {s.links ? (
              <ul className="flex flex-col">
                {s.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-11 items-center text-primary underline"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </article>
    </Container>
  );
}
