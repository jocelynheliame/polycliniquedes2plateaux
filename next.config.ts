import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Les instructions agents vivent dans argent.md : empêche Next de créer AGENTS.md.
  agentRules: false,
  partialPrefetching: true,
  // Pas de pastille « N » de Next.js en développement (captures de démonstration propres).
  devIndicators: false,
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
