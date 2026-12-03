"use client";

import HeroSlider from "@/components/layout/HeroSlider";
import { useHome } from "@/lib/live";

// Used when the WordPress API is unreachable
const FALLBACK_SLIDES = [
  {
    eyebrow: "",
    title: "Stuck? We'll have ideas on your desk in 48 hours.",
    description: "",
    cta: { text: "Get in touch", url: "/contact" },
    background_image: { url: "" },
    background_video: { url: "" },
  },
];

const Hero = () => {
  const home = useHome();
  const slides = home?.hero?.slides?.length
    ? home.hero.slides
    : FALLBACK_SLIDES;
  return <HeroSlider slides={slides} hideLogo />;
};

export default Hero;
