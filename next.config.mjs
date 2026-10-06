// Root-domain deploy (https://staging.phantomideas.com/). Set to "/phantom" for the wpdev subpath deploy.
const basePath = "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
