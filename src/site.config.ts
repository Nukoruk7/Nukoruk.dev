// サイト全体の設定。名前、bio、アイコン、連絡先はここだけを編集する

export type Contact = {
  label: string;
  /** null の間は「準備中」表示 */
  href: string | null;
  icon: "x" | "mail";
};

/** About の Skills / Interests の1項目 */
export type AboutItem = {
  label: string;
  /** 補足（任意）。例: 「よく使う」「最近始めた」 */
  note?: string;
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
  tagline: "Puzzles / Music / Writing",
  bio: "謎解きと曲を作っています。ひらめき系から暗号まで、思いついたものを少しずつ置いています。",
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
  /**
   * About ページの Skills（使用言語）と Interests（興味のあること）
   * 空配列の間は「準備中」表示。アイコンの見せ方は別途決定
   */
  about: {
    skills: [] as AboutItem[],
    interests: [] as AboutItem[],
  },
  contacts: [
    { label: x.handle ? `@${x.handle}` : "X", href: x.url, icon: "x" },
    { label: "Mail", href: null, icon: "mail" },
  ] satisfies Contact[],
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about/" },
    { label: "Blog", href: "/blog/" },
    { label: "Puzzles", href: "/puzzles/" },
    { label: "Music", href: "/music/" },
  ],
};
