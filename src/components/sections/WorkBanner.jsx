"use client";

import Image from "next/image";
import { useState } from "react";
import PlayButton from "@/components/ui/PlayButton";
import { asset } from "@/lib/asset";

const SIZES = "(min-width: 1920px) 1800px, 94vw";

/**
 * Case study banner. An image banner is just the image; a video banner shows its
 * poster with the play button and plays inline, with sound and controls, on click.
 */
const WorkBanner = ({ media }) => {
  const [playing, setPlaying] = useState(false);
  const isVideo = media.type === "video";
  const poster = isVideo ? media.poster : media.src;

  if (playing && media.embedUrl) {
    return (
      <div className="aspect-1800/894 bg-black">
        <iframe
          src={`${media.embedUrl}${media.embedUrl.includes("?") ? "&" : "?"}autoplay=1`}
          title={media.alt || "Video"}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="size-full"
        />
      </div>
    );
  }

  if (playing) {
    return (
      <div className="aspect-1800/894 bg-black">
        {/* Contain rather than crop, so the film is never cut off while it plays */}
        <video
          src={asset(media.src)}
          poster={poster ? asset(poster) : undefined}
          controls
          autoPlay
          playsInline
          className="size-full object-contain"
        />
      </div>
    );
  }

  const image = poster ? (
    <Image
      src={asset(poster)}
      alt={media.alt}
      width={media.width}
      height={media.height}
      sizes={SIZES}
      preload
      style={media.position ? { objectPosition: media.position } : undefined}
      className="aspect-1800/894 w-full object-cover"
    />
  ) : (
    <div className="aspect-1800/894 w-full" />
  );

  if (!isVideo)
    return <div className="overflow-hidden bg-placeholder">{image}</div>;

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${media.alt}`}
      className="group relative block w-full overflow-hidden bg-placeholder"
    >
      {image}
      <span className="absolute inset-0 grid place-items-center bg-black/0 transition-colors duration-500 group-hover:bg-black/15">
        <PlayButton className="w-16 transition-transform duration-500 ease-reveal group-hover:scale-110 sm:w-24 lg:w-[min(9.5vw,182px)]" />
      </span>
    </button>
  );
};

export default WorkBanner;
