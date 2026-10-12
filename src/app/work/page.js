import { Suspense } from "react";
import Showreel from "@/components/sections/Showreel";
import WorkBrowser, {
  WorkBrowserView,
} from "@/components/sections/WorkBrowser";
import Container from "@/components/ui/Container";
import { getSlider, getWorks, getWorksPage } from "@/lib/api";

export const metadata = {
  title: "Work — Phantom",
  description: "Ideas that took the shape of films, books, campaigns and more.",
};

export default async function WorkPage() {
  const [initial, works, slider] = await Promise.all([
    getWorksPage(),
    getWorks(),
    getSlider("work"),
  ]);

  // Filter options (name + slug) from every post's terms
  const termsOf = (key) =>
    [
      ...new Map(
        works.flatMap((work) => work[key]).map((t) => [t.slug, t]),
      ).values(),
    ]
      .map(({ name, slug }) => ({ name, slug }))
      .sort((a, b) => a.name.localeCompare(b.name));
  const terms = {
    industries: termsOf("industries"),
    categories: termsOf("categories"),
  };

  return (
    <Container as="main" className="flex-1">
      <Showreel initial={slider} />
      {/* The prerendered HTML shows the full list; the URL filters apply once the page hydrates */}
      <Suspense fallback={<WorkBrowserView terms={terms} data={initial} />}>
        <WorkBrowser terms={terms} initial={initial} />
      </Suspense>
    </Container>
  );
}
