import { existsSync } from "node:fs";
import { join } from "node:path";

import { getGuide, guides, publishedGuides, visibleGuides } from "@/content/guides";

// The owner approves guides by name. Add a slug here in the same change that sets its `draft: false`.
const ownerApproved: string[] = [
  "animated-gmail-profile-picture",
  "tell-me-about-yourself",
  "star-method-interview-answers",
  "one-page-resume-for-freshers",
  "follow-up-after-interview",
  "clip-gameplay-for-reels",
  "write-a-reel-hook",
  "name-files-and-folders",
];

describe("guides", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("publishes only the guides the owner approved by name", () => {
    expect(publishedGuides.map((g) => g.slug).sort()).toEqual([...ownerApproved].sort());
  });

  it("have a byline and date", () => {
    for (const guide of guides) {
      expect(guide.author).not.toBe("");
      expect(guide.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("have unique slugs, and unique section ids within each guide (table-of-contents anchors)", () => {
    expect(new Set(guides.map((g) => g.slug)).size).toBe(guides.length);
    for (const guide of guides) {
      expect(new Set(guide.sections.map((s) => s.id)).size, guide.slug).toBe(guide.sections.length);
    }
  });

  it("use images that exist, with alt text and a caption", () => {
    for (const figure of guides.flatMap((g) => g.sections.flatMap((s) => s.figures ?? []))) {
      expect(existsSync(join(process.cwd(), "public", figure.src)), figure.src).toBe(true);
      expect(figure.alt).not.toBe("");
      expect(figure.caption).not.toBe("");
    }
  });

  it("hide drafts on production and show them on previews for owner review", () => {
    const draft = guides.find((g) => g.draft);
    expect(draft).toBeDefined();

    vi.stubEnv("VERCEL_ENV", "production");
    expect(getGuide(draft!.slug)).toBeNull();
    expect(visibleGuides().every((g) => !g.draft)).toBe(true);

    vi.stubEnv("VERCEL_ENV", "preview");
    expect(getGuide(draft!.slug)?.slug).toBe(draft!.slug);
    expect(visibleGuides()).toHaveLength(guides.length);
  });
});
