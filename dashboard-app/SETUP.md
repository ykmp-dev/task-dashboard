# Daily Dashboard セットアップガイド

## 📁 ソースコードの場所

```
/home/openclaw/.openclaw/workspace-kaito/dashboard-app/
```

## 🚀 Vercelへのデプロイ方法

### 方法1: GitHub + Vercel連携（推奨）

1. GitHubにリポジトリを作成
2. ソースコードをプッシュ:
```bash
cd /home/openclaw/.openclaw/workspace-kaito/dashboard-app
git remote add origin https://github.com/YOUR_USERNAME/daily-dashboard.git
git push -u origin master
```

3. Vercel (https://vercel.com) にログイン
4. 「Add New Project」→ GitHubリポジトリを選択
5. 自動的にビルド・デプロイが実行されます

### 方法2: Vercel CLI

1. Vercelにログイン:
```bash
npx vercel login
```

2. デプロイ実行:
```bash
cd /home/openclaw/.openclaw/workspace-kaito/dashboard-app
npx vercel --prod
```

## 📱 使い方

### ダッシュボード
- ホーム画面で本日のタスク概要を確認
- 完了率、進行中タスク数、期限超過タスク数を表示
- 外部連携データ（メール、GitHub、予定）を表示

### タスク管理
- 「タスク管理」ページでタスクの追加/編集/削除
- ステータス: 未着手 → 進行中 → 完了
- 優先度: 低/中/高
- 期限設定可能

### デイリーレポート
- 「レポート」ページで日付ごとの活動を記録
- 完了タスクと進行中タスクが自動集計
- 明日の予定を追加
- メモ・振り返りを記録

## 💾 データの保存

すべてのデータはブラウザのLocalStorageに保存されます。
- 別のブラウザではデータは共有されません
- ブラウザのデータを消去すると失われます

## 🔧 技術スタック

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- shadcn/ui
- date-fns

## 📝 注意事項

- 外部API連携（Gmail/GitHub/Calendar）は現在モックデータです
- 将来的に実際のAPI連携に置き換えることができます
