# ぬこるく / nukoruk 個人サイト 開発ガイド

## 1. 概要
- 自作の謎解き、曲、ブログを載せる個人サイト
- デザインの基準は `DESIGN.md`。色、書体、余白、部品はここに従う
- ホスティングは Cloudflare Pages（ビルド: `npm run build`、出力: `dist/`）。手順は `docs/DEPLOY.md`

## 2. 技術スタック
- Astro（静的出力）、TypeScript、素のCSS
- UIフレームワーク、CSSフレームワークは導入しない
- フォント: Inter + Noto Sans JP + IBM Plex Mono（Google Fonts、`BaseLayout.astro` で読み込み）

## 3. ディレクトリ構成
```
src/
├─ site.config.ts          公開URL、名前、bio、アイコン、作成者の X、連絡先、ナビ
├─ about.config.ts         About の自己紹介、Skills、Interests、Games
├─ content.config.ts       コンテンツのスキーマ
├─ content/puzzles/<slug>/ 謎解き（1問1フォルダ: index.md + 画像）
├─ content/blog/*.md       ブログ記事
├─ layouts/BaseLayout.astro
├─ components/             Header, Footer, PageHead, ComingSoon, AuthorCard, Comments, Icon, TechIcon
├─ lib/answer.ts           正誤判定と解説の暗号化（ビルド時とブラウザで共用）
├─ lib/content.ts          記事、謎解き、Newest の取得と日付整形
├─ lib/solved.ts           解答済みの記録（localStorage）
├─ lib/puzzle-images.ts    謎解きフォルダ内の画像を WebP 化して差し込み
├─ lib/difficulty.ts       難易度の上限（MAX_DIFFICULTY）と★表示
├─ lib/satteri-spacer.mjs  全角スペースだけの行を半行の空きに変換（Markdown プラグイン）
├─ pages/                  ルーティング（about.astro、rss.xml.ts、search.astro など）
└─ styles/global.css       トークン、基本設定、共通部品、本文(.prose)
public/
├─ _redirects              旧URLの転送（Cloudflare Pages）
├─ _headers                セキュリティヘッダー、キャッシュ
├─ og.png                  OGP 画像（`npm run og` で再生成）
├─ images/*.png            キャラクターの元画像（大きいので直接は表示しない）
├─ images/opt/             最適化済みの画像（`npm run images` で再生成）
└─ favicon.svg
scripts/og-image.mjs       OGP 画像の生成
scripts/optimize-images.mjs  アイコン、ファビコン、立ち絵の WebP 化と縮小
docs/DEPLOY.md             Cloudflare Pages の公開手順
README.md                  公開用の説明（GitHub で誰でも見られる）
README.private.md          作者専用の運用メモ（.gitignore 対象、コミットしない）
```

## 4. 謎解きの追加
- `src/content/puzzles/<slug>/index.md` を作成。フォルダ名がURL `/puzzles/<slug>/` になる
- 画像は同じフォルダに置き、`![説明](./figure.png)` で参照（png, jpg, webp, avif）。ビルド時に WebP 化、幅1280pxに縮小
- 画像の説明文（alt）に答えのヒントを書かない（読み上げと検索の対象）
- フロントマター: `no`, `title`, `description`, `difficulty`(1〜5、上限は `lib/difficulty.ts` の `MAX_DIFFICULTY`), `tags`, `answers`, `hint`, `placeholder`, `published`, `draft`
- 本文 = 問題文。`## 解説` 以降は解説として扱う
- 図や記号の中央表示は `<p class="figure">…</p>`
- 正解の平文はHTMLに出力しない
  - 照合: `SHA-256("id:{slug}:{正規化した解答}")`
  - 解説: 解答から導いた鍵で AES-GCM 暗号化し、正解時のみ復号
- 正規化: NFKC → trim → カタカナをひらがなに → 小文字化
- 不正解時は再挑戦可。正解時に入力欄とボタンを無効化
- Enter キーは form の submit で処理
- 正解した入力を `lib/solved.ts` でブラウザに保存。再訪時は解説を復元し、一覧に SOLVED を表示

