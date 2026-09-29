import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";
import SectionLabel from "@/components/ui/SectionLabel";

const WorkShowcase = ({ id, label, href, image, imageAlt, imageWidth, imageHeight, imagePosition = "center", title, lines, tag, tagline }) => (
  <section id={id} className="scroll-mt-6 pt-14 lg:pt-[min(4.64vw,89px)]">
    <FadeIn>
      <SectionLabel href={href}>{label}</SectionLabel>
    </FadeIn>

    <FadeIn delay={100} className="mt-3 overflow-hidden bg-placeholder lg:mt-[15px]">
      <Image
        src={image}
        alt={imageAlt}
        width={imageWidth}
        height={imageHeight}
        sizes="(min-width: 1920px) 1800px, 94vw"
        style={{ objectPosition: imagePosition }}
        className="aspect-1800/894 w-full object-cover transition-transform duration-1200 ease-reveal hover:scale-[1.03]"
      />
    </FadeIn>

    <FadeIn delay={200} className="mt-3 md:grid md:grid-cols-[20.3%_1fr] md:gap-4 lg:mt-[15px]">
      <h2 className="text-2xl font-bold whitespace-pre-line lg:text-[min(2.08vw,40px)]">{title}</h2>
      <div className="mt-3 text-base font-medium md:mt-1 lg:text-[min(1.25vw,24px)]">
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
        <p className="mt-[1.2em]">
          <span className="font-extrabold">{tag}</span> {tagline}
        </p>
      </div>
    </FadeIn>
  </section>
);

export default WorkShowcase;
