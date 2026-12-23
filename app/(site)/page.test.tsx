import { screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";

import { goals } from "@/lib/brand";
import type { ProductSummary } from "@/lib/catalogue/types";

const catalogue = vi.hoisted(() => ({
  getFeatured: vi.fn(),
  getCatalogue: vi.fn(),
  getShownGoals: vi.fn(),
}));
vi.mock("@/lib/catalogue/catalogue", () => catalogue);

import HomePage from "./page";

const product = (slug: string, isFree = false): ProductSummary => ({
  slug,
  title: `Title ${slug}`,
  tagline: "Tagline",
  productType: "pdf",
  level: "beginner",
  isFree,
  priceInr: isFree ? null : 9900,
  setupTimeMinutes: 10,
  goalSlug: "work-smarter",
  categoryName: "Work Smarter",
  coverImage: null,
  isSample: false,
});

async function renderHome(data: {
  featured?: ProductSummary[];
  free?: ProductSummary[];
  paid?: ProductSummary[];
  goalCount?: number;
}) {
  catalogue.getFeatured.mockResolvedValue(data.featured ?? []);
  catalogue.getCatalogue.mockImplementation(async ({ cost }: { cost: string }) => ({
    items: (cost === "free" ? data.free : data.paid) ?? [],
  }));
  catalogue.getShownGoals.mockResolvedValue(goals.slice(0, data.goalCount ?? 0));
  // The server HTML: what visitors and search engines receive first.
  document.body.innerHTML = renderToStaticMarkup(await HomePage());
}

const nothingYet = /nothing has been published yet/i;

describe("Home page", () => {
  it("shows the paid products when none is featured, never “nothing published”", async () => {
    await renderHome({ paid: [product("paid-kit")], free: [product("free-kit", true)] });
    expect(screen.queryByText(nothingYet)).toBeNull();
    const featured = screen.getByRole("region", { name: "Featured resources" });
    expect(featured).toHaveTextContent("Title paid-kit");
    expect(featured).not.toHaveTextContent("Title free-kit");
  });

  it("prefers the products the owner featured", async () => {
    await renderHome({ featured: [product("chosen")], paid: [product("other")] });
    const featured = screen.getByRole("region", { name: "Featured resources" });
    expect(featured).toHaveTextContent("Title chosen");
    expect(featured).not.toHaveTextContent("Title other");
  });

  it("leaves the featured section out when only free products exist", async () => {
    await renderHome({ free: [product("free-kit", true)] });
    expect(screen.queryByText(nothingYet)).toBeNull();
    expect(screen.queryByRole("region", { name: "Featured resources" })).toBeNull();
  });

  it("says so honestly when the shop is empty", async () => {
    await renderHome({});
    expect(screen.getByText(nothingYet)).toBeInTheDocument();
  });

  it("lists goals only when there is more than one with products", async () => {
    await renderHome({ paid: [product("paid-kit")], goalCount: 1 });
    expect(screen.queryByRole("region", { name: "Start with a goal" })).toBeNull();
  });
});
