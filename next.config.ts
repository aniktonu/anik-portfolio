import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allows the "?v=" version that lib/images.ts adds to local images.
  images: { localPatterns: [{ pathname: "/**" }], qualities: [75, 90] },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  // Keeps the CV link from the old website working.
  async redirects() {
    return [
      {
        source: "/files/Anik-Hasan-Ahmed.pdf",
        destination: "/cv/Anik-Hasan-Ahmed-UI-UX-Designer-CV.pdf",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
