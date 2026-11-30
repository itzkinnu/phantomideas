"use client";

import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";
import { useLive } from "@/lib/live";

// Rich-text body from WordPress (paragraphs, bold, links). Trusted admin-authored HTML.
const RICH_TEXT =
  "text-base lg:text-[min(1.04vw,20px)] [&_a]:underline [&_a]:underline-offset-4 [&_a]:transition-opacity [&_a]:hover:opacity-60 [&_p]:whitespace-pre-line";

// Paragraph spacing and line height per variant; "tight" is the last section, set solid
const SPACING = {
  normal: "space-y-[1.2em] leading-relaxed lg:leading-[1.46]",
  // A paragraph that is only a bold line starts a new group: add a gap before it (not the first one)
  tight:
    "leading-[1.5] [&_p:not(:first-child):has(>strong:only-child)]:mt-[1.5em]",
};

const HEADING =
  "text-4xl font-bold sm:text-5xl lg:text-[min(4.43vw,85px)] lg:leading-[1.1]";

// Top banner: video (file or YouTube/Vimeo embed) if set, otherwise the image, otherwise an empty black block
const Banner = ({ hero }) => {
  const video = hero?.video;
  const image = hero?.image;
  const frame = "aspect-video bg-black lg:aspect-1800/894";

  if (
    video?.url &&
    (video.source === "file" || video.provider === "file" || !video.embed_url)
  ) {
    return (
      <div className={frame}>
        <video
          src={video.url}
          poster={video.poster?.url || image?.url || undefined}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="size-full object-cover"
        />
      </div>
    );
  }
  if (video?.embed_url) {
    const src = `${video.embed_url}${video.embed_url.includes("?") ? "&" : "?"}autoplay=1&mute=1&loop=1`;
    return (
      <div className={frame}>
        <iframe
          src={src}
          title={image?.alt || "About Phantom"}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="size-full"
        />
      </div>
    );
  }
  if (image?.url) {
    return (
      <div className={`relative ${frame}`}>
        <Image
          src={image.url}
          alt={image.alt || ""}
          fill
          sizes="100vw"
          preload
          className="object-cover"
        />
      </div>
    );
  }
  return <div className={frame} />;
};

const Body = ({ html, delay = 100, spacing = "normal" }) =>
  html ? (
    <FadeIn
      delay={delay}
      className={`${RICH_TEXT} ${SPACING[spacing]}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  ) : null;

const AboutContent = ({ initial }) => {
  const about = useLive("/about", initial);
  const who = about?.who_we_are;
  const how = about?.how_we_work;
  const different = about?.what_makes_us_different;

  return (
    <>
      <Banner hero={about?.hero} />

      <div className="space-y-20 pb-20 lg:space-y-[min(8.4vw,161px)] lg:px-[5.83%] lg:pb-[min(8vw,153px)]">
        {(who?.heading || who?.content) && (
          <section className="grid gap-8 pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] lg:gap-x-[6%] lg:pt-[min(4.5vw,86px)]">
            <FadeIn as="h2" className={HEADING}>
              {who.heading}
            </FadeIn>
            <Body html={who.content} />
          </section>
        )}

        {(how?.heading || how?.content || how?.image?.url) && (
          <section className="grid gap-10 lg:grid-cols-2 lg:gap-x-[6%]">
            <div className="space-y-8 lg:space-y-[min(2vw,38px)]">
              <FadeIn as="h2" className={HEADING}>
                {how.heading}
              </FadeIn>
              <Body html={how.content} />
            </div>
            {how.image?.url && (
              <FadeIn delay={150}>
                <Image
                  src={how.image.url}
                  alt={how.image.alt || ""}
                  width={how.image.width || 800}
                  height={how.image.height || 1000}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="h-auto w-full object-cover"
                />
              </FadeIn>
            )}
          </section>
        )}

        {(different?.heading || different?.content) && (
          <section className="grid gap-8 lg:grid-cols-[max-content_minmax(0,1fr)] lg:gap-x-[6%]">
            {/* Two lines on desktop: the last word drops to the second line ("What makes us / different") */}
            <FadeIn as="h2" className={HEADING}>
              {(() => {
                const words = (different.heading || "").trim().split(/\s+/);
                const last = words.pop();
                return words.length ? (
                  <>
                    <span className="lg:whitespace-nowrap">{words.join(" ")}</span>{" "}
                    <span className="lg:block">{last}</span>
                  </>
                ) : (
                  last
                );
              })()}
            </FadeIn>
            <Body html={different.content} spacing="tight" />
          </section>
        )}
      </div>
    </>
  );
};

export default AboutContent;
