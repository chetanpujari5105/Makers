import { HomeView } from "@/components/home/home-view";
import { getCatalogue, getFeatured, getShownGoals } from "@/lib/catalogue/catalogue";

/* Homepage: the approved layout (/design-preview/home) on published products only. */
export default async function HomePage() {
  const [featured, free, paid, goals] = await Promise.all([
    getFeatured(),
    getCatalogue({ cost: "free", sort: "newest" }),
    getCatalogue({ cost: "paid", sort: "newest" }),
    getShownGoals(),
  ]);
  return (
    <HomeView
      // Nothing ticked "Feature on the home page": show the newest paid products instead.
      featured={featured.length > 0 ? featured : paid.items.slice(0, 6)}
      free={free.items.slice(0, 4)}
      goals={goals}
    />
  );
}
