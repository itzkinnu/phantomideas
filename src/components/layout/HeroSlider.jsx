"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import SwatLogo from "@/components/ui/SwatLogo";
import { asset } from "@/lib/asset";

// WordPress text may contain "\n" or <br> tags for manual line breaks — render them as real breaks
const withLineBreaks = (text) =>
  text
    .split(/\r?\n|<br\s*\/?>/i)
    .flatMap((line, i) => (i ? [<br key={i} />, line] : [line]));

const INTERVAL = 5500;

// Background (image or muted looping video) of one slide
const SlideBackground = ({ slide, active, priority }) => {
  const videoRef = useRef(null);
  const { background_image: image, background_video: video } = slide;

  // Only the visible slide's video plays. Re-run when the video itself changes: the live API data can
  // swap an image slide for a video after mount, and Safari/Chrome need the element itself muted first.
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.defaultMuted = true;
    el.muted = true;
    if (active) el.play().catch(() => {});
    else el.pause();
  }, [active, video?.url]);

  if (video?.url) {
    return (
      <video
        ref={videoRef}
        src={video.url}
        poster={video.poster?.url || undefined}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
    );
  }
  if (image?.url) {
    return (
      <Image
        src={image.url}
        alt=""
        fill
        sizes="100vw"
        priority={priority}
        className="object-cover"
      />
    );
  }
  return null;
};

// Shared by the home hero and the Work showreel. `swatLogo` shows the SWAT wordmark on slides
// without a logo of their own; `hideLogo` drops the logo altogether and sits the call to action at the
// bottom of the banner; `className` carries the section's outer spacing.
const HeroSlider = ({
  slides,
  id = "swat",
  swatLogo = true,
  hideLogo = false,
  className = "lg:mb-[min(3.18vw,61px)]",
}) => {
  const [position, setPosition] = useState(0);
  const count = slides.length;
  // Slides can change while the page is open (live content), so never point past the last one
  const index = count ? position % count : 0;

  useEffect(() => {
    if (
      count < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timer = setInterval(
      () => setPosition((i) => (i + 1) % count),
      INTERVAL,
    );
    return () => clearInterval(timer);
  }, [count, index]);

  return (
    <section
      id={id}
      className={`relative isolate overflow-hidden bg-black text-white lg:aspect-1800/894 ${className}`}
    >
      {slides.map((slide, i) => (
        <div
          key={i}
          aria-hidden={i !== index}
          className={`absolute inset-0 -z-10 transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}
        >
          <SlideBackground
            slide={slide}
            active={i === index}
            priority={i === 0}
          />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-black/40" aria-hidden="true" />

      <div
        className={
          hideLogo
            ? "flex min-h-[70vw] flex-col justify-end px-6 pb-10 sm:min-h-[50vw] sm:px-10 sm:pb-14 lg:absolute lg:inset-x-0 lg:bottom-0 lg:min-h-0 lg:px-[6.44%] lg:pb-[6%]"
            : "px-6 py-16 sm:px-10 sm:py-20 lg:pb-0 lg:pl-[6.44%] lg:pr-[6.44%] lg:pt-[12.83%]"
        }
      >
        {!hideLogo && (
          <FadeIn className="grid">
            {slides.map((slide, i) => (
              <div
                key={i}
                aria-hidden={i !== index}
                className={`col-start-1 row-start-1 transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
              >
                {slide.logo?.url ? (
                  <Image
                    src={slide.logo.url}
                    alt={slide.logo.alt}
                    width={530}
                    height={120}
                    className="h-auto w-56 sm:w-72 lg:w-[29.39%]"
                  />
                ) : (
                  swatLogo && (
                    <SwatLogo className="w-56 sm:w-72 lg:w-[29.39%]" />
                  )
                )}
              </div>
            ))}
          </FadeIn>
        )}

        <FadeIn
          delay={150}
          className={`grid ${hideLogo ? "" : "mt-14 sm:mt-20 lg:mt-[11.93%]"}`}
        >
          {slides.map((slide, i) => (
            <div
              key={i}
              aria-hidden={i !== index}
              inert={i !== index}
              className={`col-start-1 row-start-1 transition-opacity duration-700 ${i === index ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              {/* <h1 className="max-w-[20ch] text-2xl font-bold sm:text-3xl lg:text-[min(2.5vw,48px)]">
                {slide.title}
              </h1> */}

              {slide.cta?.text && (
                <Link
                  href={slide.cta.url || "/"}
                  className="group flex items-center gap-2 text-2xl font-bold sm:text-3xl lg:text-[min(2.5vw,48px)]"
                >
                  <span>{withLineBreaks(slide.cta.text)}</span>
                  <Image
                    src={asset("/images/arrow-lg.svg")}
                    alt=""
                    width={81}
                    height={14.7279}
                    className="h-auto w-12 transition-transform duration-500 ease-reveal group-hover:translate-x-3 lg:w-[min(4.2vw,80px)]"
                  />
                </Link>
              )}
            </div>
          ))}
        </FadeIn>

        {/* {count > 1 && (
          <div className="mt-10 flex gap-2 lg:absolute lg:bottom-[6%] lg:left-[6.44%] lg:mt-0">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show slide ${i + 1}`}
                aria-current={i === index}
                onClick={() => setPosition(i)}
                className={`h-1 w-10 rounded-full transition-colors ${i === index ? "bg-white" : "bg-white/40 hover:bg-white/70"}`}
              />
            ))}
          </div>
        )} */}
      </div>
    </section>
  );
};

export default HeroSlider;
