import { Category, CATEGORIES } from '@/data/questions';
import {
  SurveyAnswer,
  DiagnosisResult,
  CategoryResult,
  Action,
  ScoreLevel,
} from '@/types';
import {
  calculateAllCategoryScores,
  calculateTotalScore,
  getScoreLevel,
  getScoreLevelDescription,
  extractProblems,
} from './scoring';

/**
 * 診断結果の完全な生成
 * - スコア計算
 * - 問題抽出
 * - アクション提案
 * - 優先度判定
 */

// カテゴリ別のアクション提案を生成
export function generateActions(
  category: Category,
  level: ScoreLevel['level']
): Action[] {
  const actionDatabase: Record<Category, Record<ScoreLevel['level'], Action[]>> = {
    marketing: {
      critical: [
        {
          title: 'お客様の来店経路を記録する',
          description:
            '紙やGoogleフォームで「どこで知りましたか？」を聞くだけでOK。効果のある集客手段が見えてきます。',
          priority: 'high',
          costLevel: 'free',
          timeframe: '今日から',
        },
        {
          title: 'Googleビジネスプロフィールに登録',
          description:
            '無料で地図検索に表示され、口コミも集まります。写真と営業時間を正確に登録しましょう。',
          priority: 'high',
          costLevel: 'free',
          timeframe: '1週間以内',
        },
        {
          title: 'SNSを週1回投稿する習慣をつくる',
          description:
            '完璧を目指さず、スマホで撮った写真+一言でOK。続けることが大切です。',
          priority: 'medium',
          costLevel: 'free',
          timeframe: '今週から',
        },
      ],
      warning: [
        {
          title: '集客データを分析する',
          description:
            'どの媒体から何人来たか、月ごとに振り返りましょう。効果の薄い施策はやめて、効果のあるものに集中できます。',
          priority: 'high',
          costLevel: 'free',
          timeframe: '月1回',
        },
        {
          title: 'リピーター向けの情報発信を始める',
          description:
            'LINE公式アカウントやメールで、既存顧客に定期的に情報を届けましょう。',
          priority: 'medium',
          costLevel: 'low',
          timeframe: '1ヶ月以内',
        },
      ],
      good: [
        {
          title: '集客を自動化・効率化する',
          description:
            '予約システムやチャットボットを導入し、集客にかける時間を減らしつつ成果を維持しましょう。',
          priority: 'low',
          costLevel: 'medium',
          timeframe: '3ヶ月以内',
        },
      ],
    },
    operations: {
      critical: [
        {
          title: '業務を書き出してリスト化する',
          description:
            '毎日やっている作業を箇条書きにするだけでOK。それが業務マニュアルの第一歩です。',
          priority: 'high',
          costLevel: 'free',
          timeframe: '今週中',
        },
        {
          title: '繰り返し作業をテンプレート化',
          description:
            'メール文面、案内文、チェックリストなど、毎回同じことをしている作業をコピペで済むようにしましょう。',
          priority: 'high',
          costLevel: 'free',
          timeframe: '2週間以内',
        },
        {
          title: '予約管理ツールを導入する',
          description:
            '無料のGoogleカレンダー共有や、予約システムを使うだけで、ダブルブッキングや手作業が減ります。',
          priority: 'medium',
          costLevel: 'low',
          timeframe: '1ヶ月以内',
        },
      ],
      warning: [
        {
          title: '業務マニュアルを更新する',
          description:
            '今のやり方を文字や画像で記録し、誰でも対応できる状態にしましょう。',
          priority: 'high',
          costLevel: 'free',
          timeframe: '1ヶ月以内',
        },
        {
          title: '顧客管理をデジタル化する',
          description:
            'スプレッドシートやCRMツールで顧客情報を一元管理し、検索や分析ができるようにしましょう。',
          priority: 'medium',
          costLevel: 'low',
          timeframe: '2ヶ月以内',
        },
      ],
      good: [
        {
          title: '業務の自動化をさらに進める',
          description:
            'Zapierやノーコードツールで、定型業務を自動化し、より付加価値の高い仕事に時間を使いましょう。',
          priority: 'low',
          costLevel: 'medium',
          timeframe: '3ヶ月以内',
        },
      ],
    },
    revenue: {
      critical: [
        {
          title: '売上を月ごとに記録する',
          description:
            'エクセルやスプレッドシートで、月ごとの売上を記録する習慣をつけましょう。それだけで傾向が見えてきます。',
          priority: 'high',
          costLevel: 'free',
          timeframe: '今月から',
        },
        {
          title: '利益率を計算する',
          description:
            '売上から経費を引いて、手元に残るお金を把握しましょう。売上が高くても利益が少ないケースは多いです。',
          priority: 'high',
          costLevel: 'free',
          timeframe: '1週間以内',
        },
        {
          title: 'リピート率を調べる',
          description:
            '一度来たお客様が何割戻ってきているか数えましょう。新規集客よりリピート施策の方がコストは低いです。',
          priority: 'medium',
          costLevel: 'free',
          timeframe: '2週間以内',
        },
      ],
      warning: [
        {
          title: '商品・サービスごとの利益を分析',
          description:
            '何が一番儲かっているか、何が赤字かを明確にし、商品構成を見直しましょう。',
          priority: 'high',
          costLevel: 'free',
          timeframe: '1ヶ月以内',
        },
        {
          title: 'アップセル・クロスセルを設計',
          description:
            '既存顧客に追加で買ってもらえる商品やプランを用意しましょう。',
          priority: 'medium',
          costLevel: 'low',
          timeframe: '2ヶ月以内',
        },
      ],
      good: [
        {
          title: '売上予測と目標管理を導入',
          description:
            '過去データをもとに、今後の売上を予測し、目標に対する進捗を管理しましょう。',
          priority: 'low',
          costLevel: 'low',
          timeframe: '3ヶ月以内',
        },
      ],
    },
    decision: {
      critical: [
        {
          title: '今月やることを3つだけ決める',
          description:
            'すべてを一度にやろうとせず、今月はこれだけ、と優先順位をつけましょう。小さな成功体験が大切です。',
          priority: 'high',
          costLevel: 'free',
          timeframe: '今日',
        },
        {
          title: '相談できる相手を見つける',
          description:
            '商工会議所、士業、同業者など、話を聞いてくれる人とつながりましょう。一人で抱え込まないことが重要です。',
          priority: 'high',
          costLevel: 'free',
          timeframe: '1週間以内',
        },
        {
          title: '事業の目標を紙に書く',
          description:
            '1年後どうなっていたいか、どんな働き方をしたいか、箇条書きで書き出してみましょう。',
          priority: 'medium',
          costLevel: 'free',
          timeframe: '今週中',
        },
      ],
      warning: [
        {
          title: '月次の振り返りの時間をつくる',
          description:
            '月末に1時間だけ、今月の成果と課題を振り返る時間を確保しましょう。',
          priority: 'high',
          costLevel: 'free',
          timeframe: '月1回',
        },
        {
          title: '判断基準を言語化する',
          description:
            '「どういう時にYesと言うか」「何を大切にするか」を明文化することで、迷いが減ります。',
          priority: 'medium',
          costLevel: 'free',
          timeframe: '1ヶ月以内',
        },
      ],
      good: [
        {
          title: '事業計画を定期的に見直す',
          description:
            '半年〜1年ごとに、目標と実績を比較し、計画を更新していきましょう。',
          priority: 'low',
          costLevel: 'free',
          timeframe: '半年ごと',
        },
      ],
    },
  };

  return actionDatabase[category][level] || [];
}

