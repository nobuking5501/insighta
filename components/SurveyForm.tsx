'use client';

import { useState } from 'react';
import { questions, CATEGORIES, Category } from '@/data/questions';
import { SurveyAnswer } from '@/types';

interface SurveyFormProps {
  onComplete: (answers: SurveyAnswer[]) => void;
}

export function SurveyForm({ onComplete }: SurveyFormProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<SurveyAnswer[]>([]);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleAnswer = (value: number) => {
    const newAnswer: SurveyAnswer = {
      questionId: currentQuestion.id,
      value,
    };

    const updatedAnswers = [...answers, newAnswer];
    setAnswers(updatedAnswers);

    // 最後の質問の場合
    if (currentIndex === questions.length - 1) {
      onComplete(updatedAnswers);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setAnswers(answers.slice(0, -1));
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      {/* プログレスバー */}
      <div className="mb-8">
        <div className="flex justify-between text-sm mb-2">
          <span>
            質問 {currentIndex + 1} / {questions.length}
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full">
          <div
            className="h-2 bg-blue-600 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* カテゴリ表示 */}
      <div className="mb-4">
        <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
          {CATEGORIES[currentQuestion.category].icon}
          {CATEGORIES[currentQuestion.category].name}
        </span>
      </div>

      {/* 質問 */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-6">{currentQuestion.question}</h2>

        {/* 5段階評価 */}
        {currentQuestion.type === 'scale' && (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map(value => (
              <button
                key={value}
                onClick={() => handleAnswer(value)}
                className="w-full p-4 text-left border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{value}</span>
                  <span className="text-gray-600">{getScaleLabel(value)}</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Yes/No */}
        {currentQuestion.type === 'yesno' && (
          <div className="flex gap-4">
            <button
              onClick={() => handleAnswer(5)}
              className="flex-1 p-6 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50"
            >
              はい
            </button>
            <button
              onClick={() => handleAnswer(1)}
              className="flex-1 p-6 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50"
            >
              いいえ
            </button>
          </div>
        )}
      </div>

      {/* 戻るボタン */}
      {currentIndex > 0 && (
        <button
          onClick={handleBack}
          className="text-gray-600 hover:text-gray-900 underline"
        >
          ← 前の質問に戻る
        </button>
      )}
    </div>
  );
}

function getScaleLabel(value: number): string {
  const labels: Record<number, string> = {
    1: '全くそう思わない',
    2: 'あまりそう思わない',
    3: 'どちらでもない',
    4: 'ややそう思う',
    5: 'とてもそう思う',
  };
  return labels[value];
}
