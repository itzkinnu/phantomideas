import AboutContent from "@/components/sections/AboutContent";
import Container from "@/components/ui/Container";
import { getAbout } from "@/lib/api";

export const metadata = {
  title: "About — Phantom",
  description: "We aren't defined by a medium. We're defined by ideas.",
};

export default async function AboutPage() {
  const about = await getAbout();

  return (
    <Container as="main" className="flex-1">
      <AboutContent initial={about} />
    </Container>
  );
}
