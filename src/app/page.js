import Hero from "@/components/layout/Hero";
import FeaturedWork from "@/components/sections/FeaturedWork";
import Container from "@/components/ui/Container";
import { getHome } from "@/lib/api";
import { HomeProvider } from "@/lib/live";

export default async function Home() {
  // Built with the current content, then refreshed from WordPress in the browser (see lib/live.jsx)
  const home = await getHome();

  return (
    <Container as="main" className="flex-1">
      <HomeProvider initial={home}>
        <Hero />
        <FeaturedWork />
      </HomeProvider>
    </Container>
  );
}
