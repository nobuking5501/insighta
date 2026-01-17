'use client';

import { DiagnosisResult } from '@/types';
import { CATEGORIES } from '@/data/questions';
import { RadarChart } from './RadarChart';

interface ResultDashboardProps {
  result: DiagnosisResult;
}

export function ResultDashboard({ result }: ResultDashboardProps) {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* 総合スコア */}
      <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl">
        <h1 className="text-3xl font-bold mb-4">診断結果</h1>
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="text-6xl font-bold">{result.totalScore}</span>
          <span className="text-2xl text-gray-600">点</span>
        </div>
        <div className="flex items-center justify-center gap-2">
          <span className="text-3xl">{result.totalLevel.emoji}</span>
          <span className="text-xl font-semibold">{result.totalLevel.label}</span>
        </div>
      </div>

      {/* レーダーチャート */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h2 className="text-xl font-bold mb-4">カテゴリ別スコア</h2>
        <RadarChart categoryResults={result.categoryResults} />
      </div>

      {/* カテゴリ別詳細 */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">詳細分析</h2>
        {result.categoryResults.map(cr => (
          <div key={cr.category} className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{CATEGORIES[cr.category].icon}</span>
                <h3 className="text-xl font-bold">{CATEGORIES[cr.category].name}</h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-3xl font-bold">{cr.score}</span>
                <span className="text-2xl">{cr.level.emoji}</span>
              </div>
            </div>

            <p className="text-gray-700 mb-4">{cr.description}</p>

            {/* 問題点 */}
            {cr.problems.length > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold mb-2 text-gray-900">検出された課題：</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  {cr.problems.slice(0, 3).map((problem, i) => (
                    <li key={i}>{problem}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 優先課題TOP3 */}
      <div className="bg-red-50 p-6 rounded-xl border-2 border-red-200">
        <h2 className="text-2xl font-bold mb-4 text-red-900">
          優先的に対処すべき課題 TOP3
        </h2>
        <div className="space-y-3">
          {result.topIssues.map((issue, index) => (
            <div
              key={issue.category}
              className="flex items-center gap-4 p-4 bg-white rounded-lg"
            >
              <span className="text-2xl font-bold text-red-600">
                {index + 1}
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{CATEGORIES[issue.category].icon}</span>
                  <span className="font-bold">{CATEGORIES[issue.category].name}</span>
                </div>
                <p className="text-sm text-gray-600">{issue.description}</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold">{issue.score}</div>
                <div className="text-sm text-gray-600">点</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* アクション提案 */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">改善アクション提案</h2>
        {result.topIssues.map(issue => (
          <div key={issue.category} className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              {CATEGORIES[issue.category].icon}
              {CATEGORIES[issue.category].name}への対策
            </h3>
            <div className="space-y-4">
              {issue.actions.map((action, i) => (
                <div key={i} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">{action.title}</h4>
                    <div className="flex gap-2">
                      <span
                        className={`px-2 py-1 text-xs rounded ${
                          action.priority === 'high'
                            ? 'bg-red-100 text-red-700'
                            : action.priority === 'medium'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {action.priority === 'high'
                          ? '最優先'
                          : action.priority === 'medium'
                          ? '重要'
                          : '推奨'}
                      </span>
                      <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded">
                        {action.costLevel === 'free'
                          ? '無料'
                          : action.costLevel === 'low'
                          ? '低コスト'
                          : '要投資'}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">{action.description}</p>
                  <p className="text-xs text-gray-500">目安: {action.timeframe}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* AI分析コメント */}
      {result.aiInsight && (
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl border-2 border-purple-200">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span>🤖</span>
            AI による個別アドバイス
          </h2>
          <p className="text-gray-800 leading-relaxed whitespace-pre-line">
            {result.aiInsight}
          </p>
        </div>
      )}

      {/* アクションボタン */}
      <div className="flex gap-4">
        <button className="flex-1 bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700">
          この結果を保存
        </button>
        <button className="flex-1 border-2 border-blue-600 text-blue-600 py-4 rounded-lg font-semibold hover:bg-blue-50">
          結果をシェア
        </button>
        <button className="px-6 border-2 border-gray-300 text-gray-700 py-4 rounded-lg font-semibold hover:bg-gray-50">
          PDF出力
        </button>
      </div>

      {/* 相談への誘導 */}
      <div className="bg-gradient-to-r from-green-500 to-teal-500 p-8 rounded-2xl text-white text-center">
        <h3 className="text-2xl font-bold mb-3">次のステップへ</h3>
        <p className="mb-6">
          診断結果をもとに、具体的な改善プランをご提案します。
          <br />
          まずは無料相談からお気軽にどうぞ。
        </p>
        <a
          href="https://lin.ee/mzzWAwx"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-green-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors"
        >
          無料相談を申し込む →
        </a>
      </div>
    </div>
  );
}
