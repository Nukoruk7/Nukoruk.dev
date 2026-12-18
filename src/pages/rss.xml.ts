import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPosts, getPuzzles } from "../lib/content";
import { site } from "../site.config";

// 記事と謎解きを1つのフィードで配信
export async function GET(context: APIContext) {
  const [posts, puzzles] = await Promise.all([getPosts(), getPuzzles()]);
  const items = [
    ...posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.published,
      link: `/blog/${p.id}/`,
      categories: ["Blog", ...p.data.tags],
    })),
    ...puzzles.map((p) => ({
      title: `謎解き No.${String(p.data.no).padStart(2, "0")}「${p.data.title}」`,
      description: p.data.description,
      pubDate: p.data.published,
      link: `/puzzles/${p.id}/`,
      categories: ["Puzzle", ...p.data.tags],
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: `${site.name} / ${site.nameEn}`,
    description: site.description,
    site: context.site ?? site.url,
    items,
    customData: "<language>ja</language>",
  });
}
