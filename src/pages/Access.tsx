const Access = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* タイトル */}
      <div className="mb-8">
        <span className="text-xs font-bold tracking-widest text-[#68b723] uppercase">
          ACCESS &amp; INFO
        </span>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 border-b-2 border-[#68b723] pb-3 mt-1">
          アクセス・施設情報
        </h1>
      </div>

      {/* 基本情報テーブル */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-10">
        <dl className="divide-y divide-gray-100 text-sm md:text-base">
          <div className="px-6 py-4 grid grid-cols-1 md:grid-cols-4 gap-2">
            <dt className="font-bold text-gray-700">施設名</dt>
            <dd className="md:col-span-3 text-gray-800">道の駅かぞわたらせ</dd>
          </div>
          <div className="px-6 py-4 grid grid-cols-1 md:grid-cols-4 gap-2">
            <dt className="font-bold text-gray-700">所在地</dt>
            <dd className="md:col-span-3 text-gray-800">
              〒349-1202 埼玉県加須市小野袋1745-1
            </dd>
          </div>
          <div className="px-6 py-4 grid grid-cols-1 md:grid-cols-4 gap-2">
            <dt className="font-bold text-gray-700">電話番号</dt>
            <dd className="md:col-span-3 text-gray-800">0280-62-5555</dd>
          </div>
          <div className="px-6 py-4 grid grid-cols-1 md:grid-cols-4 gap-2">
            <dt className="font-bold text-gray-700">営業時間</dt>
            <dd className="md:col-span-3 text-gray-800 space-y-1">
              <p>・物産店 かぞ市場：8:00〜17:00</p>
              <p>・お食事処 さくら食堂：10:30〜15:00（L.O. 14:30 / 木曜定休）</p>
              <p>・売店 晴れのち晴れ：9:00〜16:00（季節により変動）</p>
              <p>・パン屋 はぁと：10:30〜14:00（なくなり次第終了 / 月曜・火曜定休）</p>
            </dd>
          </div>
          <div className="px-6 py-4 grid grid-cols-1 md:grid-cols-4 gap-2">
            <dt className="font-bold text-gray-700">駐車場</dt>
            <dd className="md:col-span-3 text-gray-800">
              普通車 68台 / 大型車 22台 / 身障者用 3台（ロードバイク専用駐輪場完備）
            </dd>
          </div>
        </dl>
      </div>

      {/* 交通アクセス */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 border-l-4 border-[#68b723] pl-3 mb-3">
            お車でお越しの方
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            東北自動車道「加須IC」または「羽生IC」より約25〜30分。
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 border-l-4 border-[#68b723] pl-3 mb-3">
            電車でお越しの方
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            東武日光線「柳生駅」下車、徒歩約10〜13分。
          </p>
        </div>
      </div>

      {/* Googleマップ埋め込み */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-lg font-bold text-gray-800 mb-3 px-2">周辺マップ</h2>
        <div className="w-full h-80 md:h-96 rounded-lg overflow-hidden">
          <iframe
            title="道の駅かぞわたらせ 地図"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3219.171485445168!2d139.66007561147!3d36.21102660057439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x601f35b87b31b12b%3A0xd97a839285a65594!2z6YGT44Gu6aeF44GL44Ge44KP44Gf44KJ44Gb!5e0!3m2!1sja!2sjp!4v1796783197166!5m2!1sja!2sjp"
            className="w-full h-full border-0"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};

export default Access;
