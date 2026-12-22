---
version: alpha
name: nukoruk-white-gallery
description: ぬこるく / nukoruk の個人サイト。白い壁に作品を掛けるギャラリー型の構成。白黒と細い罫線を基本に、アクセントは瑠璃色1色のみ。大きな欧文の名前と等幅の小さなラベルで組む。

colors:
  canvas: "#ffffff"
  ink: "#111111"
  sub: "#6e6e6e"
  line: "#e7e7e7"
  surface: "#f4f4f4"
  accent: "#1d4aa0"     # 瑠璃
  on-accent: "#ffffff"
  dark:
    canvas: "#0e0e0f"
    ink: "#f1f1f1"
    sub: "#8f8f93"
    line: "#26262a"
    surface: "#1a1a1d"
    accent: "#88a8f0"
    on-accent: "#0e0e0f"

typography:
  sans:
    fontFamily: "Inter, \"Noto Sans JP\", system-ui, sans-serif"
  mono:
    fontFamily: "\"IBM Plex Mono\", ui-monospace, monospace"
  display:        # トップの名前
    font: sans
    fontSize: "clamp(44px, 9vw, 128px)"
    fontWeight: 600
    letterSpacing: "-0.05em"
    lineHeight: 1
  h1:
    font: sans
    fontSize: 32px
    fontWeight: 600
    letterSpacing: "-0.02em"
  h2:
    font: sans
    fontSize: 22px
    fontWeight: 600
    letterSpacing: "-0.02em"
  body:
    font: sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.8
    letterSpacing: "0.03em"
  small:
    font: sans
    fontSize: 13px
    lineHeight: 1.8
  label:
    font: mono
    fontSize: 11px
    letterSpacing: "0.14em"
    textTransform: uppercase

spacing:
  gutter-pc: "clamp(24px, 4vw, 64px)"
  gutter-sp: 18px
  section: 80px
  block: 24px

rounded:
  icon: 50%        # 丸型（アイコン画像が丸前提）
  chip: 999px
  tag: 4px
  card: 0          # カードは罫線で区切り、角丸と影は使わない

components:
  icon:
    size: { pc: 256px, sp: 152px }
    background: surface
    radius: icon
  nav-current:
    borderBottom: "1px solid {colors.accent}"
  link:
    color: accent
    hover: underline
  button-primary:
    background: accent
    color: on-accent
    radius: chip
  button-outline:
    border: "1px solid {colors.line}"
    color: ink
    radius: chip
  tag:
    color: accent
    border: "1px solid currentColor"
    radius: tag
    font: label
  chip-soon:
    color: sub
    border: "1px solid {colors.line}"
    radius: chip
    font: label
---

# DESIGN.md: ぬこるく / nukoruk

