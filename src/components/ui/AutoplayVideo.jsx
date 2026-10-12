"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

// Silent looping clip (GIF-like) that only plays while it's on screen
const AutoplayVideo = ({ src, poster, alt, className = "" }) => {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={asset(src)}
      poster={asset(poster)}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={alt}
      className={className}
    />
  );
};

export default AutoplayVideo;