// カテゴリ別の結果を生成
export function generateCategoryResult(
  category: Category,
  score: number,
  answers: SurveyAnswer[]
): CategoryResult {
  const level = getScoreLevel(score);
  const description = getScoreLevelDescription(category, level.level);
  const problems = extractProblems(answers, category);
  const actions = generateActions(category, level.level);

  return {
    category,
    score,
    level,
    description,
    problems,
    actions,
  };
}

// 完全な診断結果を生成
export function generateDiagnosisResult(
  id: string,
  answers: SurveyAnswer[],
  aiInsight?: string
): DiagnosisResult {
  // スコア計算
  const categoryScores = calculateAllCategoryScores(answers);
  const totalScore = calculateTotalScore(categoryScores);
  const totalLevel = getScoreLevel(totalScore);

  // カテゴリ別結果生成
  const categoryResults: CategoryResult[] = Object.entries(CATEGORIES).map(
    ([key, meta]) => {
      const category = key as Category;
      return generateCategoryResult(category, categoryScores[category], answers);
    }
  );

  // 優先課題TOP3（スコアが低い順）
  const topIssues = [...categoryResults]
    .sort((a, b) => a.score - b.score)
    .slice(0, 3);

  return {
    id,
    totalScore,
    totalLevel,
    categoryResults,
    topIssues,
    aiInsight,
    createdAt: new Date(),
  };
}

// テスト用：ダミー結果の表示
export function logDiagnosisResult(result: DiagnosisResult): void {
  console.log('=== 診断結果 ===');
  console.log(`総合スコア: ${result.totalScore}点 (${result.totalLevel.label})`);
  console.log('\n--- カテゴリ別 ---');
  result.categoryResults.forEach(cr => {
    console.log(
      `${CATEGORIES[cr.category].icon} ${CATEGORIES[cr.category].name}: ${cr.score}点 ${cr.level.emoji}`
    );
  });
  console.log('\n--- 優先課題TOP3 ---');
  result.topIssues.forEach((issue, i) => {
    console.log(`${i + 1}. ${CATEGORIES[issue.category].name} (${issue.score}点)`);
  });
}
