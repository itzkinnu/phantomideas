import About from "@/components/sections/About";
import Beliefs from "@/components/sections/Beliefs";
import Container from "@/components/ui/Container";
import { getHome } from "@/lib/api";
import { HomeProvider } from "@/lib/live";

export const metadata = {
  title: "About — Phantom",
  description: "We aren't defined by a medium. We're defined by ideas.",
};

export default async function AboutPage() {
  const home = await getHome();

  return (
    <Container as="main" className="flex-1">
      <HomeProvider initial={home}>
        <About />
        <Beliefs />
      </HomeProvider>
    </Container>
  );
}
