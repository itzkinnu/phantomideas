import { cache } from "react";
import { API_URL } from "@/lib/apiUrl";

// Home payload, fetched once per build/render. Returns null on failure so pages can fall back to static content.
export const getHome = cache(async () => {
  try {
    const res = await fetch(`${API_URL}/home`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error("[api] home request failed:", error);
    return null;
  }
});

const getJson = async (path) => {
  const res = await fetch(`${API_URL}${path}`);
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return res.json();
};

// First page of the work list (+ pagination info), used to prerender /work
export const getWorksPage = cache(() => getJson("/work/"));

// Every work post (follows the API's pagination). Throws on failure so a build never ships an empty Work section.
export const getWorks = cache(async () => {
  const first = await getWorksPage();
  const pages = first.pagination?.total_pages ?? 1;
  const rest = await Promise.all(
    Array.from({ length: pages - 1 }, (_, i) =>
      getJson(`/work/?page=${i + 2}`),
    ),
  );
  return [first, ...rest].flatMap((page) => page.posts);
});

// One work post by slug: content, more_information, video, gallery, seo
export const getWork = cache((slug) =>
  getJson(`/work/${encodeURIComponent(slug)}`),
);

export { workHref } from "@/lib/apiUrl";

// Header + footer content (logo, menu, contact details, social links). Null on failure -> components use static defaults.
export const getSite = cache(async () => {
  try {
    return await getJson("/site");
  } catch (error) {
    console.error("[api] site request failed:", error);
    return null;
  }
});

// Slides for a page's top slider, e.g. getSlider("work"). Null on failure -> caller shows a placeholder.
export const getSlider = cache(async (page) => {
  try {
    return await getJson(`/sliders/${encodeURIComponent(page)}`);
  } catch (error) {
    console.error(`[api] ${page} slider request failed:`, error);
    return null;
  }
});

// About page payload (hero media, who we are, how we work, what makes us different). Null on failure -> page shows an empty banner and no copy.
export const getAbout = cache(async () => {
  try {
    return await getJson("/about");
  } catch (error) {
    console.error("[api] about request failed:", error);
    return null;
  }
});

// Contact page payload (department emails, map embed/link/image). Null on failure -> page uses built-in defaults.
export const getContact = cache(async () => {
  try {
    return await getJson("/contact");
  } catch (error) {
    console.error("[api] contact request failed:", error);
    return null;
  }
});

// SWAT page payload (hero, intro lines, how-it-works steps, call number). Null on failure -> page uses built-in copy.
export const getSwat = cache(async () => {
  try {
    return await getJson("/swat");
  } catch (error) {
    console.error("[api] swat request failed:", error);
    return null;
  }
});
