import WorkShowcase from "@/components/sections/WorkShowcase";
import { getHome } from "@/lib/api";

// One labelled block per WordPress category/industry; the label links to the Work page filtered by it
const FeaturedWork = async () => {
  const home = await getHome();
  const categories = home?.featured_work?.categories ?? [];

  return categories.map((category) => {
    const filter = category.type === "industry" ? "industry" : "category";
    const href = `/work?${filter}=${encodeURIComponent(category.name)}`;

    return category.posts.map((post, i) => (
      <WorkShowcase
        key={post.id}
        id={i === 0 ? `${category.slug}-work` : undefined}
        label={i === 0 ? category.title : undefined}
        href={href}
        image={post.featured_image.url}
        imageAlt={post.featured_image.alt || post.title}
        imageWidth={1024}
        imageHeight={576}
        title={post.title}
        lines={post.excerpt ? [post.excerpt] : []}
        detailHref={post.project_url || undefined}
      />
    ));
  });
};

export default FeaturedWork;