## 1. コンセプト
- 白い壁に作品を掛けるギャラリー型
- サイト自体は黒子。謎解きの画像、曲、文章が主役
- 装飾は罫線、余白、書体差のみ
- 参考: nendo、Vercel、Arc（[awesome-design-md](https://github.com/VoltAgent/awesome-design-md)、[awesome-design-md-jp](https://github.com/kzhrknt/awesome-design-md-jp)）

## 2. 色
- 基本は白黒の5色。文字は純黒を避け `#111111`
- アクセントの瑠璃は次の箇所に限定
  - リンク、矢印
  - 件数などの数字ラベル
  - ナビの現在地を示す下線
  - フォーカスリング
  - 名前末尾の点（`nukoruk.`）と、各ページ見出しの末尾の点（`About.`、`Blog.` など）
  - 主ボタン、タグ
- 見出し、背景面、大きな面には青を使わない
- 正誤判定の色（成功は緑系、失敗は赤系）はアクセントと別枠で扱う
- ダークモードは `prefers-color-scheme` で自動切替。青は明度を上げた `#88a8f0`

## 3. 書体
- 欧文と和文は Inter と Noto Sans JP の混植
- ラベル、日付、件数は IBM Plex Mono。大文字で字間0.14em
- 名前は字間を強く詰めた大きな Inter Semibold
- 日本語の組版
  - 本文: 行間1.8、字間0.03em
  - 見出し: `font-feature-settings: "palt"` で詰め組み
  - 記事本文の幅: `max-width: 40em`（約38字）

## 4. レイアウト
- 配置: 中央寄せの広いコンテナ。最大幅1440px、左右の余白は画面幅の4%（24〜64px）
- 本文や問題文などの読み物は、コンテナの左端に揃えて幅40emに制限
- ヘッダー: 左にロゴ「ぬこるく / nukoruk」、右に等幅ラベルのナビと検索アイコン
- トップページ
  1. Hero: 左に丸型アイコン、右にラベル、名前、bio
  2. Newest: 左に `NEWEST` ラベル、右に記事と謎解きを混ぜた新着5件。各行は日付（等幅）、種別（瑠璃の等幅ラベル）、タイトル、矢印
  3. セクション: About、Blog、Puzzles、Music を4列に並べ、縦の罫線で区切る（SPは1列で横罫線）
  4. Contact: 上下を罫線で挟んだ1行
  5. Footer: 等幅ラベル
- 一覧ページ（Blog、Puzzles）: 罫線で区切った行のリスト。左に日付または番号、中央にタイトルと説明、右にタグと矢印
- 記事ページ: 本文の幅は46rem（他のページの読み物より広め）。目次は幅240pxで、本文との間隔は画面幅の8%（64〜128px）。PCでは本文の右に目次を固定表示し、1024px以下では本文の上に折りたたみで置く
- About ページ: 丸型アイコン160px + 名前 + bio。その下に Skills、Interests、Contact をラベル列200px + 内容の行で並べる。
  - Skills: ジャンル（Language / Framework / Tools）ごとに1行。行頭に等幅の小ラベル。ロゴ（22px、単色 `ink`）+ 名前の幅84pxのタイルを、各タイル1pxの罫線で囲んで並べる（行末の余白は背景色のまま）。ホバーでロゴが瑠璃
  - About: bio とは別の自己紹介文（15px、幅40em）。Skills の上に置く
  - Interests: 単語を `/` 区切りで並べる（18px）。アイコンなし
  - Games: Interests の下。小さな見出し「好きなゲーム」、等幅ラベルのタブ（選択中は瑠璃の下線、件数は瑠璃）で切替。ゲーム名は罫線の丸いピルで並べる。アプリアイコンは使わない
  - Contact: Skills と同じアイコン + 名前のタイル。タイル幅は内容に合わせて1行表示。メールはアドレスの文字のみでリンクなし。未設定の連絡先は「準備中」のチップ
- 検索ページ: 下線のみの入力欄。結果は種別（瑠璃の等幅ラベル）、タイトル、抜粋の行。一致箇所は太字と瑠璃の下線
- 解答済み: 謎解き一覧の行に瑠璃の `✓ SOLVED`、一覧上部に `SOLVED n / 全数`
- キャラクター
  - メガネの子: 作者の分身。アイコン（デフォルメ版）と立ち絵を使用
  - よつは: 作者とは別のキャラクター。現時点では未使用
- アイコン: 丸型。トップは256px（SP 152px）、作成者欄は56px。背景は `surface`
- 立ち絵: 現在は非表示（`site.config.ts` の `standing: null`）。表示する場合の仕様は、画面右下に固定し、不透明度0.16（ダーク時0.12）で本文の背面に置く。高さは画面の90%（最大1100px）。操作の邪魔をしない（pointer-events: none）。768px以下では非表示
- 準備中の項目は文字色を `sub` にし、`準備中` のチップを付ける。リンクにはしない
- ブレークポイント: 640px（コンテナクエリ）、768px（ページ全体）

## 5. 禁止事項
- カードに影や角丸を付けること
- アクセント以外の有彩色を追加すること（正誤判定の色は除く）
- グラデーション、絵文字によるセクション区別
- 全要素の中央寄せ
