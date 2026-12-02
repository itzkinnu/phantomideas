"use client";

import WorkShowcase from "@/components/sections/WorkShowcase";
import { fullSize, workHref } from "@/lib/apiUrl";
import { useHome } from "@/lib/live";

// One block per featured post, grouped by WordPress category/industry (the id anchors the first of each group)
const FeaturedWork = () => {
  const home = useHome();
  const categories = home?.featured_work?.categories ?? [];

  return categories.map((category) => {
    return category.posts.map((post, i) => (
      <WorkShowcase
        key={post.id}
        id={i === 0 ? `${category.slug}-work` : undefined}
        image={fullSize(post.featured_image.url)}
        imageAlt={post.featured_image.alt || post.title}
        imageWidth={1600}
        imageHeight={900}
        title={post.title}
        detailHref={workHref(post)}
      />
    ));
  });
};

export default FeaturedWork;
