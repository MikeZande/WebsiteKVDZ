import type { NextConfig } from "next";

// Voor de gedeelde demo-site (npm run build:showcase) wordt elk design als statische
// export onder /<naam> gezet. Zonder SHOWCASE=1 verandert er niets aan dev of build.
const showcase = process.env.SHOWCASE === "1";
const siteBase = process.env.SHOWCASE_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  /* config options here */
  // Deze twee ondersteunen nog geen statische export, dus alleen buiten de demo-site.
  ...(!showcase && { cacheComponents: true, partialPrefetching: true }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(showcase && {
    output: "export",
    trailingSlash: true,
    basePath: `${siteBase}/editoriaal`,
    images: { loader: "custom", loaderFile: "./showcase-image-loader.ts" },
    env: { NEXT_PUBLIC_SHOWCASE_HOME: `${siteBase}/`, NEXT_PUBLIC_BASE_PATH: `${siteBase}/editoriaal` },
  }),
};

export default nextConfig;
