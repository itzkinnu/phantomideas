import FadeIn from "@/components/ui/FadeIn";
import MediaCard from "@/components/ui/MediaCard";
import WarpGrid from "@/components/ui/WarpGrid";

// Placeholder imagery until the real belief cards are designed.
// Add `video: "/videos/<file>.mp4"` to a card to play it muted on hover.
// TODO: cards 2, 4 and 6 use dummy sample clips (public/videos/demo-*.mp4) — replace with real footage.
const CARDS = [
  { image: "/images/beliefs/belief-1.webp", alt: "A silhouette dissolving into mist in a dark studio" },
  { image: "/images/beliefs/belief-2.webp", alt: "Hands pulling a glowing thread out of fog", video: "/videos/demo-1.mp4" },
  { image: "/images/beliefs/belief-3.webp", alt: "A brutalist skyscraper rising out of morning fog" },
  { image: "/images/beliefs/belief-4.webp", alt: "A typewriter page curling into smoke", video: "/videos/demo-2.mp4" },
  { image: "/images/beliefs/belief-5.webp", alt: "A still ghost-like figure in a blurred city crowd" },
  { image: "/images/beliefs/belief-6.webp", alt: "A chess pawn casting the shadow of a king", video: "/videos/demo-3.mp4" },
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

    <WarpGrid
      as="ul"
      className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:mt-[min(4.43vw,85px)] lg:grid-cols-3 lg:gap-x-[min(4.43vw,85px)] lg:gap-y-[min(4.53vw,87px)]"
    >
      {CARDS.map((card, i) => (
        <FadeIn as="li" key={card.image} delay={(i % 3) * 120}>
          <MediaCard {...card} width={944} height={1104} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-472/552" />
        </FadeIn>
      ))}
    </WarpGrid>
  </section>
);

export default Beliefs;
