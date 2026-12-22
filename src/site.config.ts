// サイト全体の設定。名前、bio、アイコン、連絡先はここだけを編集する

export type Contact = {
  label: string;
  /** 省略: 文字のみ表示（リンクなし） / null: 「準備中」表示 */
  href?: string | null;
  icon: "x" | "mail";
};

/** 作成者の X。handle と url が null の間は「準備中」表示 */
const x = {
  handle: "ChlopHy_0" as string | null, // @ なし
  url: "https://x.com/ChlopHy_0" as string | null,
};

export const site = {
  /** 公開URL（末尾スラッシュなし）。Cloudflare Pages の URL または独自ドメインに合わせて変更 */
  url: "https://nukoruk.pages.dev",
  name: "ぬこるく",
  nameEn: "nukoruk",
  x,
  description: "ぬこるく / nukoruk の個人サイト。自作の謎解き、曲、ブログ。",
  tagline: "Games / Puzzles / Music / Writing",
  bio: "ゲームと音楽が趣味です。謎解きと曲を作っていて、思いついたものを少しずつ置いています。不定期で更新していきます。",
  /**
   * ブログのコメント欄（giscus）。null の間は非表示
   * 設定値は https://giscus.app/ja で取得（docs/DEPLOY.md 参照）
   */
  comments: null as null | { repo: `${string}/${string}`; repoId: string; category: string; categoryId: string },
  /**
   * アイコン（作者の分身: メガネの子）。null の間はプレースホルダー表示
   * 元画像を差し替えたら `npm run images` で再生成
   */
  icon: {
    large: "/images/opt/icon-512.webp", // トップ
    small: "/images/opt/icon-112.webp", // 作成者欄
  } as { large: string; small: string } | null,
  /** 画面右側に薄く表示する立ち絵。null で非表示 */
  standing: null as string | null, // 使用時は "/images/opt/standing.webp"
  // About ページの Skills / Interests / Games は src/about.config.ts で管理
  contacts: [
    { label: x.handle ? `@${x.handle}` : "X", href: x.url, icon: "x" },
    { label: "nukolook7@gmail.com", icon: "mail" },
  ] satisfies Contact[],
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about/" },
    { label: "Blog", href: "/blog/" },
    { label: "Puzzles", href: "/puzzles/" },
    { label: "Music", href: "/music/" },
  ],
};
