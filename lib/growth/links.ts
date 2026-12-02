import { productSlugSchema } from "@/lib/validators";

/*
 * Short links for Instagram: /r/<slug> → the kit's landing page, with UTM tags.
 * A fixed list in code (not a free-form redirect), so it can never send people
 * to another website. The table in docs/GROWTH_PLAYBOOK.md comes from this list.
 * To add a kit: add a line here (and a row in the playbook; a test checks both).
 */
export type ShortLink = {
  /** Where the link lands: a free kit's landing page or the bio page. */
  to: { kit: string } | { page: "/from-instagram" };
};

export const shortLinks: Record<string, ShortLink> = {
  bio: { to: { page: "/from-instagram" } },
  "gmail-guide": { to: { kit: "animated-gmail-profile-picture" } },
};

export const campaignSchema = productSlugSchema.max(64);

/** The redirect target for /r/<slug>[?c=<reel-name>], or null for an unknown slug. */
export function shortLinkTarget(slug: string, campaign?: string | null): string | null {
  const link = Object.hasOwn(shortLinks, slug) ? shortLinks[slug] : undefined;
  if (!link) return null;
  const tag = campaignSchema.safeParse(campaign ?? "");
  const query = new URLSearchParams({
    utm_source: "instagram",
    utm_medium: "kit" in link.to ? "reel" : "bio",
    utm_campaign: tag.success ? tag.data : slug,
  });
  const path = "kit" in link.to ? `/get/${link.to.kit}` : link.to.page;
  return `${path}?${query}`;
}
