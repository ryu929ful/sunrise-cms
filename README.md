# Sunrise CMS

**Next.js / TypeScript / Prisma / Supabase を用いて個人開発した、ヘッドレスCMS型のコンテンツ管理システムです。**

記事・制作実績・カテゴリ・タグ・技術情報・画像などを管理し、
REST APIを通じて公開用Webサイトへコンテンツを提供するヘッドレスCMSです。

管理画面の操作性に加え、データベース設計、API設計、認証機能、
UI実装、コンテンツ配信まで一貫して設計・実装することを目的に制作しました。

## 公開URL・ソースコード

| 項目 | URL |
| --- | --- |
| 管理画面（Sunrise CMS） | [公開サイト](https://sunrise-cms.vercel.app/) |
| 公開側Webサイト（Sunrise Web） | [公開サイト](https://sunrise-web-one.vercel.app/) |
| Sunrise CMS ソースコード | [GitHub](https://github.com/ryu929ful/sunrise-cms) |
| Sunrise Web ソースコード | [GitHub](https://github.com/ryu929ful/sunrise-web) |

## デモ用ログイン情報

管理画面へのアクセスには認証が必要です。
以下のデモ用アカウントでログインできます。

| 項目 | ログイン情報 |
| --- | --- |
| ID（メールアドレス） | `admin@example.com` |
| Password | `Admin1121` |

> デモ環境では、実際の管理画面の操作や各種機能をご確認いただけます。

## 主な機能

| 機能 | 内容 |
| --- | --- |
| ダッシュボード | コンテンツ管理用の管理画面 |
| 記事管理 | 記事の登録・編集・削除、下書き／公開ステータス、カテゴリ・タグ紐付け |
| 制作実績管理 | 制作実績の登録・編集・削除、使用技術・GitHub URL・デモURLの管理 |
| リッチテキスト編集 | Lexicalを用いた本文編集 |
| プレビュー | 記事・制作実績の入力内容を保存前に確認 |
| 分類マスタ | カテゴリ・タグ・技術情報の管理 |
| メディア管理 | 画像アップロード、画像情報・サムネイルの管理 |
| 検索・一覧表示 | キーワード検索、絞り込み、ページネーション |
| 認証 | Auth.jsによる管理画面ログイン |
| レイアウト | MUIベースの管理UI、収納可能なサイドバー |

## 技術スタック

| 領域 | 技術 |
| --- | --- |
| フレームワーク | Next.js 16（App Router）、React 19、TypeScript |
| UI | MUI、Emotion |
| フォーム・検証 | React Hook Form、Zod |
| データ取得 | SWR |
| リッチテキスト | Lexical |
| DB・ORM | PostgreSQL（Supabase）、Prisma 7 |
| ファイル保存 | Supabase Storage |
| 認証 | Auth.js（Credentials / JWTセッション）、bcryptjs |
| デプロイ | Vercel |

## システム構成

```text
[管理者]
   │
   ▼
[Sunrise CMS / Next.js]
   ├── 管理画面（React / MUI / RHF / Lexical）
   ├── 認証（Auth.js）
   └── API（Next.js Route Handlers）
           ├── Prisma ── PostgreSQL（Supabase）
           └── Supabase Storage（画像）

[Sunrise Web / 公開サイト]
   └── API経由でコンテンツを取得・表示
```

CMSと公開サイトを分離することで、コンテンツの管理機能と閲覧機能を独立して開発できる構成にしています。

## データモデル

`prisma/schema.prisma` では次のモデルを定義しています。

| モデル | 用途・主な関係 |
| --- | --- |
| `Article` | 記事。カテゴリ・タグと多対多、サムネイルに`Media`を参照 |
| `Work` | 制作実績。使用技術ID群、GitHub／デモURL、サムネイルを保持 |
| `Category` | 記事カテゴリ |
| `Tag` | 記事タグ |
| `Technology` | 使用技術のマスタ |
| `Media` | 画像URL・Storageパス・MIMEタイプなどの管理 |
| `User` | 管理者情報、パスワードハッシュ、ロール |
| `SiteSettings` | サイト名・説明・URLなどの設定 |

`Article`と`Category`／`Tag`はPrismaのリレーションを使用しています。一方、`Work.technologyIds`は文字列配列として保持しているため、`Technology`との外部キーリレーションではありません。

詳細は [`prisma/schema.prisma`](./prisma/schema.prisma) を参照してください。

## 実装で意識したこと

- **管理画面としての使いやすさ：** 一覧検索・絞り込み・ページネーション、フォームバリデーション、保存前プレビューを整備。
- **フォームの状態管理：** React Hook FormとZodを組み合わせ、作成・編集時の入力制御と検証を実装。
- **リッチテキストの扱い：** Lexicalの編集データを保存し、プレビュー時には読み取り専用で表示。
- **CMSと公開サイトの分離：** コンテンツ管理と表示の責務を分け、API経由で連携。
- **認証とデータ保存：** Auth.jsによるログイン処理と、Prisma経由のデータアクセスを実装。

## ローカル起動

### 前提

- Node.js（利用するバージョンは`package.json`の`volta`設定を参照）
- npm
- PostgreSQL／Supabaseの接続環境

```bash
npm install
```

ローカルの環境変数を設定してください。必要な変数名・接続方式は、リポジトリ内のPrisma・Supabase・Auth.js設定に合わせて確認してください。**DB接続文字列、Storageの秘密鍵、認証シークレットはコミットしないでください。**

```bash
npx prisma generate
npm run dev
```

開発サーバー: http://localhost:3000

> 新しいDBを利用する場合は、データベースのスキーマ適用と管理者ユーザーの作成が別途必要です。既存の本番DBに対して、検証せずに`prisma db push`等を実行しないでください。

## 今後の改善予定

- Vitestによるバリデーション・ロジックの単体テスト
- Playwrightによる管理画面のE2Eテスト
- GitHub Actionsによるテスト自動実行
- レスポンシブ対応・操作性の継続的な改善
- デモ環境と公開環境の運用分離

※ 自動テストは現時点では未導入です。

## 制作について

個人開発のプロジェクトです。実務で経験したCMS管理画面の機能追加・運用保守の知見を踏まえつつ、設計・実装・デプロイを通してNext.js／React／TypeScriptを学習する目的で制作しました。公開にあたっては、会社・顧客の非公開コードや内部データを含めない方針です。
