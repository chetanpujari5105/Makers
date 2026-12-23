import type { MetadataRoute } from "next";

import { publishedGuides } from "@/content/guides";
import { getPublishedSlugs, getShownGoals } from "@/lib/catalogue/catalogue";
import { siteUrl } from "@/lib/site-url";

/*
 * Only real, public pages: published products, goal pages that have products, the built
 * catalogue pages and the reviewed policy pages. Drafts, archived and sample products, placeholders ("being built"),
 * /design-preview, My Library and admin are left out.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const [products, goals] = await Promise.all([getPublishedSlugs(), getShownGoals()]);
  return [
    { url: `${base}/` },
    { url: `${base}/explore` },
    { url: `${base}/free` },
    ...goals.map((goal) => ({ url: `${base}/category/${goal.slug}` })),
    // Policy pages, reviewed by the owner and a lawyer on 2026-11-19.
    ...["/about", "/contact", "/pricing", "/terms", "/privacy", "/refund-policy"].map((path) => ({
      url: `${base}${path}`,
    })),
    ...products
      .filter((p) => !p.isSample) // sample pages are noindex until replaced
      .map((p) => ({ url: `${base}/products/${p.slug}`, lastModified: p.updatedAt })),
    // Owner-approved guides only (draft: false in content/guides/index.ts).
    ...(publishedGuides.length > 0 ? [{ url: `${base}/guides` }] : []),
    ...publishedGuides.map((g) => ({ url: `${base}/guides/${g.slug}`, lastModified: g.updated })),
  ];
}
