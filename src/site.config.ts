// サイト全体の設定。名前、bio、アイコン、連絡先はここだけを編集する

export type Contact = {
  label: string;
  /** null の間は「準備中」表示 */
  href: string | null;
  icon: "x" | "mail";
};

export const site = {
  name: "ぬこるく",
  nameEn: "nukoruk",
  description: "ぬこるく / nukoruk の個人サイト。自作の謎解き、曲、ブログ。",
  tagline: "Puzzles / Music / Writing",
  bio: "謎解きと曲を作っています。ひらめき系から暗号まで、思いついたものを少しずつ置いています。",
  /** public/ 配下の画像パス。null の間はプレースホルダー表示 */
  icon: null as string | null,
  contacts: [
    { label: "X", href: null, icon: "x" },
    { label: "Mail", href: null, icon: "mail" },
  ] satisfies Contact[],
  nav: [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog/" },
    { label: "Puzzles", href: "/puzzles/" },
    { label: "Music", href: "/music/" },
  ],
};
