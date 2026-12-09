import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

type ShopId = 'kazo-ichiba' | 'saigunto' | null;

const Shop = () => {
  const location = useLocation();
  const [selectedShop, setSelectedShop] = useState<ShopId>(null);

  // ヘッダーのドロップダウン（/shop#kazo-ichiba など）から移動してきた場合に自動選択する
  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (hash === 'kazo-ichiba' || hash === 'saigunto') {
      setSelectedShop(hash);
    } else {
      setSelectedShop(null);
    }
  }, [location.hash]);

  const shops = [
    { id: 'kazo-ichiba' as const, name: '物産展 かぞ市場', tag: '農産物直売所・特産品' },
    { id: 'saigunto' as const, name: '三県境ショップさいぐんと', tag: '三県境グッズ・お土産' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* ページタイトル */}
      <div className="mb-8">
        <span className="text-xs font-bold tracking-widest text-[#68b723] uppercase">
          SOUVENIR &amp; MARKET
        </span>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 border-b-2 border-[#68b723] pb-3 mt-1">
          お土産
        </h1>
        <p className="text-sm text-gray-600 mt-4 leading-relaxed">
          ご覧になりたい店舗を選択してください。地元農家さんの朝採れ野菜や「北川辺こしひかり」、ここでしか買えない三県境グッズなどをご紹介しています。
        </p>
      </div>

      {/* 店舗選択ボタン */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
        {shops.map((shop) => {
          const isSelected = selectedShop === shop.id;
          return (
            <button
              key={shop.id}
              onClick={() => setSelectedShop(shop.id)}
              className={`p-4 rounded-xl border-2 text-left transition cursor-pointer ${
                isSelected
                  ? 'border-[#68b723] bg-green-50/60 shadow-sm'
                  : 'border-gray-200 bg-white hover:border-[#68b723]/60'
              }`}
            >
              <span className="block text-[11px] font-bold text-[#68b723] mb-1">
                {shop.tag}
              </span>
              <span className="block text-base md:text-lg font-bold text-gray-800">
                {shop.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* 未選択時の案内 */}
      {!selectedShop && (
        <div className="bg-white rounded-xl border border-dashed border-gray-300 p-10 text-center text-gray-500 text-sm">
          上のボタン（または上部メニューの「お土産」）から店舗を選択すると、取扱商品や営業時間が表示されます。
        </div>
      )}

      {/* 1. 物産展 かぞ市場（選択時のみ表示） */}
      {selectedShop === 'kazo-ichiba' && (
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* publicフォルダに kazo-ichiba.jpg を入れたら <img src="/kazo-ichiba.jpg" ... /> に変更可能 */}
            <img src="/ichiba.jpg" alt="物産展 かぞ市場" className="w-full md:w-1/3 h-48 object-cover rounded-lg" />
            <div className="w-full md:w-2/3">
              <span className="inline-block bg-[#68b723] text-white text-xs font-bold px-2.5 py-1 rounded-xs mb-2">
                農産物直売所・特産品
              </span>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-3">
                物産展 かぞ市場
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                地元加須市をはじめ近隣農家が丹精込めて育てた新鮮な朝採れ野菜や季節の果物、ブランド米「北川辺こしひかり」、手作りのお惣菜・和洋菓子などを豊富に取り揃えています。
              </p>

              {/* 主な取扱商品 */}
              <div className="mb-4">
                <h3 className="text-sm font-bold text-gray-800 border-l-4 border-[#68b723] pl-2.5 mb-2">
                  主な取扱商品
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs md:text-sm text-gray-700">
                  <li>・加須市（北川辺産）こしひかり・新米</li>
                  <li>・地元農家直送の朝採れ野菜・季節の果物</li>
                  <li>・加須名物 手打ち生うどん・乾麺セット</li>
                  <li>・手作りお惣菜・お弁当・地元銘菓</li>
                </ul>
              </div>

              <dl className="bg-gray-50 rounded-lg p-4 text-xs md:text-sm text-gray-700 space-y-1.5">
                <div className="flex gap-2">
                  <dt className="font-bold min-w-[5rem]">営業時間：</dt>
                  <dd>8:00〜17:00</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-bold min-w-[5rem]">備考：</dt>
                  <dd>水曜〜金曜は「パン屋 はぁと」のパンもこちらで販売しています。</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      )}

      {/* 2. 三県境ショップさいぐんと（選択時のみ表示） */}
      {selectedShop === 'saigunto' && (
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* publicフォルダに saigunto.jpg を入れたら <img src="/saigunto.jpg" ... /> に変更可能 */}
            <img
              src="/saigunto.jpg"
              alt="三県境ショップさいぐんと"
              className="w-full md:w-1/3 h-48 object-contain bg-amber-50/40 rounded-lg p-2"
            />
            <div className="w-full md:w-2/3">
              <span className="inline-block bg-[#68b723] text-white text-xs font-bold px-2.5 py-1 rounded-xs mb-2">
                三県境グッズ・三県特産品
              </span>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-3">
                三県境ショップさいぐんと
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                「埼玉・群馬・栃木（さい・ぐん・と）」の3県が隣接する全国でも珍しい「三県境」にちなんだオリジナルグッズや、3県それぞれの人気お土産を一堂に集めたセレクトショップです。
              </p>

              {/* 主な取扱商品 */}
              <div className="mb-4">
                <h3 className="text-sm font-bold text-gray-800 border-l-4 border-[#68b723] pl-2.5 mb-2">
                  主な取扱商品
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs md:text-sm text-gray-700">
                  <li>・三県境オリジナルキーホルダー・ステッカー</li>
                  <li>・三県境限定パッケージのお菓子・お煎餅</li>
                  <li>・埼玉・群馬・栃木の名産品・ご当地サイダー</li>
                  <li>・渡良瀬遊水地・ハートモチーフ雑貨</li>
                </ul>
              </div>

              <dl className="bg-gray-50 rounded-lg p-4 text-xs md:text-sm text-gray-700 space-y-1.5">
                <div className="flex gap-2">
                  <dt className="font-bold min-w-[5rem]">営業時間：</dt>
                  <dd>9:00〜16:00（季節により変動あり）</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Shop;
