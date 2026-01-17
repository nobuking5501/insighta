import Anthropic from '@anthropic-ai/sdk';
import { SurveyAnswer, DiagnosisResult } from '@/types';
import { questions } from '@/data/questions';

/**
 * Claude APIを使った追加分析
 * - 個別コメント生成（300-500文字）
 * - 追加ヒアリング質問の提案（最大5問）
 */

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

// プロンプトテンプレート
function buildAnalysisPrompt(
  answers: SurveyAnswer[],
  result: DiagnosisResult
): string {
  // 回答内容を整形
  const answerText = answers
    .map(a => {
      const q = questions.find(qu => qu.id === a.questionId);
      return `Q: ${q?.question}\nA: ${a.value}/5`;
    })
    .join('\n\n');

  // 診断結果サマリー
  const summary = `
総合スコア: ${result.totalScore}点 (${result.totalLevel.label})

カテゴリ別スコア:
${result.categoryResults.map(cr => `- ${cr.category}: ${cr.score}点`).join('\n')}

優先課題:
${result.topIssues.map((t, i) => `${i + 1}. ${t.category} (${t.score}点)`).join('\n')}
  `;

  return `
あなたは小規模事業者の経営をサポートする経験豊富なコンサルタントです。
以下の診断結果をもとに、この事業者に対する個別のアドバイスを300〜500文字で生成してください。

# 診断結果
${summary}

# 回答内容
${answerText}

# 出力条件
- 300〜500文字
- 具体的で実行可能なアドバイス
- 上から目線ではなく、寄り添う口調
- 「まず〜から始めましょう」のような具体的な第一歩を示す

アドバイスのみを出力してください。
  `.trim();
}

// Claude APIで個別コメントを生成
export async function generateAIInsight(
  answers: SurveyAnswer[],
  result: DiagnosisResult
): Promise<string> {
  try {
    const prompt = buildAnalysisPrompt(answers, result);

    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = message.content[0];
    if (content.type === 'text') {
      return content.text;
    }

    return '';
  } catch (error) {
    console.error('AI分析エラー:', error);
    return '';
  }
}

// 追加ヒアリング質問の生成（拡張機能）
export async function generateFollowUpQuestions(
  answers: SurveyAnswer[],
  result: DiagnosisResult
): Promise<string[]> {
  try {
    const prompt = `
以下の診断結果をもとに、より深く課題を理解するための追加質問を3〜5個生成してください。

# 診断結果
総合スコア: ${result.totalScore}点
優先課題: ${result.topIssues.map(t => t.category).join(', ')}

# 条件
- Yes/Noまたは選択式で答えやすい質問
- 具体的な行動や状況を聞く質問
- 質問のみを1行ずつ出力

質問のみを出力してください。
    `.trim();

    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 512,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = message.content[0];
    if (content.type === 'text') {
      return content.text.split('\n').filter(q => q.trim().length > 0);
    }

    return [];
  } catch (error) {
    console.error('追加質問生成エラー:', error);
    return [];
  }
}
