# Insighta プロジェクト構成

## 完全なフォルダ構造

```
insighta/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # ランディングページ
│   ├── layout.tsx                # ルートレイアウト
│   ├── survey/
│   │   └── page.tsx              # 診断画面
│   ├── result/
│   │   └── [id]/
│   │       └── page.tsx          # 結果表示画面
│   ├── dashboard/
│   │   └── page.tsx              # マイページ（診断履歴）
│   ├── contact/
│   │   └── page.tsx              # 問い合わせフォーム
│   └── api/
│       └── ai-insight/
│           └── route.ts          # AI分析API
│
├── components/                    # UIコンポーネント
│   ├── SurveyForm.tsx            # ✅ 診断フォーム
│   ├── ResultDashboard.tsx       # ✅ 結果ダッシュボード
│   ├── RadarChart.tsx            # ✅ レーダーチャート
│   ├── ActionList.tsx            # アクション提案リスト
│   ├── ScoreCard.tsx             # スコアカード
│   └── Header.tsx                # ヘッダー
│
├── lib/                          # ビジネスロジック
│   ├── scoring.ts                # ✅ スコア計算ロジック
│   ├── resultGenerator.ts        # ✅ 結果生成ロジック
│   ├── firebase.ts               # ✅ Firebase操作
│   └── aiService.ts              # ✅ Claude API連携
│
├── data/                         # データ定義
│   └── questions.ts              # ✅ 質問定義JSON（20問）
│
├── types/                        # TypeScript型定義
│   └── index.ts                  # ✅ 型定義
│
├── public/                       # 静的ファイル
│   ├── images/
│   └── favicon.ico
│
├── .env.example                  # ✅ 環境変数テンプレート
├── package.json                  # ✅ パッケージ定義
├── tsconfig.json                 # TypeScript設定
├── tailwind.config.ts            # Tailwind CSS設定
└── next.config.js                # Next.js設定
```

## ✅ 実装済みファイル

### コアロジック（完全実装）
- `data/questions.ts` - 20問の質問定義（重み付き）
- `types/index.ts` - 型定義
- `lib/scoring.ts` - スコア計算ロジック
- `lib/resultGenerator.ts` - 結果生成・アクション提案
- `lib/aiService.ts` - Claude API連携
- `lib/firebase.ts` - Firebase操作

### UI コンポーネント（実装済み）
- `components/SurveyForm.tsx` - 診断フォーム
- `components/ResultDashboard.tsx` - 結果表示
- `components/RadarChart.tsx` - レーダーチャート

### 設定ファイル
- `package.json` - 依存関係定義
- `.env.example` - 環境変数テンプレート

## 未実装ファイル（次のステップ）

### 画面ページ
- `app/page.tsx` - ランディングページ
- `app/survey/page.tsx` - 診断画面
- `app/result/[id]/page.tsx` - 結果表示画面
- `app/dashboard/page.tsx` - マイページ
- `app/contact/page.tsx` - 問い合わせフォーム
- `app/api/ai-insight/route.ts` - AI分析API

### 補助コンポーネント
- `components/ActionList.tsx`
- `components/ScoreCard.tsx`
- `components/Header.tsx`

## セットアップ手順

```bash
# 1. 依存関係インストール
npm install

# 2. 環境変数設定
cp .env.example .env.local
# .env.local を編集してFirebaseとAnthropic APIキーを設定

# 3. 開発サーバー起動
npm run dev

# 4. ビルド
npm run build
```

## Firestore データ構造

### surveyResponses コレクション
```typescript
{
  id: string
  userId: string
  answers: SurveyAnswer[]
  totalScore: number
  categoryScores: CategoryScores
  createdAt: Timestamp
}
```

### diagnosisResults コレクション
```typescript
{
  id: string
  totalScore: number
  totalLevel: ScoreLevel
  categoryResults: CategoryResult[]
  topIssues: CategoryResult[]
  aiInsight?: string
  createdAt: Timestamp
}
```

### contacts コレクション
```typescript
{
  id: string
  userId: string
  resultId: string
  message: string
  email?: string
  createdAt: Timestamp
  status: 'new' | 'contacted' | 'closed'
}
```

## テスト方法

### スコアリングロジックのテスト
```typescript
import { generateDummyAnswers, calculateAllCategoryScores } from '@/lib/scoring';

// 低スコアシナリオ
const badAnswers = generateDummyAnswers('bad');
const scores = calculateAllCategoryScores(badAnswers);
console.log(scores); // { marketing: 20, operations: 25, ... }

// 高スコアシナリオ
const goodAnswers = generateDummyAnswers('good');
const goodScores = calculateAllCategoryScores(goodAnswers);
console.log(goodScores); // { marketing: 85, operations: 90, ... }
```

### 結果生成のテスト
```typescript
import { generateDiagnosisResult, logDiagnosisResult } from '@/lib/resultGenerator';

const result = generateDiagnosisResult('test-001', badAnswers);
logDiagnosisResult(result);
```

## 拡張性

### 質問の追加・変更
`data/questions.ts` のみを編集。カテゴリ・重み・質問文を自由に変更可能。

### 業種別テンプレート化
```typescript
// data/questions.restaurant.ts
// data/questions.salon.ts
// data/questions.consulting.ts
```

### SaaS化
- ユーザー登録機能追加
- 診断履歴の永続化
- チーム機能
- 比較分析機能
