import type { NextConfig } from "next";

// `npm run deploy` sets PAGES=1: a static copy that lives under /vivek-portfolio on GitHub Pages.
const config: NextConfig = process.env.PAGES ? { output: "export", basePath: "/vivek-portfolio" } : {};

export default config;
