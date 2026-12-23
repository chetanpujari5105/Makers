import { cacheLife, cacheTag } from "next/cache";

import { goals, type Goal } from "@/lib/brand";

import type { CatalogueFilterInput } from "./filters";
import * as queries from "./queries";

/*
 * Cached catalogue reads for pages. The "minutes" profile refreshes about once
 * a minute, so a product published with `npm run db:publish` shows up within a
 * few minutes without a redeploy; owner changes in /admin refresh the
 * "catalogue" tag at once. Tests use ./queries.ts directly.
 */

export async function getCatalogue(filters: CatalogueFilterInput) {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalogue");
  return queries.listProducts(filters);
}

export async function getFeatured() {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalogue");
  return queries.listFeatured();
}

export async function getProduct(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalogue");
  return queries.getProduct(slug);
}

export async function getRelated(product: { slug: string; goalSlug: string }) {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalogue");
  return queries.listRelated(product);
}

async function getPublishedGoalSlugs() {
  "use cache";
  // Long, because the header puts this on every page; admin changes clear the tag straight away.
  cacheLife("weeks");
  cacheTag("catalogue");
  return queries.listPublishedGoalSlugs();
}

/** Goals to link to. The header is on every page, so a database error shows all four instead of failing. */
export async function getShownGoals(): Promise<readonly Goal[]> {
  try {
    const slugs = await getPublishedGoalSlugs();
    return goals.filter((goal) => slugs.includes(goal.slug));
  } catch (error) {
    console.error("Goal menu check failed", error);
    return goals;
  }
}

export async function getPublishedSlugs() {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalogue");
  return queries.listPublishedSlugs();
}
