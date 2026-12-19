# Cloudflare Pages 公開手順

main への push で本番が自動更新される仕組みは、Cloudflare Pages の Git 連携（GitHub 連携）で実現する。リポジトリ側に追加の設定やコードは不要で、下記の初回設定のみで有効になる。

## 1. プロジェクト作成と自動デプロイの有効化（初回のみ）
1. Cloudflare ダッシュボード → **Workers & Pages** → **Create application**
2. 画面下部の **Get started**（または **Continue to Pages**）→ **Import an existing Git repository**
3. **GitHub** を選択して連携を許可し、リポジトリ `Nukoruk7/Projects` を選択 → **Begin setup**
4. **Set up builds and deployments** でビルド設定を入力

| 項目 | 値 |
|---|---|
| Project name | `nukoruk`（URL が `https://nukoruk.pages.dev` になる） |
| Production branch | `main` |
| Framework preset | `Astro` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | 空欄 |

5. **Save and Deploy**。初回ビルドが走り、完了すると公開
- Node のバージョンはリポジトリ直下の `.node-version`（24）から自動で読み込まれる
- 以降は main に push するたびに自動でビルドと公開が行われる
- 注意: 最初に **Direct Upload**（手動アップロード）で作ったプロジェクトは、後から Git 連携に切り替えられない。必ず **Import an existing Git repository** から作る
- 補足: Cloudflare は新規の Git 連携プロジェクトに Workers Builds も推奨している。本サイトは `_redirects`、`_headers` を含め Pages 前提の構成のため、Pages を使う

### 自動デプロイの確認
- **Settings → Build → Branch control** の **Production branch** が `main`、自動デプロイが有効になっていること
- push 後、プロジェクトの **Deployments** に新しいビルドが表示され、Success になれば反映済み

## 2. 公開URLの反映
- project name が `nukoruk` 以外になった場合、または独自ドメインを使う場合は `src/site.config.ts` の `url` を実際のURLに変更して push
- `url` は OGP、canonical、RSS、サイトマップに使われる

## 3. プレビュー環境
- **Settings → Build → Branch control** の **Preview branch** で **Custom branches** を選び、`develop` を対象に設定
- develop への push ごとに `https://develop.nukoruk.pages.dev` で確認できる

## 4. 独自ドメイン（任意）
1. プロジェクト → **Custom domains** → **Set up a custom domain**
2. ドメインを入力し、案内どおりに DNS を設定（Cloudflare でドメインを管理している場合は自動）
3. `src/site.config.ts` の `url` を独自ドメインに変更

## 5. コメント欄（giscus、任意）
1. GitHub のリポジトリ設定 → **General → Features** で **Discussions** を有効化（リポジトリは公開が必要）
2. https://github.com/apps/giscus から giscus アプリをリポジトリにインストール
3. https://giscus.app/ja でリポジトリ名を入力し、カテゴリ（例: Announcements）を選択
4. 表示された `data-repo`、`data-repo-id`、`data-category`、`data-category-id` を `src/site.config.ts` の `comments` に設定

## 6. 公開後の確認
- [ ] トップ、Blog、Puzzles、Music が表示される
- [ ] `/quiz/quiz1.html` が `/puzzles/symbols/` に転送される
- [ ] 謎解きで正解すると解説が表示される（HTTPS 必須の暗号 API を使用）
- [ ] `/rss.xml`、`/sitemap-index.xml` が開ける
- [ ] `/search/` で日本語のキーワード（例: サイコロ）が検索できる
- [ ] X の Card Validator などで OGP 画像が表示される

## 補足
- `public/_redirects`: 旧URLの転送
- `public/_headers`: セキュリティヘッダーと、`/_astro/*` の長期キャッシュ
- OGP 画像は `npm run og` で `public/og.png` に再生成（名前やタグラインを変えたとき）
