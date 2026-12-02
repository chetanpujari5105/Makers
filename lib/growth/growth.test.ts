import { readFileSync } from "node:fs";

import { shortLinks, shortLinkTarget } from "./links";
import { utmFromSearch } from "./utm";

describe("UTM tags", () => {
  it("keeps clean lowercase labels", () => {
    expect(
      utmFromSearch("?utm_source=Instagram&utm_medium=reel&utm_campaign=gmail-guide-dec"),
    ).toEqual({ utmSource: "instagram", utmMedium: "reel", utmCampaign: "gmail-guide-dec" });
  });

  it("drops anything that is not a short label (formulas, spaces, long text)", () => {
    const tags = utmFromSearch(
      `?utm_source==HYPERLINK("x")&utm_medium=a b&utm_campaign=${"x".repeat(65)}`,
    );
    expect(tags).toEqual({ utmSource: undefined, utmMedium: undefined, utmCampaign: undefined });
  });

  it("is fine with no tags", () => {
    expect(utmFromSearch("")).toEqual({
      utmSource: undefined,
      utmMedium: undefined,
      utmCampaign: undefined,
    });
  });
});

describe("short links /r/<slug>", () => {
  it("redirects a kit to its landing page with tags, campaign defaulting to the slug", () => {
    expect(shortLinkTarget("gmail-guide")).toBe(
      "/get/animated-gmail-profile-picture?utm_source=instagram&utm_medium=reel&utm_campaign=gmail-guide",
    );
  });

  it("lets ?c= name one Reel, and ignores an unsafe value", () => {
    expect(shortLinkTarget("gmail-guide", "reel-12")).toContain("utm_campaign=reel-12");
    expect(shortLinkTarget("gmail-guide", "//evil.com")).toContain("utm_campaign=gmail-guide");
  });

  it("sends the bio link to the From Instagram page", () => {
    expect(shortLinkTarget("bio")).toBe(
      "/from-instagram?utm_source=instagram&utm_medium=bio&utm_campaign=bio",
    );
  });

  it("is a closed list: unknown slugs and object keys give null (no open redirect)", () => {
    expect(shortLinkTarget("nope")).toBeNull();
    expect(shortLinkTarget("constructor")).toBeNull();
    expect(shortLinkTarget("https://evil.com")).toBeNull();
  });

  it("every short link is in the GROWTH_PLAYBOOK table", () => {
    const playbook = readFileSync("docs/GROWTH_PLAYBOOK.md", "utf8");
    for (const slug of Object.keys(shortLinks)) expect(playbook).toContain(`/r/${slug}`);
  });
});
