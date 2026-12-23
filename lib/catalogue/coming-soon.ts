import { skillDrafts } from "@/content/products/social-autopilot";
import { goals } from "@/lib/brand";

import type { ProductDetail } from "./types";

/*
 * Pages the owner wants visible before the product can be bought. They are not in the
 * database, so the order, lead and download routes answer 404 for them. Once a product
 * with the same slug is published in Admin, the database version replaces it.
 */
export const comingSoon: ProductDetail[] = skillDrafts.map((p) => ({
  slug: p.slug,
  title: p.title,
  tagline: p.tagline,
  productType: p.productType,
  level: p.level,
  isFree: false,
  priceInr: p.priceInr ?? null,
  setupTimeMinutes: p.setupTimeMinutes,
  goalSlug: p.categorySlug,
  categoryName: goals.find((goal) => goal.slug === p.categorySlug)?.label ?? p.categorySlug,
  coverImage: null,
  isSample: false,
  comingSoon: true,
  shortDescription: p.shortDescription,
  licenseType: p.licenseType,
  licenseText: "The full licence will be on this page before it goes on sale.",
  requirements: p.requirements,
  gallery: [],
  content: p.content,
  files: p.files.map((f) => ({
    label: f.label,
    deliveryType: f.deliveryType,
    fileName: f.fileName ?? null,
    mimeType: f.mimeType ?? null,
    sizeBytes: null,
  })),
}));

export const getComingSoon = (slug: string) => comingSoon.find((p) => p.slug === slug) ?? null;
