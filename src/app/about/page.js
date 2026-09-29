import About from "@/components/sections/About";
import Beliefs from "@/components/sections/Beliefs";
import Container from "@/components/ui/Container";

export const metadata = {
  title: "About — Phantom",
  description: "We aren't defined by a medium. We're defined by ideas.",
};

export default function AboutPage() {
  return (
    <Container as="main" className="flex-1">
      <About />
      <Beliefs />
    </Container>
  );
}
