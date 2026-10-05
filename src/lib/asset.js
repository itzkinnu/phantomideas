// Prefixes public-folder paths with the deploy sub-path (see basePath in next.config.mjs).
// next/image (unoptimized) and raw <video> tags do not add it automatically.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path) => (path && path.startsWith("/") ? `${BASE_PATH}${path}` : path);
