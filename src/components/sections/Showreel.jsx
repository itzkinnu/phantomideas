"use client";

import HeroSlider from "@/components/layout/HeroSlider";
import FadeIn from "@/components/ui/FadeIn";
import { useLive } from "@/lib/live";

// Work page banner: the slides come from WordPress (sliders/work), same footprint as the home hero.
const Showreel = ({ initial }) => {
  const slides = useLive("/sliders/work", initial)?.slides;

  if (!slides?.length) {
    return (
      <FadeIn
        as="section"
        id="showreel"
        className="relative grid aspect-1800/894 place-items-center overflow-hidden bg-placeholder"
      >
        <p className="text-2xl font-bold lg:text-[min(2.08vw,40px)]">
          SHOWREEL
        </p>
      </FadeIn>
    );
  }

  return (
    <HeroSlider slides={slides} id="showreel" swatLogo={false} className="" />
  );
};

export default Showreel;
