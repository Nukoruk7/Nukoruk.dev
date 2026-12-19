# ぬこるく / nukoruk

自作の謎解き、曲、ブログを置く個人サイト。Astro で生成した静的サイトを Cloudflare Pages で公開。

- デザインの決まり: [DESIGN.md](DESIGN.md)
- 公開設定の詳細: [docs/DEPLOY.md](docs/DEPLOY.md)

---

## 1. 準備（初回のみ）

必要なもの: Node.js 22.23 以上（推奨 24）、Git

```bash
git clone https://github.com/Nukoruk7/Projects.git
cd Projects
npm install
npm run dev
```

ブラウザで http://localhost:4321 を開くとサイトを確認できる。ファイルを保存すると自動で再読み込みされる。

## 2. 更新から公開までの流れ

```
develop で編集 → 手元で確認 → develop に push（プレビュー） → main に push（本番に自動公開）
```

```bash
git switch develop            # 作業ブランチに切り替え
# …記事や謎解きを追加・編集…
npm run build                 # エラーがないか確認（任意）
git add -A
git commit -m "ブログ: ○○を追加"
git push origin develop       # プレビュー: https://develop.nukoruk.pages.dev
git push origin develop:main  # 本番: https://nukoruk.pages.dev に自動反映
```

- main に push すると Cloudflare Pages が自動でビルドし、1〜2分で本番に反映
- develop に push した時点では本番は変わらない。プレビューURLで見た目を確認できる
- ビルドに失敗した場合、本番は直前の状態のまま。原因は Cloudflare の **Deployments** 画面のログで確認

## 3. ブログ記事を書く

`src/content/blog/` に Markdown ファイルを1つ追加する。ファイル名がURLになる。

例: `src/content/blog/first-music.md` → `/blog/first-music/`

```markdown
---
title: 初めての曲を作りました
description: 一覧やXのカードに出る短い説明文
published: 2027-01-10
tags: [音楽, 制作メモ]
---

ここから本文。普通の Markdown で書く。

## 見出し

見出し（## と ###）が2つ以上あると、目次が自動で付く。

![画像の説明](/images/blog/first-music.png)

```

| 項目 | 必須 | 内容 |
|---|---|---|
| `title` | ○ | 記事のタイトル |
| `description` | ○ | 一覧、検索結果、Xのカードに出る説明 |
| `published` | ○ | 公開日（`YYYY-MM-DD`） |
| `updated` | | 更新日。書くとトップの Newest でこの日付が使われる |
| `tags` | | タグ。一覧ページで絞り込みに使える |
| `draft` | | `true` にすると公開されない（下書き） |

- 画像は `public/images/` に置き、`/images/ファイル名` で参照
- コードブロックは ` ```js ` のように言語名を付けると色分けされる
- 公開すると、トップの Newest、RSS、サイト内検索に自動で追加される

## 4. 謎解きを作る

`src/content/puzzles/` に Markdown ファイルを1つ追加する。

例: `src/content/puzzles/clock.md` → `/puzzles/clock/`

```markdown
---
no: 5
title: ひらめき小問 〜時計の謎〜
description: 一覧に出る短い説明文
difficulty: 2
tags: [ひらめき]
answers: ["さん", "3"]
hint: 時計の針の位置に注目。
placeholder: 数字またはひらがなで解答
published: 2027-01-10
---

ここに問題文を書く。

<p class="figure">12 → 0<br>6 → ？</p>

![問題の画像](/images/puzzles/clock.png)

## 解説

ここから下は、正解したときだけ表示される。
```

| 項目 | 必須 | 内容 |
|---|---|---|
| `no` | ○ | 通し番号。一覧は番号の大きい順 |
| `title` | ○ | タイトル |
| `description` | ○ | 一覧に出る説明 |
| `difficulty` | ○ | 難易度 1〜3（★の数） |
| `answers` | ○ | 正解。表記ゆれは複数書く（例: `["5", "ご"]`） |
| `tags` | | タグ（ひらめき、暗号、なぞなぞ など） |
| `hint` | | ヒント。「ヒントを見る」ボタンで開く |
| `placeholder` | | 解答欄の薄い文字。省略時は「ひらがなで解答」 |
| `published` | ○ | 公開日 |
| `draft` | | `true` で非公開 |

### 正解判定のルール
- 前後の空白は無視
- カタカナはひらがなとして扱う（「フライパン」→「ふらいぱん」）
- 全角の英数字は半角として扱う（「５」→「5」）
- 英字の大文字と小文字は区別しない
- 上記以外の表記ゆれ（漢字、別の言い方など）は `answers` に追加する

### 答えの扱い
- 公開ページのソースに正解の文字列は出ない（ハッシュで照合）
- `## 解説` 以降は暗号化され、正解した人だけが読める
- ただし Markdown ファイル自体には答えが書かれる。リポジトリが公開の場合、GitHub 上では見える点に注意

### 確認方法
`npm run dev` でページを開き、正解と不正解の両方を入力して確かめる。一度正解するとブラウザに記録されるため、やり直すときはブラウザの開発者ツールで localStorage の `nukoruk:solved` を消す。

## 5. サイト情報を変える

名前、bio、連絡先などは **`src/site.config.ts` だけ** を編集する。

| 変えたいもの | 編集する項目 |
|---|---|
| bio、紹介文 | `bio`、`tagline`、`description` |
| アイコン画像 | 画像を `public/icon.png` などに置き、`icon: "/icon.png"` |
| X のアカウント | `x.handle`（@なし）と `x.url` |
| メール | `contacts` の Mail の `href` を `"mailto:アドレス"` に |
| コメント欄 | `comments`（設定手順は docs/DEPLOY.md の5章） |
| 公開URL | `url`（独自ドメインにしたとき） |

- X を設定すると、トップの連絡先、記事と謎解きの作成者欄、フッター、シェア文に自動で反映
- 名前やタグラインを変えたら `npm run og` でXカード用の画像（`public/og.png`）を作り直す

## 6. 曲のページ

現在は準備中。`src/pages/music/index.astro` が仮ページ。曲を公開する段階で、ブログと同じ形式のコンテンツとして追加する予定。

## 7. コマンド

| コマンド | 内容 |
|---|---|
| `npm run dev` | 開発サーバー（http://localhost:4321）。検索だけは使えない |
| `npm run build` | 本番用にビルドし、検索の索引も作る（`dist/` に出力） |
| `npm run preview` | ビルド結果を確認。検索も動く |
| `npm run og` | Xカード用の画像を再生成 |

## 8. ファイルの場所

```
src/content/blog/       ブログ記事
src/content/puzzles/    謎解き
src/site.config.ts      名前、bio、連絡先などの設定
src/pages/              各ページの作り（通常は触らない）
src/styles/global.css   色や文字などの共通スタイル
public/                 画像など、そのまま公開するファイル
docs/DEPLOY.md          Cloudflare Pages の設定手順
```

## 9. うまくいかないとき

- **ビルドが失敗する**: `npm run build` を手元で実行し、エラーに出るファイル名と行を確認。多いのはフロントマターの書き間違い（必須項目の抜け、日付の形式、`:` の後の空白漏れ）
- **記事が表示されない**: `draft: true` になっていないか、ファイルの拡張子が `.md` か
- **本番に反映されない**: main に push したか確認。Cloudflare の **Deployments** 画面でビルドの状況とログを確認
- **謎解きの正解が通らない**: `answers` に表記ゆれを追加。ひらがな、カタカナ、全角と半角の違いは自動で吸収される
