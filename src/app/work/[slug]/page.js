import Image from "next/image";
import Link from "next/link";
import MoreInformation from "@/components/sections/MoreInformation";
import WorkBanner from "@/components/sections/WorkBanner";
import WorkGallery from "@/components/sections/WorkGallery";
import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import { asset } from "@/lib/asset";
import { getWork, getWorks } from "@/lib/api";
import { fullSize } from "@/lib/apiUrl";

// Static export: one page per WordPress work post (slug = post name), and unknown slugs 404
export const dynamicParams = false;

export async function generateStaticParams() {
  const works = await getWorks();
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const work = await getWork(slug);
  return {
    title: `${work.seo?.title || work.title} — Phantom`,
    description: work.seo?.description || work.excerpt,
  };
}

// Banner: the post's video (uploaded file or YouTube/Vimeo embed) over its featured image, else just the image
const bannerFor = (work) => {
  const { video, featured_image: image } = work;
  const poster = fullSize(video.poster?.url || image.url);
  const alt = image.alt || work.title;

  if (video.url || video.embed_url) {
    const isFile = video.source === "file" || video.provider === "file";
    return {
      type: "video",
      src: isFile ? video.url : undefined,
      embedUrl: isFile ? undefined : video.embed_url,
      poster,
      width: 1600,
      height: 900,
      alt,
    };
  }
  return {
    type: "image",
    src: fullSize(image.url),
    width: 1600,
    height: 900,
    alt,
  };
};

// The API has no layout field: pair images as squares, a lone last image runs full width
const galleryFor = (work) =>
  work.gallery.map((img, i, all) => ({
    type: "image",
    layout: i === all.length - 1 && all.length % 2 === 1 ? "full" : "half",
    src: img.url,
    width: img.width,
    height: img.height,
    alt: img.alt || work.title,
  }));

export default async function WorkDetailPage({ params }) {
  const { slug } = await params;
  const work = await getWork(slug);
  const details = {
    Industry: work.industries.map((term) => term.name).join(", "),
    Category: work.categories.map((term) => term.name).join(", "),
  };
  const gallery = galleryFor(work);

  return (
    <Container as="main" className="flex-1 pb-8 lg:pb-[55px]">
      <FadeIn>
        <WorkBanner media={bannerFor(work)} />
      </FadeIn>

      <FadeIn
        delay={100}
        className="mt-3 md:grid md:grid-cols-[20.3%_1fr] md:gap-4 lg:mt-[15px]"
      >
        <h1 className="text-2xl font-bold whitespace-pre-line lg:text-[min(2.08vw,40px)]">
          {work.title}
        </h1>
        <div className="mt-3 max-w-[896px] text-base leading-relaxed font-medium md:mt-1 lg:text-[min(1.25vw,24px)] lg:leading-[1.46]">
          {/* `content` is admin-authored HTML from WordPress; the excerpt stands in while it is empty */}
          {work.content ? (
            <div
              className="space-y-[1.2em] [&_a]:underline [&_a]:underline-offset-4"
              dangerouslySetInnerHTML={{ __html: work.content }}
            />
          ) : (
            <p>{work.excerpt}</p>
          )}
          <MoreInformation details={details} html={work.more_information} />
        </div>
      </FadeIn>

      {gallery.length > 0 && (
        <div className="mt-14 lg:mt-[min(4.4vw,84px)]">
          <WorkGallery items={gallery} />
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
