/*
 * Guides: long, useful articles (the only pages that may ever carry ads).
 * Everything here is original writing by the owner's team; never paste third-party
 * text. A guide stays `draft: true` (noindex, no sitemap entry, not linked
 * from the site) until the owner approves it.
 * Adapting material from anyone else needs the credit/permission note in
 * docs/DECISIONS.md first.
 */
export type Guide = {
  slug: string;
  title: string;
  summary: string;
  author: string;
  /** ISO date (YYYY-MM-DD) of the last real change. */
  updated: string;
  draft: boolean;
  sections: { id: string; heading: string; paragraphs: string[] }[];
};

export const guides: readonly Guide[] = [
  {
    slug: "name-your-reel-links",
    title: "How to name your Reel links so you can see which one worked",
    summary:
      "A simple naming habit for UTM tags, so each Instagram post tells you how many people claimed a kit.",
    author: "Chetan Pujari",
    updated: "2026-12-02",
    draft: true,
    sections: [
      {
        id: "why",
        heading: "Why name your links",
        paragraphs: [
          "If every Reel points to the same address, you only learn that people arrived, never which post sent them. A tag added to the end of the link fixes that.",
        ],
      },
      {
        id: "three-tags",
        heading: "The three tags to use",
        paragraphs: [
          "UTM tags are three short labels added to a link: utm_source (where the click came from, for example instagram), utm_medium (the kind of place, for example reel or bio) and utm_campaign (your name for this post).",
          "Use only lowercase letters, numbers and hyphens, and keep each label short. Pick a pattern once, such as the topic and the month, and reuse it.",
        ],
      },
      {
        id: "example",
        heading: "An example",
        paragraphs: [
          "A link for a Reel about a free guide could end with ?utm_source=instagram&utm_medium=reel&utm_campaign=gmail-guide-dec. Share the short link for the kit and add ?c=gmail-guide-dec to name that one Reel.",
        ],
      },
      {
        id: "read",
        heading: "Reading the results",
        paragraphs: [
          "In the owner admin, open Leads and look at the campaign column. The campaign with the most free-kit claims is the post worth repeating.",
        ],
      },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug) ?? null;
}
