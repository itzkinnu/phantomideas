import HeroSlider from "@/components/layout/HeroSlider";
import { getHome } from "@/lib/api";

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

const Hero = async () => {
  const home = await getHome();
  const slides = home?.hero?.slides?.length
    ? home.hero.slides
    : FALLBACK_SLIDES;
  return <HeroSlider slides={slides} />;
};

export default Hero;
