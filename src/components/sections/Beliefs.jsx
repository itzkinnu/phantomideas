"use client";

import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import MediaCard from "@/components/ui/MediaCard";
import WarpGrid from "@/components/ui/WarpGrid";
import { useHome } from "@/lib/live";

// Used when the WordPress API is unreachable (placeholder imagery, dummy clips in public/videos).
const FALLBACK_CARDS = [
  {
    image: "/images/beliefs/belief-1.webp",
    alt: "A silhouette dissolving into mist in a dark studio",
  },
  {
    image: "/images/beliefs/belief-2.webp",
    alt: "Hands pulling a glowing thread out of fog",
    video: "/videos/demo-1.mp4",
  },
  {
    image: "/images/beliefs/belief-3.webp",
    alt: "A brutalist skyscraper rising out of morning fog",
  },
  {
    image: "/images/beliefs/belief-4.webp",
    alt: "A typewriter page curling into smoke",
    video: "/videos/demo-2.mp4",
  },
  {
    image: "/images/beliefs/belief-5.webp",
    alt: "A still ghost-like figure in a blurred city crowd",
  },
  {
    image: "/images/beliefs/belief-6.webp",
    alt: "A chess pawn casting the shadow of a king",
    video: "/videos/demo-3.mp4",
  },
];

// API item -> MediaCard props. File videos play on hover; YouTube/Vimeo embeds play on click.
const toCard = ({ image, title, description, link, video }) => ({
  image: image?.url || video?.poster?.url || "",
  alt: image?.alt || video?.poster?.alt || title,
  video:
    video?.source === "file" || video?.provider === "file"
      ? video.url
      : undefined,
  embedUrl: video?.embed_url || undefined,
  title,
  description,
  link: link?.text && link?.url ? link : null,
});

const Beliefs = () => {
  const beliefs = useHome()?.beliefs;
  const items = beliefs?.items;
  const cards = items?.length ? items.map(toCard) : FALLBACK_CARDS;
  const heading = beliefs?.heading || "What do we believe?";
  const description = beliefs?.description; // HTML from WordPress; empty -> built-in copy

  return (
    <section className="pt-20 lg:px-[5.83%] lg:pt-[min(7vw,135px)]">
      <FadeIn
        as="h2"
        className="text-4xl font-bold sm:text-5xl lg:text-[min(4.43vw,85px)]"
      >
        {heading}
      </FadeIn>

      <FadeIn
        delay={100}
        className="mt-4 text-base leading-relaxed lg:mt-[min(1vw,19px)] lg:text-[min(1.25vw,24px)] lg:leading-[1.46]"
      >
        {description ? (
          <div
            className="space-y-[1.2em] [&_a]:underline [&_a]:underline-offset-4"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        ) : (
          <>
            <p>Conventional logic gets you conventional results.</p>
            <p>
              We believe in <strong className="font-bold">#GhostLogic.</strong>
            </p>
          </>
        )}
      </FadeIn>

      <WarpGrid
        as="ul"
        className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:mt-[min(4.43vw,85px)] lg:grid-cols-3 lg:gap-x-[min(4.43vw,85px)] lg:gap-y-[min(4.53vw,87px)]"
      >
        {cards.map(({ title, description, link, ...card }, i) => (
          <FadeIn as="li" key={i} delay={(i % 3) * 120}>
            <MediaCard
              {...card}
              width={944}
              height={1104}
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="aspect-472/552"
            />
            {(title || description || link) && (
              <div className="mt-4 lg:mt-[min(1vw,19px)]">
                {title && (
                  <h3 className="text-xl font-bold lg:text-[min(1.67vw,32px)]">
                    {title}
                  </h3>
                )}
                {description && (
                  <p className="mt-2 text-base leading-snug lg:text-[min(1.04vw,20px)]">
                    {description}
                  </p>
                )}
                {/* {link && (
                  <Link
                    href={link.url}
                    className="mt-3 inline-block font-bold underline underline-offset-4 transition-opacity hover:opacity-60"
                  >
                    {link.text}
                  </Link>
                )} */}
              </div>
            )}
          </FadeIn>
        ))}
      </WarpGrid>
    </section>
  );
};

export default Beliefs;
