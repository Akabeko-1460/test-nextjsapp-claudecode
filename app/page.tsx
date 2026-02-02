"use client";

import { useState } from "react";

interface SDGGoal {
  number: number;
  title: string;
  description: string;
  color: string;
  icon: string;
}

const sdgGoals: SDGGoal[] = [
  {
    number: 1,
    title: "貧困をなくそう",
    description: "あらゆる場所で、あらゆる形態の貧困に終止符を打つ",
    color: "#E5233D",
    icon: "👥",
  },
  {
    number: 2,
    title: "飢餓をゼロに",
    description: "飢餓を終わらせ、食料安全保障及び栄養改善を実現し、持続可能な農業を促進する",
    color: "#DDA73A",
    icon: "🌾",
  },
  {
    number: 3,
    title: "すべての人に健康と福祉を",
    description: "あらゆる年齢のすべての人々の健康的な生活を確保し、福祉を促進する",
    color: "#4CA146",
    icon: "💚",
  },
  {
    number: 4,
    title: "質の高い教育をみんなに",
    description: "すべての人々への包摂的かつ公正な質の高い教育を提供し、生涯学習の機会を促進する",
    color: "#C5192D",
    icon: "📚",
  },
  {
    number: 5,
    title: "ジェンダー平等を実現しよう",
    description: "ジェンダー平等を達成し、すべての女性及び女児のエンパワーメントを行う",
    color: "#EF402C",
    icon: "⚧️",
  },
  {
    number: 6,
    title: "安全な水とトイレを世界中に",
    description: "すべての人々の水と衛生の利用可能性と持続可能な管理を確保する",
    color: "#27BFE6",
    icon: "💧",
  },
  {
    number: 7,
    title: "エネルギーをみんなに そしてクリーンに",
    description: "すべての人々の、安価かつ信頼できる持続可能な近代的エネルギーへのアクセスを確保する",
    color: "#FBC412",
    icon: "⚡",
  },
  {
    number: 8,
    title: "働きがいも経済成長も",
    description: "包摂的かつ持続可能な経済成長及びすべての人々の完全かつ生産的な雇用と働きがいのある人間らしい雇用を促進する",
    color: "#A31C44",
    icon: "📈",
  },
  {
    number: 9,
    title: "産業と技術革新の基盤をつくろう",
    description: "強靱なインフラ構築、包摂的かつ持続可能な産業化の促進及びイノベーションの推進を図る",
    color: "#F26A2D",
    icon: "🏭",
  },
  {
    number: 10,
    title: "人や国の不平等をなくそう",
    description: "各国内及び各国間の不平等を是正する",
    color: "#E01483",
    icon: "⚖️",
  },
  {
    number: 11,
    title: "住み続けられるまちづくりを",
    description: "包摂的で安全かつ強靱で持続可能な都市及び人間居住を実現する",
    color: "#F89D2A",
    icon: "🏘️",
  },
  {
    number: 12,
    title: "つくる責任 つかう責任",
    description: "持続可能な生産消費形態を確保する",
    color: "#BF8D2C",
    icon: "♻️",
  },
  {
    number: 13,
    title: "気候変動に具体的な対策を",
    description: "気候変動及びその影響を軽減するための緊急対策を講じる",
    color: "#407F46",
    icon: "🌍",
  },
  {
    number: 14,
    title: "海の豊かさを守ろう",
    description: "持続可能な開発のために海洋・海洋資源を保全し、持続可能な形で利用する",
    color: "#1F97D4",
    icon: "🐋",
  },
  {
    number: 15,
    title: "陸の豊かさも守ろう",
    description: "陸域生態系の保護、回復、持続可能な利用の推進、持続可能な森林の経営、砂漠化への対処、ならびに土地の劣化の阻止・回復及び生物多様性の損失を阻止する",
    color: "#59BA48",
    icon: "🌳",
  },
  {
    number: 16,
    title: "平和と公正をすべての人に",
    description: "持続可能な開発のための平和で包摂的な社会を促進し、すべての人々に司法へのアクセスを提供し、あらゆるレベルにおいて効果的で説明責任のある包摂的な制度を構築する",
    color: "#126A9F",
    icon: "🕊️",
  },
  {
    number: 17,
    title: "パートナーシップで目標を達成しよう",
    description: "持続可能な開発のための実施手段を強化し、グローバル・パートナーシップを活性化する",
    color: "#13496B",
    icon: "🤝",
  },
];

function GoalCard({ goal, onClick }: { goal: SDGGoal; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl p-6 text-left text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-white/50"
      style={{ backgroundColor: goal.color }}
    >
      <div className="absolute -right-4 -top-4 text-6xl opacity-20 transition-transform duration-300 group-hover:scale-125">
        {goal.icon}
      </div>
      <div className="relative z-10">
        <span className="mb-2 inline-block rounded-full bg-white/20 px-3 py-1 text-sm font-bold">
          目標 {goal.number}
        </span>
        <h3 className="text-lg font-bold leading-tight">{goal.title}</h3>
      </div>
    </button>
  );
}

