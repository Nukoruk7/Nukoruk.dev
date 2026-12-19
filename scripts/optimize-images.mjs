// キャラクター画像を表示サイズに合わせて縮小・WebP 化し、public/images/opt/ に出力
// 実行: npm run images   ※元画像（public/images/*.png）を差し替えたときのみ再実行
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const src = (f) => fileURLToPath(new URL(`../public/images/${f}`, import.meta.url));
const out = (f) => fileURLToPath(new URL(`../public/images/opt/${f}`, import.meta.url));
await mkdir(out(""), { recursive: true });

const ICON = src("glasses-girl-icon-chibi.png");
const STANDING = src("glasses-girl-standing.png");

const jobs = [
  // アイコン: トップ 256px / 作成者欄 56px の 2 倍解像度
  sharp(ICON).resize(512, 512).webp({ quality: 86 }).toFile(out("icon-512.webp")),
  sharp(ICON).resize(112, 112).webp({ quality: 86 }).toFile(out("icon-112.webp")),
  // ファビコン、ホーム画面用（iOS は透過部分が黒くなるため白で塗る）
  sharp(ICON).resize(64, 64).png().toFile(out("favicon-64.png")),
  sharp(ICON).resize(180, 180).flatten({ background: "#ffffff" }).png().toFile(out("apple-touch-icon.png")),
  // 立ち絵: 透過の余白を削り、高さ 1400px に縮小
  sharp(STANDING).trim().resize({ height: 1400, withoutEnlargement: true }).webp({ quality: 82 }).toFile(out("standing.webp")),
];

for (const info of await Promise.all(jobs)) console.log(`${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)}KB`);
