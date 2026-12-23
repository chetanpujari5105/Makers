import { screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";

import { seedCategories } from "@/db/seed-data";
import { comingSoon } from "@/lib/catalogue/coming-soon";
import { detailsKindFor, productContentSchema } from "@/lib/catalogue/content-schema";
import { productSlugSchema } from "@/lib/validators";

vi.mock("@/lib/payments/razorpay", () => ({
  isCheckoutOpen: () => true,
  isTestCheckout: () => false,
}));

import { ProductPage } from "./product-page";

describe("Coming soon products", () => {
  it.each(comingSoon)("$slug can’t be bought, even while checkout is open", (product) => {
    document.body.innerHTML = renderToStaticMarkup(<ProductPage product={product} related={[]} />);
    const buttons = screen.getAllByRole("button", { name: "Coming soon", hidden: true });
    expect(buttons.length).toBeGreaterThanOrEqual(2);
    for (const button of buttons) expect(button).toBeDisabled();
    expect(screen.queryByRole("button", { name: "Get this", hidden: true })).toBeNull();
    expect(document.body).toHaveTextContent("Not on sale yet");
  });

  it.each(comingSoon)("$slug has complete, valid content at a flat ₹99", (product) => {
    expect(productSlugSchema.safeParse(product.slug).success).toBe(true);
    expect(product.priceInr).toBe(9900);
    expect(seedCategories.some((c) => c.slug === product.goalSlug)).toBe(true);
    expect(productContentSchema.parse(product.content).typeDetails.kind).toBe(
      detailsKindFor[product.productType],
    );
  });
});
