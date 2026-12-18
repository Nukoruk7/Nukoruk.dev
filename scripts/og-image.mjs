// OGP 画像（1200x630）を public/og.png に生成する
// 実行: npm run og   ※名前やタグラインを変えたときのみ再実行
import sharp from "sharp";
import { fileURLToPath } from "node:url";

const out = fileURLToPath(new URL("../public/og.png", import.meta.url));

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#ffffff"/>
  <text x="88" y="120" font-family="Consolas, 'IBM Plex Mono', monospace" font-size="24" letter-spacing="4" fill="#6e6e6e"><tspan font-family="'Yu Gothic', 'Noto Sans JP', sans-serif" letter-spacing="2">ぬこるく</tspan> · PUZZLES / MUSIC / WRITING</text>
  <text x="80" y="420" font-family="Inter, 'Segoe UI', Arial, sans-serif" font-size="196" font-weight="600" letter-spacing="-9" fill="#111111">nukoruk<tspan fill="#1d4aa0">.</tspan></text>
  <line x1="88" y1="500" x2="1112" y2="500" stroke="#e7e7e7" stroke-width="2"/>
  <text x="88" y="552" font-family="'Yu Gothic', 'Noto Sans JP', sans-serif" font-size="28" fill="#6e6e6e">自作の謎解き、曲、ブログ</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(out);
console.log("generated", out);
