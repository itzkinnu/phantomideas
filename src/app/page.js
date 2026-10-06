import Hero from "@/components/layout/Hero";
import FeaturedWork from "@/components/sections/FeaturedWork";
import About from "@/components/sections/About";
import Beliefs from "@/components/sections/Beliefs";
import Container from "@/components/ui/Container";

export default function Home() {
  return (
    <Container as="main" className="flex-1">
      <Hero />
      <FeaturedWork />
      <About labelHref="/about" />
      <Beliefs />
    </Container>
  );
}
