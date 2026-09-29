import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";

// Placeholder imagery until the real belief cards are designed
const CARDS = [
  { src: "/images/beliefs/belief-1.webp", alt: "A silhouette dissolving into mist in a dark studio" },
  { src: "/images/beliefs/belief-2.webp", alt: "Hands pulling a glowing thread out of fog" },
  { src: "/images/beliefs/belief-3.webp", alt: "A brutalist skyscraper rising out of morning fog" },
  { src: "/images/beliefs/belief-4.webp", alt: "A typewriter page curling into smoke" },
  { src: "/images/beliefs/belief-5.webp", alt: "A still ghost-like figure in a blurred city crowd" },
  { src: "/images/beliefs/belief-6.webp", alt: "A chess pawn casting the shadow of a king" },
];

const Beliefs = () => (
  <section className="pt-20 lg:px-[5.83%] lg:pt-[min(7vw,135px)]">
    <FadeIn as="h2" className="text-4xl font-bold sm:text-5xl lg:text-[min(4.43vw,85px)]">
      What do we believe?
    </FadeIn>

    <FadeIn delay={100} className="mt-4 text-base leading-relaxed lg:mt-[min(1vw,19px)] lg:text-[min(1.25vw,24px)] lg:leading-[1.46]">
      <p>Conventional logic gets you conventional results.</p>
      <p>
        We believe in <strong className="font-bold">#GhostLogic.</strong>
      </p>
    </FadeIn>

    <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:mt-[min(4.43vw,85px)] lg:grid-cols-3 lg:gap-x-[min(4.43vw,85px)] lg:gap-y-[min(4.53vw,87px)]">
      {CARDS.map(({ src, alt }, i) => (
        <FadeIn as="li" key={src} delay={(i % 3) * 120} className="overflow-hidden bg-placeholder">
          <Image
            src={src}
            alt={alt}
            width={944}
            height={1104}
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="aspect-472/552 h-auto w-full object-cover transition-transform duration-1200 ease-reveal hover:scale-[1.04]"
          />
        </FadeIn>
      ))}
    </ul>
  </section>
);

export default Beliefs;
