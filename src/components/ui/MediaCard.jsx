"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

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

  // Chrome, Firefox and Safari all need the element itself muted (not just the attribute)
  // before they allow script-started playback without a click.
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.defaultMuted = true;
    el.muted = true;
  }, []);

  const handleEnter = () => {
    const el = videoRef.current;
    hovering.current = true;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    el.muted = true;
    // Firefox/Safari can drop an idle, already-played source; ask for it again before playing
    if (el.error || el.networkState === HTMLMediaElement.NETWORK_EMPTY)
      el.load();
    if (el.currentTime > 0) el.currentTime = 0;

    const attempt = el.play();
    if (attempt) {
      attempt.catch((err) => {
        // AbortError: the pointer left before playback began - nothing to recover
        if (err.name === "AbortError" || !hovering.current) return;
        el.load();
        el.play().catch(() => setPlaying(false));
      });
    }
  };

  const handleLeave = () => {
    const el = videoRef.current;
    hovering.current = false;
    setPlaying(false);
    if (el) el.pause();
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
          onPlaying={() => hovering.current && setPlaying(true)}
          onPause={() => setPlaying(false)}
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
