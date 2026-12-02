import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import SectionLabel from "@/components/ui/SectionLabel";
import { asset } from "@/lib/asset";

// Work item: optional section label, full-width image, then title + caption.
// Pass `className` to override the top spacing (e.g. in the Work page list),
// and `detailHref` to make the image and title open the case study.
const WorkShowcase = ({
  id,
  label,
  href,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  imagePosition = "center",
  title,
  lines = [],
  tag,
  tagline,
  detailHref,
  className = "pt-14 lg:pt-[min(3.33vw,64px)]",
}) => {
  // Without a description the title gets the full width instead of the narrow left column
  const hasText = lines.length > 0 || tag || tagline;
  const Wrap = detailHref ? Link : "div";
  const wrapProps = detailHref ? { href: detailHref } : {};

  return (
    <section id={id} className={`scroll-mt-6 ${className}`}>
      {label && (
        <FadeIn className="mb-3 lg:mb-[15px]">
          <SectionLabel href={href}>{label}</SectionLabel>
        </FadeIn>
      )}

      <FadeIn
        delay={label ? 100 : 0}
        className="overflow-hidden bg-placeholder"
      >
        <Wrap
          {...wrapProps}
          className="block"
          tabIndex={detailHref ? -1 : undefined}
          aria-hidden={detailHref ? true : undefined}
        >
          {image ? (
            <Image
              src={asset(image)}
              alt={imageAlt}
              width={imageWidth}
              height={imageHeight}
              sizes="(min-width: 1920px) 1800px, 94vw"
              style={{ objectPosition: imagePosition }}
              className="aspect-1800/894 w-full object-cover transition-transform duration-1200 ease-reveal hover:scale-[1.03]"
            />
          ) : (
            <div className="aspect-1800/894 w-full" />
          )}
        </Wrap>
      </FadeIn>

      <FadeIn
        delay={label ? 200 : 100}
        className={`mt-3 lg:mt-[15px] ${hasText ? "md:grid md:grid-cols-[20.3%_1fr] md:gap-4" : ""}`}
      >
        <h2 className="text-2xl font-bold whitespace-pre-line lg:text-[min(2.08vw,40px)]">
          {detailHref ? (
            <Link
              href={detailHref}
              className="inline-block transition-opacity duration-300 hover:opacity-60"
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </h2>
        {hasText && (
          <div className="mt-3 text-base font-medium md:mt-1 lg:text-[min(1.25vw,24px)]">
            {lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
            {(tag || tagline) && (
              <p className="mt-[1.2em]">
                <span className="font-extrabold">{tag}</span> {tagline}
              </p>
            )}
          </div>
        )}
      </FadeIn>
    </section>
  );
};

export default WorkShowcase;
