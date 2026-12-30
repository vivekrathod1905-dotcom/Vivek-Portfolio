import type { NextConfig } from "next";

// `npm run deploy` sets PAGES to the repo's name: a static copy that lives under that path on GitHub Pages.
const config: NextConfig = process.env.PAGES ? { output: "export", basePath: `/${process.env.PAGES}` } : {};

export default config;
