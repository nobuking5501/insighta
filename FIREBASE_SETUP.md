# Firebase セットアップガイド

## ⚠️ 重要なセキュリティ対策

### 1. Firestore セキュリティルールのデプロイ（必須）

現在、Firestoreは**テストモードで全開放状態の可能性があります**。
以下の手順で必ずセキュリティルールをデプロイしてください。

```bash
# Firebase CLIインストール（未インストールの場合）
npm install -g firebase-tools

# Firebaseにログイン
firebase login

# プロジェクト初期化
firebase init firestore

# ルールのデプロイ
firebase deploy --only firestore:rules
```

### 2. Firebase Console でのセキュリティ設定

https://console.firebase.google.com/project/insighta-2d497

#### Authentication（認証）
1. 左メニューから「Authentication」を選択
2. 「Sign-in method」タブを開く
3. 「Anonymous（匿名）」を有効化
4. 保存

#### Firestore Database
1. 左メニューから「Firestore Database」を選択
2. 「Rules」タブを開く
3. 以下のルールが適用されているか確認（`firestore.rules`の内容）
4. 適用されていない場合は、手動でコピー＆ペーストして「公開」

#### App Check（推奨）
不正アクセス防止のため、App Checkの有効化を推奨します。

1. 左メニューから「App Check」を選択
2. 「Register」をクリック
3. reCAPTCHA v3を選択
4. サイトキーを取得・設定

---

## 環境変数の確認

`.env.local` ファイルが正しく作成されているか確認してください。

```bash
cat .env.local
```

以下の内容が含まれていることを確認：

```
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyA7SIEk3CAfLvtr5o01-ajQky7PJROdQOk
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=insighta-2d497.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=insighta-2d497
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=insighta-2d497.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=981978467277
NEXT_PUBLIC_FIREBASE_APP_ID=1:981978467277:web:4f18770df49d00b5a81284
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-06G91XTF35
```

---

## Firestore データ構造の作成

Firestoreは自動でコレクションを作成しますが、手動で確認したい場合：

### Firebase Console での確認
1. https://console.firebase.google.com/project/insighta-2d497/firestore
2. 以下のコレクションが作成されます（初回データ保存時）：
   - `surveyResponses`
   - `diagnosisResults`
   - `contacts`

### インデックスの作成（必要に応じて）

`getUserDiagnosisHistory()` で複合クエリを使用する場合、以下のインデックスが必要です：

1. Firestore Console の「Indexes」タブを開く
2. 以下のインデックスを作成：

**surveyResponses コレクション**
- userId (Ascending)
- createdAt (Descending)

エラーが出た場合、Firebase が自動でインデックス作成リンクを提供します。

---

## セキュリティチェックリスト

- [ ] `.env.local` が `.gitignore` に含まれている
- [ ] Firestore セキュリティルールがデプロイされている
- [ ] 匿名認証が有効化されている
- [ ] APIキーがGitにコミットされていない
- [ ] 本番環境では環境変数を Vercel/Netlify 等で設定

---

## 本番デプロイ時の追加設定

### Vercel デプロイの場合

1. Vercel ダッシュボードで環境変数を設定
2. Settings > Environment Variables
3. `.env.local` の内容をすべて追加

### Firebase Hosting デプロイの場合

```bash
firebase init hosting
firebase deploy --only hosting
```

---

## トラブルシューティング

### エラー: "Missing or insufficient permissions"
→ Firestoreセキュリティルールがデプロイされていない可能性があります。
→ `firebase deploy --only firestore:rules` を実行してください。

### エラー: "Firebase: Error (auth/operation-not-allowed)"
→ Firebase Console で匿名認証が有効化されていません。
→ Authentication > Sign-in method > Anonymous を有効化してください。

### エラー: "The query requires an index"
→ 複合クエリに必要なインデックスが作成されていません。
→ エラーメッセージ内のリンクからインデックスを作成してください。

---

## 開発環境での動作確認

```bash
npm install
npm run dev
```

ブラウザで http://localhost:3000 を開いて、以下を確認：
1. 匿名ログインが成功する
2. 診断を完了できる
3. 結果がFirestoreに保存される
4. Firebase Console でデータが確認できる

---

## 次のステップ

1. ✅ Firestore セキュリティルールのデプロイ
2. ✅ 匿名認証の有効化
3. ⏳ 画面ページの実装（app/配下）
4. ⏳ 本番デプロイ
5. ⏳ ドメイン設定
