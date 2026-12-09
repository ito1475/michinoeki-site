import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

type ShopId = 'sakura' | 'hare' | 'heart' | null;

const Gourmet = () => {
  const location = useLocation();
  const [selectedShop, setSelectedShop] = useState<ShopId>(null);

  // ヘッダーのドロップダウン（/gourmet#sakura など）から移動してきた場合に自動選択する
  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (hash === 'sakura' || hash === 'hare' || hash === 'heart') {
      setSelectedShop(hash);
    } else {
      setSelectedShop(null);
    }
  }, [location.hash]);

  const shops = [
    { id: 'sakura' as const, name: 'お食事処 さくら食堂', tag: '和食・定食・麺類' },
    { id: 'hare' as const, name: '売店 晴れのち晴れ', tag: '軽食・スイーツ・カフェ' },
    { id: 'heart' as const, name: 'パン屋さん はぁと', tag: 'ベーカリー' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* ページタイトル */}
      <div className="mb-8">
        <span className="text-xs font-bold tracking-widest text-[#68b723] uppercase">
          GOURMET &amp; CAFE
        </span>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 border-b-2 border-[#68b723] pb-3 mt-1">
          お食事
        </h1>
        <p className="text-sm text-gray-600 mt-4 leading-relaxed">
          ご覧になりたい店舗を選択してください。メニューや営業時間をご確認いただけます。
        </p>
      </div>

      {/* 店舗選択ボタン */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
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
          上のボタン（または上部メニューの「お食事」）から店舗を選択すると、メニューが表示されます。
        </div>
      )}

      {/* 1. お食事処 さくら食堂（選択時のみ表示） */}
      {selectedShop === 'sakura' && (
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <img
              src="/sakura.jpg"
              alt="お食事処 さくら食堂"
              className="w-full md:w-1/3 h-48 object-contain bg-amber-50/40 rounded-lg p-2"
            />
            <div className="w-full md:w-2/3">
              <span className="inline-block bg-[#68b723] text-white text-xs font-bold px-2.5 py-1 rounded-xs mb-2">
                和食・定食・麺類
              </span>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-3">
                お食事処 さくら食堂
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                地元加須市（北川辺産）のブランド米「北川辺こしひかり」を使用した定食や、手打ちうどん・そば、名物カレーなどボリューム満点のメニューをご提供しています。
              </p>

              <div className="mb-4">
                <h3 className="text-sm font-bold text-gray-800 border-l-4 border-[#68b723] pl-2.5 mb-2">
                  主なメニュー
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs md:text-sm text-gray-700">
                  <li>・北川辺こしひかり定食・日替わり定食</li>
                  <li>・加須名物 肉汁うどん・天ぷらうどん</li>
                  <li>・三県境カレー（ハート型ライス）</li>
                  <li>・季節の天丼・ソースカツ丼</li>
                </ul>
              </div>

              <dl className="bg-gray-50 rounded-lg p-4 text-xs md:text-sm text-gray-700 space-y-1.5">
                <div className="flex gap-2">
                  <dt className="font-bold min-w-[5rem]">営業時間：</dt>
                  <dd>10:30〜15:00（ラストオーダー 14:30）</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-bold min-w-[5rem]">定休日：</dt>
                  <dd>木曜日</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      )}

      {/* 2. 売店 晴れのち晴れ（選択時のみ表示） */}
      {selectedShop === 'hare' && (
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <img
              src="/biten.jpg"
              alt="売店 晴れのち晴れ"
              className="w-full md:w-1/3 h-48 object-contain bg-sky-50/40 rounded-lg p-2"
            />
            <div className="w-full md:w-2/3">
              <span className="inline-block bg-[#68b723] text-white text-xs font-bold px-2.5 py-1 rounded-xs mb-2">
                軽食・スイーツ・カフェ
              </span>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-3">
                売店 晴れのち晴れ
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                サイクリングやドライブの休憩にぴったりな濃厚ソフトクリームや季節のスムージー、揚げたての軽食などを販売しています。
              </p>

              <div className="mb-4">
                <h3 className="text-sm font-bold text-gray-800 border-l-4 border-[#68b723] pl-2.5 mb-2">
                  主なメニュー
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs md:text-sm text-gray-700">
                  <li>・濃厚ミルクソフトクリーム・季節のソフト</li>
                  <li>・地元産いちごのスムージー（季節限定）</li>
                  <li>・揚げたてコロッケ・メンチカツ・フランクフルト</li>
                  <li>・挽きたてコーヒー・冷たいドリンク各種</li>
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

      {/* 3. パン屋さん はぁと（選択時のみ表示） */}
      {selectedShop === 'heart' && (
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <img
              src="/pan.jpg"
              alt="パン屋さん はぁと"
              className="w-full md:w-1/3 h-48 object-contain bg-orange-50/40 rounded-lg p-2"
            />
            <div className="w-full md:w-2/3">
              <span className="inline-block bg-[#68b723] text-white text-xs font-bold px-2.5 py-1 rounded-xs mb-2">
                ベーカリー
              </span>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-3">
                パン屋さん はぁと
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                香ばしい焼きたてパンが並ぶ人気ベーカリー。定番の食パンや総菜パン、渡良瀬遊水地のハートにちなんだオリジナルパンなどを販売しています。
              </p>

              <div className="mb-4">
                <h3 className="text-sm font-bold text-gray-800 border-l-4 border-[#68b723] pl-2.5 mb-2">
                  主なメニュー
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs md:text-sm text-gray-700">
                  <li>・渡良瀬ハートパン（カスタード・チョコ）</li>
                  <li>・ふわふわホテル食パン・塩バターロール</li>
                  <li>・自家製カレーパン・焼きそばパン</li>
                  <li>・季節のフルーツデニッシュ・メロンパン</li>
                </ul>
              </div>

              <dl className="bg-gray-50 rounded-lg p-4 text-xs md:text-sm text-gray-700 space-y-1.5">
                <div className="flex gap-2">
                  <dt className="font-bold min-w-[5rem]">営業時間：</dt>
                  <dd>10:30〜14:00（なくなり次第終了）</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-bold min-w-[5rem]">定休日：</dt>
                  <dd>月曜日・火曜日（※水〜金は「物産店 かぞ市場」にて販売、土日祝は店舗にて販売）</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Gourmet;
