# Cloudflare Pages 公開手順

## 1. プロジェクト作成（初回のみ）
1. Cloudflare ダッシュボード → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. GitHub 連携を許可し、リポジトリ `Nukoruk7/Projects` を選択
3. ビルド設定

| 項目 | 値 |
|---|---|
| Project name | `nukoruk`（URL が `https://nukoruk.pages.dev` になる） |
| Production branch | `main` |
| Framework preset | `Astro` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | 空欄 |

4. **Save and Deploy**
- Node のバージョンはリポジトリ直下の `.node-version`（24）から自動で読み込まれる

## 2. 公開URLの反映
- project name が `nukoruk` 以外になった場合、または独自ドメインを使う場合は `src/site.config.ts` の `url` を実際のURLに変更して push
- `url` は OGP、canonical、RSS、サイトマップに使われる

## 3. プレビュー環境
- **Settings → Builds & deployments → Preview branches** で `develop` を対象に設定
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
