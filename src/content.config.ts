import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { MAX_DIFFICULTY } from "./lib/difficulty";

// 謎解き: 1問1フォルダ（puzzles/<slug>/index.md + 画像）。フォルダ名が URL /puzzles/<slug>/ になる
// 本文 = 問題文。「## 解説」以降は解説として暗号化され、正解時のみ表示
const puzzles = defineCollection({
  loader: glob({
    pattern: "*/index.md",
    base: "./src/content/puzzles",
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ""),
  }),
  schema: z.object({
    no: z.number().int().positive(),
    title: z.string(),
    description: z.string(),
    difficulty: z.number().int().min(1).max(MAX_DIFFICULTY),
    tags: z.array(z.string()).default([]),
    /** 正解。表記ゆれは複数指定。判定前に正規化される */
    answers: z.array(z.string()).min(1),
    hint: z.string().optional(),
    placeholder: z.string().default("ひらがなで解答"),
    published: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

// ブログ: 本文の見出し(##, ###)から目次を自動生成
const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { puzzles, blog };
