import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { productFormDefaults, readProductForm } from "@/lib/admin/product-form";
import { productContentSchema, youtubeId } from "@/lib/catalogue/content-schema";

import { YoutubeVideo } from "./youtube-video";

const url = productContentSchema.shape.videos;

describe("Example videos", () => {
  it("loads nothing from YouTube until play is pressed", async () => {
    const { container } = render(<YoutubeVideo id="abcdefghijk" title="Launch film" />);
    expect(container.querySelector("iframe")).toBeNull();
    expect(container.querySelector("img")!.getAttribute("src")).toMatch(/^\/_next\/image/);
    await userEvent.click(screen.getByRole("button", { name: "Play video: Launch film" }));
    expect(screen.getByTitle("Launch film")).toHaveAttribute(
      "src",
      expect.stringMatching(/^https:\/\/www\.youtube-nocookie\.com\/embed\/abcdefghijk\?/),
    );
  });

  it("accepts YouTube links only", () => {
    for (const ok of [
      "https://youtu.be/abcdefghijk",
      "https://youtu.be/abcdefghijk?si=xyz",
      "https://www.youtube.com/watch?v=abcdefghijk&t=3",
    ]) {
      expect(url.safeParse([{ title: "a", url: ok }]).success).toBe(true);
      expect(youtubeId(ok)).toBe("abcdefghijk");
    }
    for (const bad of [
      "javascript:alert(1)",
      "https://evil.test/watch?v=abcdefghijk",
      "https://youtu.be/short",
      "https://youtu.be/abcdefghijk/../x",
    ])
      expect(url.safeParse([{ title: "a", url: bad }]).success).toBe(false);
  });

  it("keeps the videos when the owner saves and reopens the admin form", () => {
    const form = new FormData();
    const line = "Launch film | https://youtu.be/abcdefghijk";
    for (const [key, value] of Object.entries({
      title: "Kit",
      slug: "kit",
      productType: "design_kit",
      goal: "create",
      level: "beginner",
      licenseType: "personal",
      version: "1.0",
      videos: line,
    }))
      form.set(key, value);
    const saved = readProductForm(form);
    if (!saved.ok) throw new Error(saved.message);
    expect(productFormDefaults(saved.values).videos).toBe(line);
  });
});