function GoalModal({
  goal,
  onClose,
}: {
  goal: SDGGoal;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-auto rounded-3xl bg-white p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200"
        >
          ✕
        </button>
        <div
          className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl text-4xl"
          style={{ backgroundColor: goal.color }}
        >
          {goal.icon}
        </div>
        <span
          className="mb-2 inline-block rounded-full px-4 py-1 text-sm font-bold text-white"
          style={{ backgroundColor: goal.color }}
        >
          目標 {goal.number}
        </span>
        <h2 className="mb-4 text-2xl font-bold text-gray-900">{goal.title}</h2>
        <p className="leading-relaxed text-gray-600">{goal.description}</p>
      </div>
    </div>
  );
}

export default function Home() {
  const [selectedGoal, setSelectedGoal] = useState<SDGGoal | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 px-6 py-20 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNCAxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjA1Ii8+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        <div className="relative mx-auto max-w-6xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur-sm">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-green-400"></span>
            2030年までの世界共通目標
          </div>
          <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-6xl">
            SDGs
          </h1>
          <p className="mb-2 text-2xl font-medium opacity-90 md:text-3xl">
            持続可能な開発目標
          </p>
          <p className="mx-auto max-w-2xl text-lg opacity-80">
            Sustainable Development Goals
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-16">
        <section className="mb-16">
          <h2 className="mb-6 text-center text-3xl font-bold text-gray-900">
            SDGsとは？
          </h2>
          <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-lg">
            <p className="mb-4 leading-relaxed text-gray-700">
              SDGs（エス・ディー・ジーズ）とは「Sustainable Development
              Goals（持続可能な開発目標）」の略称です。
            </p>
            <p className="mb-4 leading-relaxed text-gray-700">
              2015年9月の国連サミットで採択され、国連加盟193か国が2016年から2030年の15年間で達成するために掲げた目標です。
            </p>
            <p className="leading-relaxed text-gray-700">
              貧困、不平等・格差、気候変動による影響など、世界のさまざまな問題を根本的に解決し、
              <strong className="text-blue-600">
                「誰ひとり取り残さない」
              </strong>
              世界を実現するための17の目標と169のターゲットで構成されています。
            </p>
          </div>
        </section>

        <section>
          <h2 className="mb-8 text-center text-3xl font-bold text-gray-900">
            17の目標
          </h2>
          <p className="mb-10 text-center text-gray-600">
            各目標をクリックして詳細を確認できます
          </p>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {sdgGoals.map((goal) => (
              <GoalCard
                key={goal.number}
                goal={goal}
                onClick={() => setSelectedGoal(goal)}
              />
            ))}
          </div>
        </section>

        <section className="mt-20">
          <div className="rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 p-8 text-white md:p-12">
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">
              私たちにできること
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-xl bg-white/10 p-6 backdrop-blur-sm">
                <div className="mb-3 text-3xl">🛒</div>
                <h3 className="mb-2 font-bold">エシカル消費</h3>
                <p className="text-sm opacity-90">
                  環境や社会に配慮した商品を選ぶことで、持続可能な生産を支援できます
                </p>
              </div>
              <div className="rounded-xl bg-white/10 p-6 backdrop-blur-sm">
                <div className="mb-3 text-3xl">💡</div>
                <h3 className="mb-2 font-bold">省エネ・節水</h3>
                <p className="text-sm opacity-90">
                  日常生活での小さな心がけが、地球環境の保護につながります
                </p>
              </div>
              <div className="rounded-xl bg-white/10 p-6 backdrop-blur-sm">
                <div className="mb-3 text-3xl">📢</div>
                <h3 className="mb-2 font-bold">知識を広める</h3>
                <p className="text-sm opacity-90">
                  SDGsについて学び、周りの人に伝えることも大切なアクションです
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 px-6 py-12 text-white">
        <div className="mx-auto max-w-6xl text-center">
          <p className="mb-4 text-lg font-medium">
            持続可能な未来のために、今日からアクションを
          </p>
          <p className="text-sm text-gray-400">
            参考：
            <a
              href="https://www.unic.or.jp/news_press/features_backgrounders/31737/"
              className="underline hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              国連広報センター
            </a>
            {" / "}
            <a
              href="https://www.mofa.go.jp/mofaj/gaiko/oda/sdgs/about/index.html"
              className="underline hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              外務省 JAPAN SDGs Action Platform
            </a>
          </p>
        </div>
      </footer>

      {selectedGoal && (
        <GoalModal goal={selectedGoal} onClose={() => setSelectedGoal(null)} />
      )}
    </div>
  );
}
