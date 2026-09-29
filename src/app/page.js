import Hero from "@/components/layout/Hero";
import WorkShowcase from "@/components/sections/WorkShowcase";
import About from "@/components/sections/About";
import Beliefs from "@/components/sections/Beliefs";
import Container from "@/components/ui/Container";
import { WORKS, workHref } from "@/data/works";

// Home features one project per discipline, each linking to the filtered Work page
const FEATURED = [
  { ...WORKS[0], id: "work", label: "Fashion work", href: "/work?industry=Fashion", detailHref: workHref(WORKS[0]) },
  { ...WORKS[1], id: "design-work", label: "Design work", href: "/work?category=Design", detailHref: workHref(WORKS[1]) },
];

export default function Home() {
  return (
    <Container as="main" className="flex-1">
      <Hero />
      {FEATURED.map((work) => (
        <WorkShowcase key={work.id} {...work} />
      ))}
      <About labelHref="/about" />
      <Beliefs />
    </Container>
  );
}
