import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components is off: this is a fully static single page, and several
  // React Bits animation components use Math.random() during render.
  images: {
    // 90 is used for the hero avatar so the face stays crisp.
    qualities: [75, 90],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
