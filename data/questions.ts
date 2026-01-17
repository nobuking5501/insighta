export type QuestionType = 'scale' | 'yesno';

export type Category = 'marketing' | 'operations' | 'revenue' | 'decision';

export interface Question {
  id: string;
  category: Category;
  question: string;
  type: QuestionType;
  weight: number;
  reverse?: boolean; // trueの場合、スコアを反転（高い値=問題）
}

export const CATEGORIES = {
  marketing: { name: '集客・認知', icon: '📢' },
  operations: { name: '業務・仕組み', icon: '⚙️' },
  revenue: { name: '売上・数値', icon: '💰' },
  decision: { name: '判断・心理', icon: '🧠' },
} as const;

export const questions: Question[] = [
  // ========================================
  // 1. 集客・認知（5問）
  // ========================================
  {
    id: 'q1',
    category: 'marketing',
    question: '新規のお問い合わせや来店は、安定して発生していますか？',
    type: 'scale',
    weight: 1.5,
    reverse: true,
  },
  {
    id: 'q2',
    category: 'marketing',
    question: 'お客様がどこから知って来てくれたか、把握できていますか？',
    type: 'scale',
    weight: 1.2,
    reverse: true,
  },
  {
    id: 'q3',
    category: 'marketing',
    question: 'SNSやWebサイトを定期的に更新できていますか？',
    type: 'scale',
    weight: 1.0,
    reverse: true,
  },
  {
    id: 'q4',
    category: 'marketing',
    question: '広告やチラシを出しても、効果がわからず困っていますか？',
    type: 'scale',
    weight: 1.3,
    reverse: false, // この質問は「困っている=低スコア」なのでそのまま
  },
  {
    id: 'q5',
    category: 'marketing',
    question: '競合と比べて、あなたのサービスの強みは明確ですか？',
    type: 'scale',
    weight: 1.1,
    reverse: true,
  },

  // ========================================
  // 2. 業務・仕組み（5問）
  // ========================================
  {
    id: 'q6',
    category: 'operations',
    question: '日々の業務は、ほとんどあなた自身で対応していますか？',
    type: 'scale',
    weight: 1.4,
    reverse: false, // 自分だけ対応=属人化=問題
  },
  {
    id: 'q7',
    category: 'operations',
    question: 'お客様への対応手順や業務フローは、明文化されていますか？',
    type: 'scale',
    weight: 1.3,
    reverse: true,
  },
  {
    id: 'q8',
    category: 'operations',
    question: '予約管理や顧客管理は、紙やExcelで手作業ですか？',
    type: 'scale',
    weight: 1.2,
    reverse: false, // 手作業=問題
  },
  {
    id: 'q9',
    category: 'operations',
    question: '「忙しいのに売上が伸びない」と感じることがありますか？',
    type: 'scale',
    weight: 1.5,
    reverse: false,
  },
  {
    id: 'q10',
    category: 'operations',
    question: '業務を他の人に任せる仕組みが整っていますか？',
    type: 'scale',
    weight: 1.4,
    reverse: true,
  },

  // ========================================
  // 3. 売上・数値（5問）
  // ========================================
  {
    id: 'q11',
    category: 'revenue',
    question: '月ごとの売上や利益を、正確に把握していますか？',
    type: 'scale',
    weight: 1.5,
    reverse: true,
  },
  {
    id: 'q12',
    category: 'revenue',
    question: 'リピーターのお客様は、全体の何割くらいか答えられますか？',
    type: 'scale',
    weight: 1.3,
    reverse: true,
  },
  {
    id: 'q13',
    category: 'revenue',
    question: '売上は伸びているが、利益がどれくらいか不明ですか？',
    type: 'scale',
    weight: 1.4,
    reverse: false,
  },
  {
    id: 'q14',
    category: 'revenue',
    question: '既存顧客に追加で販売できる商品・サービスはありますか？',
    type: 'scale',
    weight: 1.1,
    reverse: true,
  },
  {
    id: 'q15',
    category: 'revenue',
    question: '価格設定は、競合や相場を見て「なんとなく」決めましたか？',
    type: 'scale',
    weight: 1.2,
    reverse: false,
  },

  // ========================================
  // 4. 判断・心理（5問）
  // ========================================
  {
    id: 'q16',
    category: 'decision',
    question: '「何から手をつければいいかわからない」と感じることがありますか？',
    type: 'scale',
    weight: 1.5,
    reverse: false,
  },
  {
    id: 'q17',
    category: 'decision',
    question: '事業の方向性や目標を、明確に言語化できていますか？',
    type: 'scale',
    weight: 1.3,
    reverse: true,
  },
  {
    id: 'q18',
    category: 'decision',
    question: '相談できる人や外部の専門家に頼ることに抵抗がありますか？',
    type: 'scale',
    weight: 1.1,
    reverse: false,
  },
  {
    id: 'q19',
    category: 'decision',
    question: '今の働き方や事業のやり方に、漠然とした不安を感じますか？',
    type: 'scale',
    weight: 1.4,
    reverse: false,
  },
  {
    id: 'q20',
    category: 'decision',
    question: '「自分だけでなんとかしなければ」と無理をしていませんか？',
    type: 'scale',
    weight: 1.3,
    reverse: false,
  },
];

// 質問数の検証
export const validateQuestions = () => {
  const categoryCounts = questions.reduce((acc, q) => {
    acc[q.category] = (acc[q.category] || 0) + 1;
    return acc;
  }, {} as Record<Category, number>);

  const isValid =
    Object.keys(categoryCounts).length === 4 &&
    Object.values(categoryCounts).every(count => count === 5);

  return { isValid, categoryCounts, total: questions.length };
};
