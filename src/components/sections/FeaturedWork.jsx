"use client";

import WorkShowcase from "@/components/sections/WorkShowcase";
import { fullSize, workHref } from "@/lib/apiUrl";
import { useHome } from "@/lib/live";

// One labelled block per WordPress category/industry; the label links to the Work page filtered by it
const FeaturedWork = () => {
  const home = useHome();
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
        image={fullSize(post.featured_image.url)}
        imageAlt={post.featured_image.alt || post.title}
        imageWidth={1600}
        imageHeight={900}
        title={post.title}
        lines={post.excerpt ? [post.excerpt] : []}
        detailHref={workHref(post)}
      />
    ));
  });
};

export default FeaturedWork;
