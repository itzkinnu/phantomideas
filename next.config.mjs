// Root-domain deploy (https://staging.phantomideas.com/). Set to "/phantom" for the wpdev subpath deploy.
const basePath = "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  output: "export",
  // Emit work/index.html instead of work.html, so Apache/LiteSpeed doesn't 403 on the work/ folder
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
