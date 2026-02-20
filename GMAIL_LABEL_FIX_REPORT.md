# Gmail自動カテゴライズ機能 - 修正報告書

## 概要
Gmail自動カテゴライズ機能のラベル付与機能について調査・修正を行いました。

## 調査結果

### 1. gogcliのラベル付与機能確認
**結論: 可能 ✓**

gogcliには以下のラベル付与コマンドがあります：

```bash
# スレッドにラベルを追加
$ gog gmail thread modify <threadId> --add "ラベルID" --remove "INBOX"

# オプション:
#   --add: 追加するラベル（カンマ区切り、名前またはID）
#   --remove: 削除するラベル（カンマ区切り、名前またはID）
```

### 2. 既存スクリプトの問題点

ログ分析により、以下の問題が判明しました：

```
[2026-02-20 06:01:24] 警告: ラベルIDが取得できませんでした: Shopping
```

**根本原因: サブシェル問題**
- パイプ `|` を使った while ループはサブシェルで実行される
- `declare -A CREATED_LABELS` での配列値が親シェルに反映されない
- そのため、ラベル作成済みフラグが正しく機能していなかった

## 修正内容

### 修正版スクリプト: `gmail-auto-categorize.sh` (v3)

#### 主な変更点

1. **サブシェル問題の解消**
   ```bash
   # Before (問題あり)
   echo "$EMAILS" | jq -c '.threads[]' | while read -r thread; do
       ...
   done
   
   # After (修正後)
   while IFS= read -r thread; do
       ...
   done < <(echo "$EMAILS" | jq -c '.threads[]')
   ```

2. **ラベル追跡の改善**
   - 一時ファイルを使用して作成済みラベルを追跡
   - サブシェル間でも値が共有される

3. **ラベルID取得ロジックの強化**
   - `get_or_create_label()` 関数を新設
   - ラベル作成後、確実にIDを取得するよう改善
   - 作成済みラベルのキャッシュ機能

4. **ルールベース判定の強化**
   - Wolt, Uber など Food/Shopping 関連の判定を追加
   - 求人関連キーワードの追加

## 動作フロー

```
1. 未読メールを取得 (gog gmail search)
2. 各スレッドを処理:
   a. ルールベースでカテゴリ判定
   b. ルールで判定できない場合はAI判定
   c. ラベルIDを取得または作成
   d. ラベル付与 + INBOXから削除（アーカイブ）
3. 完了ログを出力
```

## 使用例

```bash
# 環境変数設定
export GOG_KEYRING_PASSWORD="openclaw-gogcli-2026"
export GOG_ACCOUNT="yuuya12kamada19@gmail.com"
export ZAI_API_KEY="your-api-key"

# 実行
/home/openclaw/.openclaw/workspace/scripts/gmail-auto-categorize.sh
```

## ログ出力先

```
/home/openclaw/.openclaw/logs/gmail-categorize.log
```

## 確認済みラベル一覧

既に作成されているカテゴリラベル：
- Shopping (Label_12)
- Work (Label_13)
- Recruitment (Label_14)
- Food (Label_15)
- Other (Label_11)

## ステータス

✅ **修正完了**
- スクリプト修正済み
- 実行権限付与済み
- 次回実行時からラベル付与機能が正常に動作します

## 注意事項

- レート制限対策として各処理間に1〜2秒の遅延を設定
- APIエラーの場合は自動的にリトライする仕組みを搭載
- ログで処理状況を確認可能