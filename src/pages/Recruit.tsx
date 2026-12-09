const Recruit = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* ページタイトル */}
      <div className="mb-10">
        <span className="text-xs font-bold tracking-widest text-[#68b723] uppercase">
          EXHIBITOR RECRUITMENT
        </span>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 border-b-2 border-[#68b723] pb-3 mt-1">
          特産品・加工品など【出品者大募集】
        </h1>
        <p className="text-sm text-gray-600 mt-4 leading-relaxed">
          「道の駅かぞわたらせ（物産展 かぞ市場）」では、地元の新鮮な農産物や、心を込めて作られた手作り加工品・工芸品などを出荷していただける出品者様を随時募集しています。
        </p>
      </div>

      {/* 募集品目（3つのカテゴリー） */}
      <section className="mb-10">
        <h2 className="text-lg md:text-xl font-bold text-gray-800 border-l-4 border-[#68b723] pl-3 mb-5">
          募集している主な出品品目
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <span className="inline-block bg-green-100 text-green-800 text-xs font-bold px-2.5 py-1 rounded-xs mb-3">
              農産物・お米
            </span>
            <h3 className="font-bold text-base text-gray-800 mb-2">
              朝採れ野菜・季節の果物
            </h3>
            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
              旬の野菜、果物、お米（北川辺産コシヒカリなど）、切り花、苗物など。少量からの出荷も歓迎いたします。
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <span className="inline-block bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-1 rounded-xs mb-3">
              加工食品・惣菜
            </span>
            <h3 className="font-bold text-base text-gray-800 mb-2">
              手作りお惣菜・和洋菓子
            </h3>
            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
              お弁当、お惣菜、漬物、ジャム、味噌、焼き菓子、和菓子など（※営業許可等の基準を満たした施設で製造されたもの）。
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <span className="inline-block bg-sky-100 text-sky-800 text-xs font-bold px-2.5 py-1 rounded-xs mb-3">
              特産品・工芸品
            </span>
            <h3 className="font-bold text-base text-gray-800 mb-2">
              地元ならではの特産品・雑貨
            </h3>
            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
              地域ゆかりの民芸品、ハンドメイド雑貨、三県境や渡良瀬遊水地にちなんだオリジナル商品など。
            </p>
          </div>
        </div>
      </section>

      {/* 出荷までの流れ */}
      <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8 mb-10">
        <h2 className="text-lg md:text-xl font-bold text-gray-800 border-l-4 border-[#68b723] pl-3 mb-6">
          ご出品・出荷までの流れ
        </h2>
        <div className="space-y-4 text-sm">
          <div className="flex items-start gap-4">
            <span className="bg-[#68b723] text-white font-bold w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5">
              1
            </span>
            <div>
              <h3 className="font-bold text-gray-800">事前のお問い合わせ・ご相談</h3>
              <p className="text-gray-600 mt-1">
                まずはお電話または店頭にて「出品希望」の旨をお伝えください。出品予定の品目を確認させていただきます。
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <span className="bg-[#68b723] text-white font-bold w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5">
              2
            </span>
            <div>
              <h3 className="font-bold text-gray-800">面談・出荷規約のご説明</h3>
              <p className="text-gray-600 mt-1">
                販売手数料や精算方法、バーコードラベルの発行手順、食品表示ルールについてご説明いたします。
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <span className="bg-[#68b723] text-white font-bold w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5">
              3
            </span>
            <div>
              <h3 className="font-bold text-gray-800">会員登録・出荷スタート</h3>
              <p className="text-gray-600 mt-1">
                登録手続き完了後、ご自身のペースで「物産展 かぞ市場」へ商品を納品・陳列していただけます。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* お問い合わせ窓口 */}
      <section className="bg-green-50/70 rounded-xl border border-green-200 p-6 md:p-8 text-center">
        <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-2">
          出品に関するお問い合わせ・お申し込み
        </h2>
        <p className="text-sm text-gray-600 mb-4">
          ご不明な点やご相談など、お気軽にお問い合わせください。
        </p>
        <div className="inline-block bg-white px-8 py-4 rounded-lg shadow-xs border border-green-100">
          <p className="text-xs text-gray-500 font-bold">道の駅かぞわたらせ 事務所</p>
          <p className="text-2xl font-bold text-[#68b723] tracking-wider mt-1">
            TEL：0280-62-5555
          </p>
          <p className="text-xs text-gray-500 mt-1">受付時間：8:00〜17:00</p>
        </div>
      </section>
    </div>
  );
};

export default Recruit;
