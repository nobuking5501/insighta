'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { SurveyForm } from '@/components/SurveyForm';
import { SurveyAnswer } from '@/types';
import { signInAnonymousUser, saveSurveyResponse, saveDiagnosisResult } from '@/lib/firebase';
import {
  calculateAllCategoryScores,
  calculateTotalScore,
} from '@/lib/scoring';
import { generateDiagnosisResult } from '@/lib/resultGenerator';

export default function SurveyPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleComplete = async (answers: SurveyAnswer[]) => {
    console.log('=== 診断完了 ===');
    console.log('回答数:', answers.length);
    setIsLoading(true);

    try {
      // 一時的にFirebaseを使わず、ローカルストレージで保存
      const responseId = `result_${Date.now()}`;
      console.log('結果ID:', responseId);

      // スコア計算
      console.log('スコア計算開始...');
      const categoryScores = calculateAllCategoryScores(answers);
      console.log('カテゴリスコア:', categoryScores);

      const totalScore = calculateTotalScore(categoryScores);
      console.log('総合スコア:', totalScore);

      // 診断結果を生成
      console.log('結果生成開始...');
      const result = generateDiagnosisResult(responseId, answers);
      console.log('結果生成完了:', result);

      // ローカルストレージに保存
      console.log('ローカルストレージに保存中...');
      localStorage.setItem(responseId, JSON.stringify(result));
      console.log('保存完了');

      // 結果ページへ遷移
      console.log('結果ページへ遷移:', `/result/${responseId}`);
      router.push(`/result/${responseId}`);
    } catch (error) {
      console.error('=== エラー発生 ===');
      console.error('エラー詳細:', error);
      console.error('スタックトレース:', error instanceof Error ? error.stack : 'N/A');
      alert(`診断結果の生成に失敗しました: ${error instanceof Error ? error.message : String(error)}`);
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">診断結果を生成中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">事業診断</h1>
          <p className="text-gray-600">20の質問に正直に答えてください</p>
        </div>
        <SurveyForm onComplete={handleComplete} />
      </div>
    </div>
  );
}
