import Image from "next/image";
import Link from "next/link";
import MoreInformation from "@/components/sections/MoreInformation";
import WorkBanner from "@/components/sections/WorkBanner";
import WorkGallery from "@/components/sections/WorkGallery";
import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import { WORKS, getWork } from "@/data/works";
import { asset } from "@/lib/asset";

// Static export: one page per work item, and unknown slugs 404
export const dynamicParams = false;

export function generateStaticParams() {
  return WORKS.map((work) => ({ slug: work.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const work = getWork(slug);
  return {
    title: `${work.title.replace("\n", " ")} — Phantom`,
    description: work.lines.join(" "),
  };
}

export default async function WorkDetailPage({ params }) {
  const { slug } = await params;
  const work = getWork(slug);

  return (
    <Container as="main" className="flex-1 pb-8 lg:pb-[55px]">
      <FadeIn>
        <WorkBanner media={work.banner} />
      </FadeIn>

      <FadeIn
        delay={100}
        className="mt-3 md:grid md:grid-cols-[20.3%_1fr] md:gap-4 lg:mt-[15px]"
      >
        <h1 className="text-2xl font-bold whitespace-pre-line lg:text-[min(2.08vw,40px)]">
          {work.title}
        </h1>
        <div className="mt-3 max-w-[896px] text-base leading-relaxed font-medium md:mt-1 lg:text-[min(1.25vw,24px)] lg:leading-[1.46]">
          <p>{work.description}</p>
          <MoreInformation
            details={{
              Industry: work.industry,
              Category: work.category,
              ...work.details,
            }}
          />
        </div>
      </FadeIn>

      {work.gallery.length > 0 && (
        <div className="mt-14 lg:mt-[min(4.4vw,84px)]">
          <WorkGallery items={work.gallery} />
        </div>
      )}

      <FadeIn className="mt-8 lg:mt-10">
        <Link
          href="/work"
          className="group inline-flex items-center gap-2.5 text-base transition-opacity duration-300 hover:opacity-60 md:text-xl xl:text-2xl"
        >
          <Image
            src={asset("/images/arrow-sm.svg")}
            alt=""
            width={49}
            height={14.7279}
            className="h-auto w-9 rotate-180 transition-transform duration-500 ease-reveal group-hover:-translate-x-2 md:w-12"
          />
          Back
        </Link>
      </FadeIn>
    </Container>
  );
}
