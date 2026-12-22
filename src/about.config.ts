// About ページの内容（自己紹介、Skills、Interests、Games）。項目の追加、削除、並べ替えはこのファイルだけで行う

/** 自己紹介（bio とは別の長めの文章）。1要素 = 1段落 */
export const introduction: string[] = [
  "ぬこるく（nukoruk）です。ゲームと音楽が好きで、遊ぶだけでなく作る側にも興味があります。小さいころにピアノを習っていたが練習に飽きてやめる。その後高校入学のタイミングで独学で再開。演奏動画を公開出来たらいいな。",
  "大学では音声と深層学習についての研究を行っています。国内、国際ともにいくつか学会で発表しています。",
  "アイコンの子は私の分身です。分身とは別に四方四葉（しかたよつは）というキャラクターもいますが（Xの旧プロフ画）、何らかの形で紹介出来たらなと思います。",
];

/**
 * Skills のアイコン
 * - `si:<名前>` … Simple Icons のロゴ（https://simpleicons.org で検索し、slug を書く。例: si:python）
 * - `line:<名前>` … Simple Icons にないものの代わりの線画（code / terminal）
 */
export type SkillIcon = `si:${string}` | `line:${"code" | "terminal"}`;

export type Skill = { label: string; icon: SkillIcon };
/** ジャンルごとに1行で表示 */
export type SkillGroup = { label: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    label: "Language",
    skills: [
      { label: "HTML", icon: "si:html5" },
      { label: "CSS", icon: "si:css" },
      { label: "JavaScript", icon: "si:javascript" },
      { label: "Python", icon: "si:python" },
    ],
  },
  {
    label: "Framework",
    skills: [
      { label: "Node.js", icon: "si:nodedotjs" },
      { label: "Astro", icon: "si:astro" },
    ],
  },
  {
    label: "Tools",
    skills: [
      { label: "GitHub", icon: "si:github" },
      { label: "VS Code", icon: "line:code" },
      { label: "Orca", icon: "line:terminal" },
      { label: "Linux", icon: "si:linux" },
      { label: "Cloudflare", icon: "si:cloudflare" },
    ],
  },
];

/** Interests: 単語で並べる */
export const interests: string[] = ["ゲーム", "ピアノ", "作曲", "謎解き", "ボードゲーム", "甘いもの", "音声", "深層学習", "ねこ"];

/**
 * Games: タブで切り替えるゲーム一覧（名前のみ。アプリアイコンは権利上の理由で使わない）
 */
export const gamesCaption = "好きなゲーム";

export type Game = { id: string; name: string };
export type GameGroup = { id: string; label: string; games: Game[] };

export const gameGroups: GameGroup[] = [
  {
    id: "rhythm",
    label: "音楽ゲーム",
    games: [
      { id: "deemo", name: "Deemo" },
      { id: "cytus", name: "Cytus" },
      { id: "arcaea", name: "Arcaea" },
      { id: "phigros", name: "Phigros" },
      { id: "lanota", name: "Lanota" },
      { id: "djmax", name: "DJMAX" },
      { id: "musedash", name: "Muse Dash" },
      { id: "sdvx", name: "SOUND VOLTEX" },
      { id: "chunithm", name: "CHUNITHM" },
    ],
  },
  {
    id: "battle",
    label: "戦闘系",
    games: [
      { id: "apex", name: "Apex Legends" },
      { id: "valorant", name: "VALORANT" },
      { id: "lol", name: "League of Legends" },
      { id: "cod", name: "Call of Duty" },
    ],
  },
  {
    id: "others",
    label: "その他",
    games: [
      { id: "genshin", name: "原神" },
      { id: "starrail", name: "崩壊：スターレイル" },
      { id: "wutheringwaves", name: "鳴潮" },
      { id: "petitplanet", name: "プチプラネット" },
      { id: "shadowverse", name: "シャドウバース" },
      { id: "manosaba", name: "魔法少女の魔女裁判" },
    ],
  },
];
