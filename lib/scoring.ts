import { questions, Category } from '@/data/questions';
import { SurveyAnswer, CategoryScores, ScoreLevel } from '@/types';

/**
 * スコア計算の核心ロジック
 * - 各質問 × weight で重み付けスコアを算出
 * - reverse=trueの場合、スコアを反転（5→1, 4→2, etc）
 * - カテゴリごとに正規化（0-100）
 */

// 1つの質問のスコアを計算
export function calculateQuestionScore(
  answer: SurveyAnswer,
  reverse: boolean = false
): number {
  let value = answer.value;

  // reverseフラグがtrueの場合、スコアを反転
  if (reverse) {
    value = 6 - value; // 5→1, 4→2, 3→3, 2→4, 1→5
  }

  return value;
}

// カテゴリ別のスコアを計算
export function calculateCategoryScore(
  answers: SurveyAnswer[],
  category: Category
): number {
  // 該当カテゴリの質問のみ抽出
  const categoryQuestions = questions.filter(q => q.category === category);

  // 重み付けスコアの合計と重みの合計を計算
  let weightedSum = 0;
  let totalWeight = 0;

  categoryQuestions.forEach(question => {
    const answer = answers.find(a => a.questionId === question.id);
    if (!answer) return;

    const score = calculateQuestionScore(answer, question.reverse);
    weightedSum += score * question.weight;
    totalWeight += question.weight;
  });

  // 0-100に正規化
  // (weighted average / 5) * 100
  const average = totalWeight > 0 ? weightedSum / totalWeight : 0;
  const normalized = (average / 5) * 100;

  return Math.round(normalized);
}

// 全カテゴリのスコアを計算
export function calculateAllCategoryScores(
  answers: SurveyAnswer[]
): CategoryScores {
  return {
    marketing: calculateCategoryScore(answers, 'marketing'),
    operations: calculateCategoryScore(answers, 'operations'),
    revenue: calculateCategoryScore(answers, 'revenue'),
    decision: calculateCategoryScore(answers, 'decision'),
  };
}

// 総合スコアを計算（全カテゴリの平均）
export function calculateTotalScore(categoryScores: CategoryScores): number {
  const scores = Object.values(categoryScores);
  const sum = scores.reduce((acc, score) => acc + score, 0);
  return Math.round(sum / scores.length);
}

// スコアからレベルを判定
export function getScoreLevel(score: number): ScoreLevel {
  if (score >= 70) {
    return {
      level: 'good',
      label: '良好',
      color: '#22c55e',
      emoji: '🟢',
    };
  } else if (score >= 40) {
    return {
      level: 'warning',
      label: '改善余地あり',
      color: '#eab308',
      emoji: '🟡',
    };
  } else {
    return {
      level: 'critical',
      label: '深刻',
      color: '#ef4444',
      emoji: '🔴',
    };
  }
}

// スコアレベルの説明文を生成
export function getScoreLevelDescription(
  category: Category,
  level: ScoreLevel['level']
): string {
  const descriptions = {
    marketing: {
      critical:
        '新規顧客の獲得が不安定で、集客の仕組みが確立されていない状態です。今のままでは、口コミや偶然の来店に頼る形が続き、売上が安定しません。',
      warning:
        '集客の手段は持っているものの、効果測定や継続的な改善ができていない可能性があります。もう一段階、仕組み化することで安定した集客が実現できます。',
      good:
        '集客の導線が明確で、安定して新規顧客を獲得できています。この状態を維持しながら、さらなる効率化を目指しましょう。',
    },
    operations: {
      critical:
        '業務のほとんどがあなた一人に依存しており、属人化が進んでいます。今のままでは、休むことも難しく、事業拡大も困難です。',
      warning:
        '一部の業務は仕組み化されていますが、まだ多くの作業が手作業やあなた自身に依存しています。さらなる自動化・標準化が必要です。',
      good:
        '業務フローが整理され、他の人に任せられる体制が整っています。この調子で、さらに効率化を進めていきましょう。',
    },
    revenue: {
      critical:
        '売上や利益の数値が把握できておらず、経営判断の根拠が曖昧な状態です。このままでは、利益が出ているのか、どこに問題があるのかも見えません。',
      warning:
        '売上は把握しているものの、利益率やリピート率など、重要な指標が不明確です。もう少し数値を細かく見ることで、改善ポイントが明確になります。',
      good:
        '売上・利益・顧客構成を正確に把握できており、データに基づいた経営判断ができています。引き続き、数値をもとに改善を続けましょう。',
    },
    decision: {
      critical:
        '何から手をつければいいかわからず、不安や迷いが大きい状態です。一人で抱え込まず、外部の視点や専門家の力を借りることをお勧めします。',
      warning:
        '方向性は見えているものの、優先順位や判断基準が曖昧で、迷いが生じています。目標を明確にし、小さく行動することが大切です。',
      good:
        '事業の方向性が明確で、判断の軸がしっかりしています。この状態を保ちながら、柔軟に改善を続けていきましょう。',
    },
  };

  return descriptions[category][level];
}

// 問題点のリストを抽出
export function extractProblems(
  answers: SurveyAnswer[],
  category: Category
): string[] {
  const problems: string[] = [];
  const categoryQuestions = questions.filter(q => q.category === category);

  categoryQuestions.forEach(question => {
    const answer = answers.find(a => a.questionId === question.id);
    if (!answer) return;

    // reverseがtrueの場合は低スコアが問題
    // reverseがfalseの場合は高スコアが問題
    const isLowScore = answer.value <= 2;
    const isHighScore = answer.value >= 4;

    if (question.reverse && isLowScore) {
      problems.push(question.question.replace('か？', 'ません'));
    } else if (!question.reverse && isHighScore) {
      problems.push(question.question.replace('か？', '状態です'));
    }
  });

  return problems;
}

// テスト用のダミーデータ生成
export function generateDummyAnswers(scenario: 'bad' | 'average' | 'good'): SurveyAnswer[] {
  const scoreMap = {
    bad: () => Math.floor(Math.random() * 2) + 1, // 1-2
    average: () => Math.floor(Math.random() * 2) + 3, // 3-4
    good: () => Math.floor(Math.random() * 2) + 4, // 4-5
  };

  return questions.map(q => ({
    questionId: q.id,
    value: scoreMap[scenario](),
  }));
}
