'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ResultDashboard } from '@/components/ResultDashboard';
import { getDiagnosisResult } from '@/lib/firebase';
import { DiagnosisResult } from '@/types';

export default function ResultPage() {
  const params = useParams();
  const id = params.id as string;

  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadResult = async () => {
      try {
        // まずローカルストレージから取得を試みる
        const localData = localStorage.getItem(id);
        if (localData) {
          const parsed = JSON.parse(localData);
          // createdAtをDateオブジェクトに変換
          parsed.createdAt = new Date(parsed.createdAt);
          setResult(parsed);
          setIsLoading(false);
          return;
        }

        // ローカルストレージになければFirestoreから取得
        const data = await getDiagnosisResult(id);
        if (data) {
          setResult(data);
        } else {
          setError('診断結果が見つかりませんでした');
        }
      } catch (err) {
        console.error('診断結果の取得に失敗:', err);
        setError('診断結果の取得に失敗しました');
      } finally {
        setIsLoading(false);
      }
    };

    loadResult();
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">診断結果を読み込み中...</p>
        </div>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">
            {error || '診断結果が見つかりませんでした'}
          </h1>
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            トップページに戻る
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-6">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-700 flex items-center gap-2"
          >
            ← トップページに戻る
          </Link>
        </div>
        <ResultDashboard result={result} />
      </div>
    </div>
  );
}
