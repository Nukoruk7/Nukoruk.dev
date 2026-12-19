// 謎解きフォルダ内の画像（![説明](./figure.png)）を最適化済みの <img> に置き換える
// 謎解きページは解説を暗号化するため rendered.html を直接扱う。その HTML では相対パスの画像が
// Astro の目印（<img __ASTRO_IMAGE_="...">）のまま残るので、ここで WebP に変換したパスへ差し替える
import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";

const images = import.meta.glob<ImageMetadata>("/src/content/puzzles/*/*.{png,jpg,jpeg,webp,avif}", {
  eager: true,
  import: "default",
});

const decode = (s: string) =>
  s.replaceAll("&quot;", '"').replaceAll("&#39;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
const escapeAttr = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/** 表示幅の上限（問題文の幅 40em の約2倍） */
const MAX_WIDTH = 1280;

export async function resolvePuzzleImages(html: string, filePath: string | undefined): Promise<string> {
  const dir = "/" + (filePath ?? "").replaceAll("\\", "/").replace(/\/[^/]+$/, "");
  let out = html;
  for (const match of html.matchAll(/<img __ASTRO_IMAGE_="([^"]+)">/g)) {
    const attrs = JSON.parse(decode(match[1])) as { src: string; alt?: string };
    const key = `${dir}/${attrs.src.replace(/^\.\//, "")}`;
    const meta = images[key];
    if (!meta) throw new Error(`謎解きの画像が見つかりません: ${key}（対応形式: png, jpg, webp, avif）`);
    const img = await getImage({ src: meta, format: "webp", width: Math.min(meta.width, MAX_WIDTH) });
    const width = img.attributes.width ?? meta.width;
    const height = img.attributes.height ?? meta.height;
    const tag = `<img src="${img.src}" alt="${escapeAttr(attrs.alt ?? "")}" width="${width}" height="${height}" loading="lazy" decoding="async">`;
    out = out.replace(match[0], tag);
  }
  return out;
}
