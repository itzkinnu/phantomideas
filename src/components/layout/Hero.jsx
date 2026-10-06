import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import SwatLogo from "@/components/ui/SwatLogo";
import { asset } from "@/lib/asset";

const Hero = () => (
  <section
    id="swat"
    className="relative isolate overflow-hidden bg-black text-white lg:mb-[min(3.18vw,61px)] lg:aspect-1800/894"
  >
    {/* Dummy background video — replace with final asset */}
    {/* <video
      className="absolute inset-0 -z-10 h-full w-full object-cover"
      src={asset("/videos/demo-3.mp4")}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
    /> */}
    <div className="absolute inset-0 -z-10 bg-black/40" aria-hidden="true" />
    <div className="px-6 py-16 sm:px-10 sm:py-20 lg:pb-0 lg:pl-[6.44%] lg:pr-[6.44%] lg:pt-[12.83%]">
      <FadeIn>
        <SwatLogo className="w-56 sm:w-72 lg:w-[29.39%]" />
      </FadeIn>

      <FadeIn delay={150} className="mt-14 sm:mt-20 lg:mt-[11.93%]">
        <Link
          href="/contact"
          className="group inline-block text-2xl font-bold sm:text-3xl lg:text-[min(2.5vw,48px)]"
        >
          Stuck?
          <br />
          <span className="inline-flex flex-wrap items-center gap-x-6 gap-y-3">
            We&apos;ll have ideas on your desk in 48 hours.
            <Image
              src={asset("/images/arrow-lg.svg")}
              alt=""
              width={81}
              height={14.7279}
              className="h-auto w-12 transition-transform duration-500 ease-reveal group-hover:translate-x-3 lg:w-[min(4.2vw,80px)]"
            />
          </span>
        </Link>
      </FadeIn>
    </div>
  </section>
);

export default Hero;
