import WorkDetail from "@/components/sections/WorkDetail";
import { getWork, getWorks } from "@/lib/api";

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

export default async function WorkDetailPage({ params }) {
  const { slug } = await params;
  const work = await getWork(slug);

  return <WorkDetail slug={slug} initial={work} />;
}
