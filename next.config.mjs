// Deployed under https://wpdev.perceptionsystem.in/phantom/ — set to "" for a root-domain deploy.
const basePath = "/phantom";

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
