# Daily Dashboard - デイリーレポート & タスク管理

Next.js + React + Tailwind CSS + shadcn/ui で構築されたWebダッシュボードです。

## 機能

### 1. ダッシュボード
- 本日のタスク一覧
- 完了/進行中/期限超過の統計
- 完了率グラフ
- 外部連携データ表示（未読メール、GitHub通知、予定）

### 2. タスク管理
- タスクの追加/編集/削除
- ステータス管理（未着手/進行中/完了）
- 優先度設定（低/中/高）
- 期限設定
- 検索・フィルタリング

### 3. デイリーレポート
- 日付ごとの活動記録
- 完了タスク/進行中タスクの自動集計
- 明日の予定管理
- メモ・振り返り機能
- 外部データ連携表示

## 技術スタック

- **フロントエンド**: Next.js 14, React 18, TypeScript
- **スタイリング**: Tailwind CSS
- **UIコンポーネント**: shadcn/ui
- **アイコン**: Lucide React
- **日付処理**: date-fns
- **データ永続化**: LocalStorage

## 使い方

### ローカル開発

```bash
# 依存関係のインストール
npm install

# 開発サーバー起動
npm run dev

# http://localhost:3000 でアクセス
```

### ビルド

```bash
# 本番ビルド
npm run build

# distフォルダに出力
```

### Vercelへのデプロイ

1. GitHubリポジトリにプッシュ
2. Vercelで「Import Project」を選択
3. リポジトリを選択してデプロイ
4. 自動的にビルド・デプロイが実行されます

## データの永続化

すべてのデータはブラウザのLocalStorageに保存されます。
- タスクデータ
- デイリーレポート
- 設定（将来実装予定）

## 将来の拡張予定

- Gmail API連携（未読メール数、重要メール）
- GitHub API連携（通知、PR、ワークフロー状態）
- Google Calendar API連携（予定の取得）
- バックエンドAPI + データベース連携
- ユーザー認証

## ライセンス

MIT License