## 5. ブログ記事の追加
- `src/content/blog/<slug>.md` を作成。URL は `/blog/<slug>/`
- フロントマター: `title`, `description`, `published`, `updated`(任意), `tags`, `draft`
- `##` と `###` の見出しが2つ以上あると目次を自動表示
- コードブロックは言語名を付けると自動でハイライト（Shiki、ライト/ダーク切替）
- トップの Newest には記事と謎解きが日付順で最大5件並ぶ（記事は `updated` を優先）
- 半行の空き: 全角スペースだけの行（前後に空行）を書く。`.prose > .spacer` の高さで調整
- Markdown 処理系は Astro 7 標準の Sätteri（`astro.config.mjs` の `markdown.processor`）。remark/rehype プラグインは使えない。拡張は Sätteri の `hastPlugins` / `mdastPlugins` で書く

## 6. 検索とコメント
- 検索は Pagefind。`npm run build` の後段で `dist/pagefind/` に索引を生成（`npm run dev` では検索不可）
- 索引対象は `data-pagefind-body` を付けた記事と謎解きのみ。ヒント、解答欄、作成者欄、目次は `data-pagefind-ignore`
- 種別は `data-pagefind-meta="kind:Blog|Puzzle"`
- コメントは giscus。`site.config.ts` の `comments` を設定するとブログ記事に表示。謎解きには付けない（答えのネタバレ防止）

## 7. コーディング規約
- 色はトークン（`var(--accent)` など）のみ。リテラルの色指定禁止
- 瑠璃（`--accent`）の使用箇所は DESIGN.md の範囲に限定
- ダークモードは `prefers-color-scheme` で対応。新しいトークンには両方の値を定義
- コンポーネント固有のスタイルは `.astro` 内の `<style>`（スコープ付き）。共通部品は `global.css` にセクション分けして追加
- ブレークポイント: 1024px（記事の目次）、768px（ページ）、480px（フォームなど細部）
- 準備中の項目はリンクにせず `.chip` で「準備中」と表示
- サイト名、bio、作成者の X、連絡先は `site.config.ts` のみを編集
- X は `x.handle` と `x.url` を設定すると、トップの連絡先、作成者欄、フッター、シェア文(via)、twitter:creator に反映
- 記事と謎解きの末尾には `AuthorCard` を置く
- About の自己紹介 / Skills / Interests / Games は `src/about.config.ts` で管理
  - 自己紹介（`introduction`）は bio とは別の文章。1要素 = 1段落
  - Skills は `skillGroups`（ジャンルごとに1行）。アイコンは Simple Icons（CC0、`si:<slug>`）を単色で描画。無いものは線画（`line:code` / `line:terminal`）
  - Interests は単語のみ（アイコンなし）
  - Games はタブ（音楽ゲーム / 戦闘系 / その他）で、名前のみ表示。アプリアイコンは各社の規約で禁止または許可が確認できないため使わない
  - Contact は Skills と同じアイコン + 名前のタイル
- キャラクター: メガネの子（glasses-girl）は作者の分身。よつは（yotsuha）は作者とは別のキャラクター。作者を表す箇所にはメガネの子だけを使う
- 画像は `public/images/opt/` の最適化済みファイルを参照し、元の PNG は直接使わない

## 8. コマンド
- `npm run dev` 開発サーバー
- `npm run build` ビルドと検索索引の生成
- `npm run preview` ビルド結果の確認
- `npm run og` OGP 画像の再生成
- `npm run images` キャラクター画像の最適化

## 9. Git 運用
- コミットメッセージは一文の概要のみ（例: `Phase 4: 横幅拡張、検索、解答済み記録を追加`）。箇条書きの本文は書かない
- 更新手順や書き方の説明は README.private.md に追記し、README.md には載せない
- 作業ブランチ: `develop`。作業中の push は develop へ
- Phase 完了ごとに `develop` を `main` へ push（このリポジトリに限り main への push を許可。グローバル CLAUDE.md の禁止規定より優先）
