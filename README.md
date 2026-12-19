# ぬこるく / nukoruk

自作の謎解き、曲、ブログを置いている個人サイトのソースコード。

**サイト**: https://nukoruk.pages.dev

## コンテンツ

| コーナー | 内容 |
|---|---|
| Puzzles | 自作の謎解き。ひらめき系から暗号まで。ブラウザ上で解答でき、正解すると解説が表示される |
| Blog | 日々のことや、謎解きと曲の制作の裏側 |
| Music | 準備中 |

## 技術

- [Astro](https://astro.build/)（静的サイト生成）、TypeScript、素の CSS
- [Pagefind](https://pagefind.app/)（サイト内検索）
- [Cloudflare Pages](https://pages.cloudflare.com/)（ホスティング）
- 謎解きの正解はハッシュで照合し、解説は正解時のみ復号（Web Crypto API）
- デザインの方針は [DESIGN.md](DESIGN.md)

## 手元で動かす

```bash
npm install
npm run dev
```

http://localhost:4321 で確認できる。Node.js 22.23 以上が必要。

## 著作権

サイト内の文章、謎解き、画像、楽曲の著作権は作者（ぬこるく）に帰属。無断での転載、再配布は禁止。
