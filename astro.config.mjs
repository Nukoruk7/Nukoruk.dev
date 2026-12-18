// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { site } from "./src/site.config.ts";

export default defineConfig({
  // 公開URLは src/site.config.ts の url で一元管理（OGP、canonical、RSS、サイトマップで使用）
  site: site.url,
  trailingSlash: "ignore",
  build: { format: "directory" },
  integrations: [sitemap({ filter: (page) => !page.includes("/404") })],
  markdown: {
    // コードハイライト: OS のテーマに合わせて切替（CSS は global.css の「コード」節）
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
      wrap: false,
    },
  },
});
