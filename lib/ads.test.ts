import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

import { adPublisherId, adsEnabled, adsTxt, isAdRoute } from "./ads";

const id = "pub-1234567890123456";

describe("ads switch", () => {
  it("is OFF by default, and off without a valid publisher ID", () => {
    expect(adsEnabled(undefined, undefined)).toBe(false);
    expect(adsEnabled("false", id)).toBe(false);
    expect(adsEnabled("true", undefined)).toBe(false);
    expect(adsEnabled("true", "ca-pub-123")).toBe(false);
  });

  it("is ON only with the flag and a valid ID", () => {
    expect(adsEnabled("true", id)).toBe(true);
  });

  it("builds ads.txt only from a valid ID", () => {
    expect(adsTxt(adPublisherId(id))).toBe(`google.com, ${id}, DIRECT, f08c47fec0942fa0\n`);
    expect(adsTxt(adPublisherId("nonsense"))).toBeNull();
    expect(adsTxt(adPublisherId(undefined))).toBeNull();
  });
});

describe("where an ad may appear", () => {
  it("only on a single guide page", () => {
    expect(isAdRoute("/guides/name-your-reel-links")).toBe(true);
    for (const path of [
      "/",
      "/guides",
      "/checkout",
      "/checkout/success",
      "/library",
      "/library/continue",
      "/library/some-kit",
      "/free",
      "/get/some-kit",
      "/products/some-kit",
      "/from-instagram",
      "/admin",
      "/admin/login",
      "/privacy",
      "/terms",
      "/refund-policy",
      "/unsubscribe",
      "/data-deletion",
      "/not-a-page",
    ])
      expect(isAdRoute(path), path).toBe(false);
  });
});

/** Every source file under app/, components/ and lib/ that mentions an AdSlot component. */
function filesUsingAdSlot(dir: string, found: string[] = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) filesUsingAdSlot(path, found);
    else if (/\.(tsx?|mdx)$/.test(name) && !/\.test\./.test(name)) {
      if (/ad-slot|AdSlot/.test(readFileSync(path, "utf8"))) found.push(path);
    }
  }
  return found;
}

describe("AdSlot placement (fails if an ad slips onto a forbidden page)", () => {
  it("AdSlot is only used under app/(site)/guides", () => {
    const users = [
      ...filesUsingAdSlot("app"),
      ...filesUsingAdSlot("components").filter((f) => !f.startsWith(join("components", "ads"))),
      ...filesUsingAdSlot("lib"),
    ];
    for (const file of users) expect(file, file).toMatch(/^app[\\/]\(site\)[\\/]guides[\\/]/);
    expect(users.length).toBeGreaterThan(0);
  });

  it("no layout above a forbidden route uses it", () => {
    const layouts = ["app/layout.tsx", "app/(site)/layout.tsx"];
    for (const file of layouts) expect(readFileSync(file, "utf8")).not.toMatch(/AdSlot|ad-slot/);
  });
});
