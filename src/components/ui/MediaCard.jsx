"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { asset } from "@/lib/asset";

// A source that failed to load is never asked to play again, so the poster stays up
const isBroken = (video) =>
  !!video.error || video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE;

/**
 * Card media that takes part in the WarpGrid edge warp. With a `video`, hovering
 * restarts it muted and cuts the poster image away once playback has started;
 * leaving pauses it and brings the image back.
 */
const MediaCard = ({
  image,
  alt,
  video,
  embedUrl,
  width,
  height,
  sizes,
  className = "",
}) => {
  const videoRef = useRef(null);
  const hovering = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [embedded, setEmbedded] = useState(false);

  const handleEnter = () => {
    const el = videoRef.current;
    hovering.current = true;
    if (
      !el ||
      isBroken(el) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    el.currentTime = 0;
    el.play()
      .then(() => hovering.current && setPlaying(true))
      .catch(() => setPlaying(false));
  };

  const handleLeave = () => {
    const el = videoRef.current;
    hovering.current = false;
    setPlaying(false);
    if (!el) return;
    el.pause();
    el.currentTime = 0;
  };

  return (
    <div
      data-warp
      className={`relative overflow-hidden bg-placeholder ${className}`}
      onMouseEnter={video ? handleEnter : undefined}
      onMouseLeave={video ? handleLeave : undefined}
    >
      {video && (
        <video
          ref={videoRef}
          src={asset(video)}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onError={() => setPlaying(false)}
          className="absolute inset-0 size-full object-cover"
        />
      )}

      {/* Instant cut rather than a fade, matching the reference */}
      {image && (
        <Image
          src={asset(image)}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          className={`absolute inset-0 size-full object-cover ${playing ? "opacity-0" : ""}`}
        />
      )}

      {/* YouTube / Vimeo: load the player only after a click */}
      {embedUrl &&
        (embedded ? (
          <iframe
            src={`${embedUrl}${embedUrl.includes("?") ? "&" : "?"}autoplay=1&mute=1`}
            title={alt || "Video"}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button
            type="button"
            aria-label={`Play video${alt ? `: ${alt}` : ""}`}
            onClick={() => setEmbedded(true)}
            className="absolute inset-0 flex items-center justify-center bg-black/30 text-white transition-colors hover:bg-black/10"
          >
            <span aria-hidden="true" className="text-5xl">
              ▶
            </span>
          </button>
        ))}
    </div>
  );
};

export default MediaCard;
