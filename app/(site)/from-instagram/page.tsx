import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { ProductGrid } from "@/components/product/product-card";
import { ProductCover } from "@/components/product/product-cover";
import { Button } from "@/components/ui/button";
import { brand } from "@/lib/brand";
import { getCatalogue } from "@/lib/catalogue/catalogue";

/*
 * The page behind the Instagram bio link (/r/bio). Free kits first, then the
 * newest items. Free kits link to their lean landing page with this page's
 * UTM tags, so a claim is still counted as coming from the bio link.
 * Not for search engines (noindex); no ads here.
 */
export const metadata: Metadata = {
  title: "From Instagram",
  description: `Free kits and the newest from ${brand.name}.`,
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

const tags = "utm_source=instagram&utm_medium=bio&utm_campaign=from-instagram";

export default async function FromInstagramPage() {
  const [{ items: free }, { items: newest }] = await Promise.all([
    getCatalogue({ cost: "free", sort: "newest" }),
    getCatalogue({ sort: "newest" }),
  ]);
  const freeKits = free.filter((p) => !p.isSample);
  const latest = newest.filter((p) => !p.isSample).slice(0, 6);

  return (
    <Container className="flex min-h-[80svh] flex-col gap-12 py-10 sm:py-16">
      <header className="flex max-w-2xl flex-col gap-3">
        <h1 className="text-h1">Welcome from Instagram</h1>
        <p className="text-lead text-muted-foreground">
          Practical kits you can use today. Pick a free one, type your email, and it downloads
          straight away.
        </p>
      </header>

      <section aria-labelledby="free-kits" className="flex flex-col gap-6">
        <h2 id="free-kits" className="text-h2">
          Free kits
        </h2>
        {freeKits.length > 0 ? (
          <ul className="grid gap-6 sm:grid-cols-2">
            {freeKits.map((kit) => (
              <li key={kit.slug} className="flex gap-4">
                <div className="w-24 shrink-0" aria-hidden="true">
                  <ProductCover
                    size="thumb"
                    title={kit.title}
                    productType={kit.productType}
                    goalSlug={kit.goalSlug}
                    coverImage={kit.coverImage}
                  />
                </div>
                <div className="flex flex-col items-start gap-2">
                  <h3 className="font-medium">{kit.title}</h3>
                  <p className="text-base text-muted-foreground">{kit.tagline}</p>
                  <Button asChild>
                    <Link href={`/get/${kit.slug}?${tags}`}>Get it free</Link>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-base text-muted-foreground">New free kits are on the way.</p>
        )}
      </section>

      {latest.length > 0 ? (
        <section aria-labelledby="newest" className="flex flex-col gap-6">
          <h2 id="newest" className="text-h2">
            Newest
          </h2>
          <ProductGrid products={latest} />
        </section>
      ) : null}
    </Container>
  );
}
