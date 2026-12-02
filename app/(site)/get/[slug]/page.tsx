import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";

import { Container } from "@/components/layout/container";
import { ClaimDialog } from "@/components/product/claim-dialog";
import { ProductCover } from "@/components/product/product-cover";
import { brand } from "@/lib/brand";
import { getProduct } from "@/lib/catalogue/catalogue";
import { productSlugSchema } from "@/lib/validators";

/*
 * Lean landing page for a free kit, made for Reel traffic: one action (claim),
 * no ads, no extra sections. The claim form is the existing ClaimDialog; the
 * Reel's UTM tags are read from the address when the form is sent.
 * proxy.ts already returned a real 404 for unknown or unpublished slugs.
 * Search engines should index the full product page instead, so this one is
 * noindex with a canonical link there.
 */
async function load(params: PageProps<"/get/[slug]">["params"]) {
  const parsed = productSlugSchema.safeParse((await params).slug);
  return parsed.success ? getProduct(parsed.data) : null;
}

export async function generateMetadata({ params }: PageProps<"/get/[slug]">): Promise<Metadata> {
  const product = await load(params);
  if (!product) return { title: "Page not found", robots: { index: false } };
  const title = `${product.title} — free`;
  return {
    title,
    description: product.tagline,
    alternates: { canonical: `/products/${product.slug}` },
    robots: { index: false, follow: true },
    openGraph: {
      type: "website",
      siteName: brand.name,
      title,
      description: product.tagline,
      url: `/get/${product.slug}`,
      images: [product.coverImage ?? "/opengraph-image.png"],
    },
  };
}

export default function GetRoute({ params }: PageProps<"/get/[slug]">) {
  return (
    <Suspense fallback={<LandingSkeleton />}>
      <Landing params={params} />
    </Suspense>
  );
}

async function Landing({ params }: Pick<PageProps<"/get/[slug]">, "params">) {
  const product = await load(params);
  if (!product) notFound();
  // Paid kits have no free claim: send people to the full page.
  if (!product.isFree) redirect(`/products/${product.slug}`);
  const cover = (
    <ProductCover
      size="thumb"
      title={product.title}
      productType={product.productType}
      goalSlug={product.goalSlug}
      coverImage={product.coverImage}
    />
  );

  return (
    <Container size="prose" className="flex flex-col gap-8 py-10 sm:py-16">
      <ProductCover
        size="hero"
        title={product.title}
        productType={product.productType}
        goalSlug={product.goalSlug}
        coverImage={product.coverImage}
        className="shadow-raised"
      />
      <div className="flex flex-col gap-4">
        <p className="text-sm font-semibold tracking-[0.08em] text-muted-foreground uppercase">
          Free kit
        </p>
        <h1 className="text-h1">{product.title}</h1>
        <p className="text-lead text-foreground/85">{product.tagline}</p>
        <p className="text-base text-muted-foreground">{product.shortDescription}</p>
      </div>
      <div className="flex flex-col items-start gap-3">
        <ClaimDialog
          slug={product.slug}
          title={product.title}
          ctaLabel="Get the free kit"
          describedBy="get-note"
          cover={cover}
        />
        <p id="get-note" className="text-sm text-muted-foreground">
          Free. Enter your email and the download starts right here.
        </p>
      </div>
      <Link href={`/products/${product.slug}`} className="self-start text-base">
        See what’s inside first
      </Link>
    </Container>
  );
}

function LandingSkeleton() {
  return (
    <Container size="prose" className="min-h-[100svh] py-10 sm:py-16" role="status">
      <span className="sr-only">Loading…</span>
      <div aria-hidden="true" className="flex flex-col gap-8 motion-safe:animate-pulse">
        <div className="aspect-[3/2] bg-muted" />
        <div className="h-12 w-4/5 bg-muted" />
        <div className="h-12 w-40 rounded-full bg-muted" />
      </div>
    </Container>
  );
}
