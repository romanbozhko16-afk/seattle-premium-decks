import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoBasePath = "/seattle-premium-decks";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  ...(isGithubPages
    ? {
        output: "export",
        basePath: repoBasePath,
        assetPrefix: `${repoBasePath}/`,
        trailingSlash: true,
        images: {
          unoptimized: true,
        },
      }
    : {
        images: {
          formats: ["image/avif", "image/webp"],
          localPatterns: [
            {
              pathname: "/images/projects/**",
            },
          ],
        },
        async redirects() {
          return [
            { source: "/custom-decks", destination: "/services/custom-decks", permanent: true },
            { source: "/composite-decking", destination: "/services/composite-decking", permanent: true },
            { source: "/deck-replacement", destination: "/services/deck-replacement", permanent: true },
            { source: "/deck-materials", destination: "/services/composite-decking", permanent: true },
            { source: "/deck-planning-guide", destination: "/", permanent: true },
            { source: "/service-areas", destination: "/", permanent: true },
            { source: "/deck-builder-bellevue", destination: "/", permanent: true },
            { source: "/deck-builder-shoreline", destination: "/", permanent: true },
            { source: "/deck-builder-gig-harbor", destination: "/", permanent: true },
            { source: "/privacy", destination: "/", permanent: true },
          ];
        },
        async headers() {
          return [
            {
              source: "/images/projects/:path*",
              headers: [
                {
                  key: "Cache-Control",
                  value: "public, max-age=31536000, immutable",
                },
              ],
            },
            {
              source: "/(.*)",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "X-Frame-Options", value: "SAMEORIGIN" },
                {
                  key: "Referrer-Policy",
                  value: "strict-origin-when-cross-origin",
                },
              ],
            },
          ];
        },
      }),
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
