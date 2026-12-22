// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { site } from "./src/site.config.ts";
import { satteri } from "@astrojs/markdown-satteri";
import { spacerPlugin } from "./src/lib/satteri-spacer.mjs";

export default defineConfig({
  // 公開URLは src/site.config.ts の url で一元管理（OGP、canonical、RSS、サイトマップで使用）
  site: site.url,
  trailingSlash: "ignore",
  build: { format: "directory" },
  integrations: [sitemap({ filter: (page) => !page.includes("/404") })],
  markdown: {
    // Markdown 処理系（Astro 7 標準の Sätteri）。全角スペースだけの行 → 半行分の空き
    processor: satteri({ hastPlugins: [spacerPlugin] }),
    // コードハイライト: OS のテーマに合わせて切替（CSS は global.css の「コード」節）
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
      wrap: false,
    },
  },
});
