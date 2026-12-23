import { render, screen, within } from "@testing-library/react";

import { goals } from "@/lib/brand";
import { parseCatalogueFilters } from "@/lib/catalogue/filters";

import { ExploreFilters } from "./explore-filters";

describe("Explore filters", () => {
  it("offers only the goals it is given, as chips and in the menu", () => {
    const shown = goals.filter((goal) => goal.slug === "work-smarter");
    const { container } = render(
      <ExploreFilters filters={parseCatalogueFilters({})} goals={shown} />,
    );
    const chips = within(screen.getByRole("navigation", { name: "Goals" })).getAllByRole("link");
    expect(chips.map((chip) => chip.textContent)).toEqual(["Everything", "Work Smarter"]);
    const options = [...container.querySelectorAll("#explore-goal option")];
    expect(options.map((option) => option.textContent)).toEqual(["Any", "Work Smarter"]);
  });
});
