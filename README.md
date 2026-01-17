# Insighta - 問題点可視化サーベイアプリ

答えるだけで、自分でも気づいていなかった"本当の問題"が見える

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 環境変数の設定

`.env.local` ファイルは既に作成済みです。
Anthropic APIキーを追加する場合は、以下を編集してください：

```bash
ANTHROPIC_API_KEY=your_api_key_here
```

### 3. Firebase セキュリティルールのデプロイ（必須）

```bash
# Firebase CLIインストール
npm install -g firebase-tools

# ログイン
firebase login

# プロジェクト初期化
firebase init firestore

# ルールのデプロイ
firebase deploy --only firestore:rules
```

詳細は `FIREBASE_SETUP.md` を参照してください。

### 4. Firebase Console での設定

https://console.firebase.google.com/project/insighta-2d497

- Authentication > Anonymous認証を有効化
- Firestore Database > ルールが適用されているか確認

### 5. 開発サーバー起動

```bash
npm run dev
```

http://localhost:3000 でアプリが起動します。

## プロジェクト構成

詳細は `PROJECT_STRUCTURE.md` を参照してください。

```
insighta/
├── app/                    # Next.js App Router
│   ├── page.tsx           # ランディングページ
│   ├── survey/page.tsx    # 診断画面
│   ├── result/[id]/page.tsx  # 結果表示
│   └── api/ai-insight/    # AI分析API
├── components/            # UIコンポーネント
├── lib/                   # ビジネスロジック
├── data/                  # 質問定義
└── types/                 # 型定義
```

## 主要機能

### 診断機能
- 20問の質問（4カテゴリ）
- 重み付けスコアリング
- 結果の可視化（レーダーチャート）

### 結果表示
- カテゴリ別スコア
- 優先課題TOP3
- 具体的な改善アクション提案

### AI分析（オプション）
- Claude APIによる個別コメント生成
- 追加ヒアリング質問の提案

## デプロイ

### Vercel へのデプロイ

```bash
# Vercel CLIインストール
npm i -g vercel

# デプロイ
vercel
```

環境変数を Vercel ダッシュボードで設定してください。

### Firebase Hosting へのデプロイ

```bash
npm run build
firebase init hosting
firebase deploy --only hosting
```

## テスト

### スコアリングロジックのテスト

```typescript
import { generateDummyAnswers, calculateAllCategoryScores } from '@/lib/scoring';
import { generateDiagnosisResult } from '@/lib/resultGenerator';

const answers = generateDummyAnswers('bad');
const result = generateDiagnosisResult('test', answers);
console.log(result);
```

## セキュリティ

- Firebase認証（匿名）
- Firestoreセキュリティルール適用済み
- 環境変数は `.env.local` で管理
- APIキーは `.gitignore` で除外

## 拡張計画

詳細は `EXPANSION_PLAN.md` を参照してください。

- Phase 2: 業種別テンプレート化
- Phase 3: SaaS化
- Phase 4: チーム機能
- Phase 5: 講座連携
- Phase 6: AIコーチング
- Phase 7: API・ホワイトラベル提供

## ライセンス

© 2024 Insighta. All rights reserved.
