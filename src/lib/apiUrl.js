// WordPress REST base (also used by client components). Override per environment with NEXT_PUBLIC_API_URL.
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "https://staging.phantomideas.com/wordpress-phantom/wp-json/phantom/v1";

// WordPress returns resized copies ("name-1024x576.png"); dropping the size suffix gives the original upload.
export const fullSize = (url) => (url ? url.replace(/-\d+x\d+(\.[a-z0-9]+)$/i, "$1") : url);

export const workHref = (work) => `/work/${work.slug}`;
