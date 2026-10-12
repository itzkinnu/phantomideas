"use client";

import FadeIn from "@/components/ui/FadeIn";
import SectionLabel from "@/components/ui/SectionLabel";
import { useHome } from "@/lib/live";

// Used when the WordPress API is unreachable
const FALLBACK_PARAGRAPHS = [
  "We aren't defined by a medium. We're defined by ideas. And an idea, in its purest form, is but a phantom.  It can come out of nowhere. Take any form or format. Some ideas take the shape of a 20-storey skyrise built on a human need. Some take the form of a 20-second Instagram reel for a fashion brand. Some become a love song written by an algorithm. Some become a manifesto for a University that doesn’t like advertising.",
  "Whatever the idea is, our job is to hunt it. Drag it out of the mist. Define its contours. Give it teeth.  And release it into a world that's too busy scrolling to suspect that their attention is just about to be ambushed.",
];

// Rich-text body from WordPress (paragraphs, bold, links). Trusted admin-authored HTML.
const RICH_TEXT =
  "space-y-[1.2em] [&_a]:underline [&_a]:underline-offset-4 [&_a]:transition-opacity [&_a]:hover:opacity-60";

const About = ({ labelHref }) => {
  const about = useHome()?.about;
  const label = about?.label || "About us";
  const title = about?.title || "What is Phantom?";
  const columns = about
    ? [about.left_content, about.right_content].filter(Boolean)
    : null;

  return (
    <section id="about" className="scroll-mt-6 pt-14 lg:pt-[min(3.33vw,64px)]">
      <FadeIn>
        <SectionLabel href={labelHref}>{label}</SectionLabel>
      </FadeIn>

      <div className="pt-20 lg:px-[5.83%] lg:pt-[min(8.9vw,173px)]">
        <FadeIn
          as="h2"
          className="text-4xl font-bold sm:text-5xl lg:text-[min(4.43vw,85px)]"
        >
          {title}
        </FadeIn>

        <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-x-[6%] lg:mt-[min(2.6vw,50px)]">
          {columns
            ? columns.map((html, i) => (
                <FadeIn
                  key={i}
                  delay={100 + i * 150}
                  className={`text-base leading-relaxed font-medium lg:text-[min(1.25vw,24px)] lg:leading-[1.46] ${RICH_TEXT}`}
                  dangerouslySetInnerHTML={{ __html: html }}
                />
              ))
            : FALLBACK_PARAGRAPHS.map((text, i) => (
                <FadeIn
                  as="p"
                  key={i}
                  delay={100 + i * 150}
                  className="text-base leading-relaxed font-medium whitespace-pre-wrap lg:text-[min(1.25vw,24px)] lg:leading-[1.46]"
                >
                  {text}
                </FadeIn>
              ))}
        </div>
      </div>
    </section>
  );
};

export default About;
