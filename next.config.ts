import type { NextConfig } from "next";

/**
 * Static export config so the app can be hosted anywhere
 * (GitHub Pages, Vercel, Netlify, or any static file server).
 *
 * For GitHub Pages project sites (username.github.io/hard-30),
 * set BASE_PATH=/hard-30 when building:  BASE_PATH=/hard-30 npm run build
 */
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: {
    // next/image optimization needs a server; static export can't use it.
    unoptimized: true,
  },
};

export default nextConfig;
