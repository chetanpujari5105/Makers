import { guides } from "@/content/guides";

describe("guides", () => {
  it("stay drafts (noindex) until the owner approves, and have a byline and date", () => {
    for (const guide of guides) {
      expect(guide.draft, guide.slug).toBe(true);
      expect(guide.author).not.toBe("");
      expect(guide.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});
