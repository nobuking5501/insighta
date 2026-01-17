import { NextRequest, NextResponse } from 'next/server';
import { generateAIInsight } from '@/lib/aiService';
import { SurveyAnswer, DiagnosisResult } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { answers, result } = body as {
      answers: SurveyAnswer[];
      result: DiagnosisResult;
    };

    // バリデーション
    if (!answers || !result) {
      return NextResponse.json(
        { error: '必要なパラメータが不足しています' },
        { status: 400 }
      );
    }

    // AI分析を生成
    const aiInsight = await generateAIInsight(answers, result);

    return NextResponse.json({ aiInsight });
  } catch (error) {
    console.error('AI分析エラー:', error);
    return NextResponse.json(
      { error: 'AI分析の生成に失敗しました' },
      { status: 500 }
    );
  }
}
