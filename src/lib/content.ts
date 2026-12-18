// コンテンツ取得と表示用の共通処理
import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;
export type Puzzle = CollectionEntry<"puzzles">;

/** 2026.12.19 形式 */
export function formatDate(date: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}.${p(date.getMonth() + 1)}.${p(date.getDate())}`;
}

/** 公開済みの記事（新しい順） */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}

/** 公開済みの謎解き（番号の大きい順） */
export async function getPuzzles(): Promise<Puzzle[]> {
  const puzzles = await getCollection("puzzles", ({ data }) => !data.draft);
  return puzzles.sort((a, b) => b.data.no - a.data.no);
}

export type NewestItem = {
  kind: "Blog" | "Puzzle";
  title: string;
  href: string;
  date: Date;
};

/** トップの Newest 欄: 記事と謎解きを日付順に混ぜて上位 limit 件 */
export async function getNewest(limit = 5): Promise<NewestItem[]> {
  const [posts, puzzles] = await Promise.all([getPosts(), getPuzzles()]);
  const items: NewestItem[] = [
    ...posts.map((p) => ({
      kind: "Blog" as const,
      title: p.data.title,
      href: `/blog/${p.id}/`,
      date: p.data.updated ?? p.data.published,
    })),
    ...puzzles.map((p) => ({
      kind: "Puzzle" as const,
      title: p.data.title,
      href: `/puzzles/${p.id}/`,
      date: p.data.published,
    })),
  ];
  return items.sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, limit);
}
