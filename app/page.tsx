import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* ヘッダー */}
      <header className="py-6 px-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Insighta</h1>
          <Link
            href="/survey"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            診断を始める
          </Link>
        </div>
      </header>

      {/* ヒーローセクション */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">
            答えるだけで、
            <br />
            <span className="text-blue-600">本当の問題</span>が見える
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            20の質問に答えるだけで、事業の課題を可視化。
            <br />
            何から手をつければいいか、明確になります。
          </p>
          <Link
            href="/survey"
            className="inline-block px-12 py-4 bg-blue-600 text-white text-lg font-bold rounded-xl hover:bg-blue-700 shadow-lg"
          >
            無料で診断を開始 →
          </Link>
          <p className="mt-4 text-sm text-gray-500">所要時間: 約5分</p>
        </div>
      </section>

      {/* 特徴 */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">
            Insighta の特徴
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 border rounded-xl">
              <div className="text-4xl mb-4">📊</div>
              <h4 className="text-xl font-bold mb-3">問題を可視化</h4>
              <p className="text-gray-600">
                集客・業務・売上・判断の4領域を診断し、スコアで表示。何が問題か、一目でわかります。
              </p>
            </div>
            <div className="p-6 border rounded-xl">
              <div className="text-4xl mb-4">🎯</div>
              <h4 className="text-xl font-bold mb-3">優先順位が明確</h4>
              <p className="text-gray-600">
                すべてを一度に解決する必要はありません。今すぐ対処すべき課題TOP3を提示します。
              </p>
            </div>
            <div className="p-6 border rounded-xl">
              <div className="text-4xl mb-4">💡</div>
              <h4 className="text-xl font-bold mb-3">具体的なアクション</h4>
              <p className="text-gray-600">
                診断結果に基づいて、今日からできる改善アクションを提案。次の一歩が見えます。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 診断の流れ */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">診断の流れ</h3>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">20問の質問に回答</h4>
                <p className="text-gray-600">
                  集客・業務・売上・判断に関する質問に、正直に答えてください。所要時間は約5分です。
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">結果を確認</h4>
                <p className="text-gray-600">
                  各カテゴリのスコアと、優先的に取り組むべき課題が表示されます。
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">改善アクションを実行</h4>
                <p className="text-gray-600">
                  提案された具体的なアクションから、できることを始めましょう。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-4xl font-bold mb-6">
            まずは診断から始めましょう
          </h3>
          <p className="text-xl mb-8 opacity-90">
            完全無料・登録不要で、今すぐ診断できます
          </p>
          <Link
            href="/survey"
            className="inline-block px-12 py-4 bg-white text-blue-600 text-lg font-bold rounded-xl hover:bg-gray-100 shadow-lg"
          >
            診断を開始する
          </Link>
        </div>
      </section>

      {/* フッター */}
      <footer className="py-8 px-4 bg-gray-900 text-white text-center">
        <p className="text-sm">© 2024 Insighta. All rights reserved.</p>
      </footer>
    </div>
  );
}
