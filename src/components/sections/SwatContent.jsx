"use client";

import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";
import { asset } from "@/lib/asset";
import { useLive } from "@/lib/live";

// Built-in copy from the design, used for any part the WordPress SWAT page leaves empty (or if the API is down).
const INTRO = [
  "Maybe your brand is running low on mojo.",
  "Maybe your launch day just moved up.",
  "Maybe you’re getting the clicks but not the customers.",
  "Maybe the problem isn’t the media spend, but what you’re spending it on.",
  "Maybe your competitor just pulled a fast one.",
  "Maybe you’re testing everything except a genuinely good idea.",
  "Maybe your brand needs refreshing, rethinking, relaunching.",
  "Re-whatever.",
  "Maybe you need SWAT.",
  "Now.",
];

const STEPS = [
  {
    title: "1. YOU CALL.",
    text: "Something’s up. Something’s stuck. Something needs fixing. Tell us what’s wrong.",
  },
  {
    title: "2. WE RESPOND.",
    text: "No long briefings. No endless meetings. Just a quick conversation to get to the heart of the problem.",
  },
  {
    title: "3. WE GET MOVING.",
    text: "Within 48 hours, we open up a few windows. Fresh perspectives, new directions, exciting ways forward.",
  },
  {
    title: "SMALL FEE. BIG POSSIBILITIES.",
    text: "SWAT is a paid, rapid-response service, with a modest fee for the initial engagement and creative thinking. Should you wish to take any of our ideas further, we’ll agree on the scope and fees for the next phase.",
  },
  {
    title: "PHANTOM SWAT",
    text: "For all your creative emergencies.",
  },
];

const HERO = { tagline: "Don’t sweat it.", title: "S.W.A.T.", suffix: "Strategic Wildcard Action Team" };
const CALL = {
  label: "CALL",
  phone: "98765 56789",
  phone_link: "tel:+919876556789",
  note: "For all your creative emergencies.",
};

// The API's list items may be plain strings or objects; accept either
const lineText = (item) =>
  typeof item === "string" ? item : item?.text || item?.line || item?.content;
const toStep = (step) => ({
  title: step?.title || step?.heading,
  text: step?.text || step?.description || step?.content,
});

const BODY = "text-base leading-[1.46] font-medium lg:text-[min(1.25vw,24px)]";
const HEADING =
  "text-4xl font-bold sm:text-5xl lg:text-[min(4.43vw,85px)] lg:leading-[1.1]";

const SwatContent = ({ initial }) => {
  const swat = useLive("/swat", initial);
  const hero = {
    tagline: swat?.hero?.tagline || HERO.tagline,
    title: swat?.hero?.title || HERO.title,
    suffix: swat?.hero?.suffix || HERO.suffix,
    image: swat?.hero?.image?.url ? swat.hero.image : null,
  };
  // "S.W.A.T." uses the designed wordmark; any other title is set as large text
  const isSwatWordmark =
    hero.title.replace(/[^a-z]/gi, "").toUpperCase() === "SWAT";
  const intro = swat?.intro?.map(lineText).filter(Boolean);
  const lines = intro?.length ? intro : INTRO;
  const steps = swat?.how_it_works?.steps?.map(toStep).filter((s) => s.title);
  const howSteps = steps?.length ? steps : STEPS;
  const howHeading = swat?.how_it_works?.heading || "How does SWAT work?";
  const call = {
    label: swat?.call?.label || CALL.label,
    phone: swat?.call?.phone || CALL.phone,
    href: swat?.call?.phone
      ? swat.call.phone_link || CALL.phone_link
      : CALL.phone_link,
  };

  return (
    <>
      <section
        aria-label="SWAT"
        className="relative aspect-4/3 overflow-hidden bg-black sm:aspect-video lg:aspect-1800/894"
      >
        <Image
          src={hero.image?.url || asset("/images/swat-hero.webp")}
          alt={hero.image?.alt || ""}
          fill
          sizes="(min-width: 1920px) 1800px, 94vw"
          preload
          className="object-cover"
        />

        <div className="absolute bottom-[8%] left-[5.4%] lg:top-[53%] lg:bottom-auto">
          <FadeIn>
            <Image
              src={asset("/images/logo.svg")}
              alt="Phantom"
              width={160}
              height={40}
              className="ml-[2%] h-auto w-20 brightness-0 invert sm:w-28 lg:w-[min(8.9vw,160px)]"
            />
            <div className="mt-1 lg:mt-[min(0.8vw,15px)]">
              {isSwatWordmark ? (
                <Image
                  src={asset("/images/swat-logo.svg")}
                  alt={hero.title}
                  width={461}
                  height={134}
                  className="h-auto w-36 sm:w-56 lg:w-[min(24vw,461px)]"
                />
              ) : (
                <span className="text-5xl leading-none font-bold text-white italic sm:text-7xl lg:text-[min(8vw,153px)]">
                  {hero.title}
                </span>
              )}
            </div>
            <p className="mt-2 whitespace-nowrap ml-[2%] text-lg leading-none font-normal text-white italic sm:text-2xl lg:mt-[min(0.9vw,17px)] lg:text-[min(2.56vw,46px)]">
              {hero.suffix}
            </p>
          </FadeIn>
        </div>
      </section>

      <div className="lg:px-[5.83%]">
        <FadeIn
          className={`${BODY} space-y-[1.46em] pt-14 lg:pt-[min(2.7vw,52px)]`}
        >
          {lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </FadeIn>

        <hr className="mt-10 border-0 border-t border-black/50 lg:mt-[min(1.7vw,32px)]" />

        <FadeIn as="h2" className={`${HEADING} pt-8 lg:pt-[min(2.2vw,43px)]`}>
          {howHeading}
        </FadeIn>

        <FadeIn
          delay={100}
          className={`${BODY} mt-6 max-w-[731px] space-y-[1.46em] lg:mt-[min(3.3vw,64px)]`}
        >
          {howSteps.map(({ title, text }) => (
            <div key={title}>
              <p className="font-bold">{title}</p>
              <p>{text}</p>
            </div>
          ))}
        </FadeIn>

        <FadeIn
          delay={100}
          className="mt-20 pb-6 lg:mt-[min(7.3vw,140px)] lg:pb-[min(13vw,250px)]"
        >
          <a
            href={call.href}
            className="inline-flex items-baseline gap-3 font-bold transition-opacity duration-300 hover:opacity-60"
          >
            <span className="text-xl lg:text-[min(1.67vw,32px)]">
              {call.label}
            </span>
            <span className="text-4xl sm:text-5xl lg:text-[min(4.43vw,85px)]">
              {call.phone}
            </span>
          </a>
          <p className="mt-3 text-xl font-bold lg:mt-[min(1vw,19px)] lg:text-[min(1.67vw,32px)]">
            {CALL.note}
          </p>
        </FadeIn>
      </div>
    </>
  );
};

export default SwatContent;
