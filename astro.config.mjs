// @ts-check
import { defineConfig } from "astro/config";

// 公開URL確定後に site を設定（OGP、canonical で使用）
export default defineConfig({
  trailingSlash: "ignore",
  build: { format: "directory" },
  markdown: {
    // コードハイライト: OS のテーマに合わせて切替（CSS は global.css の「コード」節）
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
      wrap: false,
    },
  },
});
