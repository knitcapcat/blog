import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

import cloudflare from "@astrojs/cloudflare";

const site =
  process.env.SITE_URL ??
  process.env.CF_PAGES_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:4321");

export default defineConfig({
  site,
  integrations: [mdx(), sitemap()],

  markdown: {
    shikiConfig: {
      theme: "github-dark",
      wrap: true
    }
  },

  adapter: cloudflare()
});