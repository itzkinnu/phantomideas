import Hero from "@/components/layout/Hero";
import WorkShowcase from "@/components/sections/WorkShowcase";
import About from "@/components/sections/About";
import Beliefs from "@/components/sections/Beliefs";
import Container from "@/components/ui/Container";

const WORKS = [
  {
    id: "work",
    label: "Fashion work",
    href: "/work/fashion",
    image: "/images/work-1.webp",
    imageWidth: 2752,
    imageHeight: 1536,
    imageAlt: "Fan in a Brasil FIFA World Cup jersey celebrating on a sofa",
    imagePosition: "center 34%",
    title: "SHEIN X FIFA",
    lines: [
      "Everybody was selling more space.",
      "So we decided to sell more time.",
    ],
    tag: "#GhostLogic:",
    tagline: "Elena and the art of Slow Living.",
  },
  {
    id: "design-work",
    label: "Design work",
    href: "/work/design",
    image: "/images/work-2.webp",
    imageWidth: 1376,
    imageHeight: 768,
    imageAlt: "Come Home to Sindh book cover in ochre with blue ink",
    title: "Come Home\nto Sindh",
    lines: [
      "Everybody was selling more space.",
      "So we decided to sell more time.",
    ],
    tag: "#GhostLogic:",
    tagline: "Elena and the art of Slow Living.",
  },
];

export default function Home() {
  return (
    <Container as="main" className="flex-1">
      <Hero />
      {WORKS.map((work) => (
        <WorkShowcase key={work.id} {...work} />
      ))}
      <About labelHref="/about" />
      <Beliefs />
    </Container>
  );
}
