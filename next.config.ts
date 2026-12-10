import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components is off: this is a fully static single page, and several
  // React Bits animation components use Math.random() during render.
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
