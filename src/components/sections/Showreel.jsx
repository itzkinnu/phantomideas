import FadeIn from "@/components/ui/FadeIn";
import { asset } from "@/lib/asset";

// Showreel block (same footprint as the home hero). Pass `video` once the reel exists.
const Showreel = ({ video, poster }) => (
  <FadeIn as="section" id="showreel" className="relative grid aspect-1800/894 place-items-center overflow-hidden bg-placeholder">
    {video ? (
      <video
        src={asset(video)}
        poster={asset(poster)}
        autoPlay
        muted
        loop
        playsInline
        aria-label="Phantom showreel"
        className="absolute inset-0 size-full object-cover"
      />
    ) : (
      <p className="text-2xl font-bold lg:text-[min(2.08vw,40px)]">SHOWREEL</p>
    )}
  </FadeIn>
);

export default Showreel;
