const Tourism = () => {
  const spots = [
    {
      id: 'watarase',
      tag: '日本一大きなハートの遊水地',
      title: '渡良瀬遊水地（谷中湖）',
      description:
        '本州最大の面積を誇る遊水地で、上空から見るとハートの形をしていることから「恋人の聖地」にも認定されています。ラムサール条約湿地にも登録されており、希少な動植物の観察やサイクリング、ウォーキングが楽しめます。',
      access: '道の駅かぞわたらせより徒歩・自転車ですぐ（北エントランス隣接）',
      imageUrl: '/watarase.jpg',
      imagePlaceholder: '渡良瀬遊水地 写真エリア',
      bgColor: 'bg-emerald-50 text-emerald-800 border-emerald-100',
    },
    {
      id: 'sankengyou',
      tag: '全国でも珍しい平地の三県境',
      title: '栃木・群馬・埼玉の「三県境」',
      description:
        '埼玉（加須市）・群馬（板倉町）・栃木（栃木市）の3県の境界線が田んぼのあぜ道の上で1点に交わる、全国でも極めて珍しいスポットです。3歩で3つの県を歩いて渡ることができます。',
      access: '道の駅かぞわたらせより徒歩約5分（約400m）',
      imageUrl: '/sangenkyou.jpg',
      imagePlaceholder: '三県境 写真エリア',
      bgColor: 'bg-amber-50 text-amber-800 border-amber-100',
    },
    {
      id: 'observatory',
      tag: '絶景パノラマビュー',
      title: '道の駅かぞわたらせ 展望台',
      description:
        '施設内にある高さ約15メートルの展望台からは、広大な渡良瀬遊水地を一望できます。天気の良い日には、富士山や日光連山、筑波山まで見渡すことができる絶好の写真スポットです。',
      access: '道の駅かぞわたらせ 施設内（利用無料）',
      imageUrl: '/omunibasu.jpg',
      imagePlaceholder: '展望台 写真エリア',
      bgColor: 'bg-sky-50 text-sky-800 border-sky-100',
    },
    {
      id: 'bicycle',
      tag: '遊水地サイクリング',
      title: 'レンタサイクル',
      description:
        '広大な渡良瀬遊水地や周辺の観光スポットを快適に巡れるレンタサイクルを貸し出しています。電動アシスト自転車やクロスバイクなどをご用意しており、手ぶらで気軽にサイクリングが楽しめます。',
      access: '道の駅かぞわたらせ 案内所にて受付',
      imageUrl: '/rentaru.jpg', // ★ 4枚目の写真を用意したら '/ファイル名.jpg' を入れると表示されます
      imagePlaceholder: 'レンタサイクル 写真エリア',
      bgColor: 'bg-orange-50 text-orange-800 border-orange-100',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* ページタイトル */}
      <div className="mb-10">
        <span className="text-xs font-bold tracking-widest text-[#68b723] uppercase">
          SIGHTSEEING &amp; AREA GUIDE
        </span>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 border-b-2 border-[#68b723] pb-3 mt-1">
          周辺観光情報
        </h1>
        <p className="text-sm text-gray-600 mt-4 leading-relaxed">
          道の駅かぞわたらせの周辺には、日本一大きなハートの形をした「渡良瀬遊水地」や、歩いて渡れる「三県境」など、自然と歴史に触れられる見どころがたくさんあります。
        </p>
      </div>

      {/* 観光スポット一覧 */}
      <div className="space-y-8">
        {spots.map((spot) => (
          <section
            key={spot.id}
            id={spot.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8"
          >
            <div className="flex flex-col md:flex-row gap-6 items-start">
              {/* imageUrl がある場合は写真を表示し、ない場合は枠を表示 */}
              {spot.imageUrl ? (
                <img
                  src={spot.imageUrl}
                  alt={spot.title}
                  className="w-full md:w-1/3 h-48 object-cover rounded-lg"
                />
              ) : (
                <div
                  className={`w-full md:w-1/3 h-48 rounded-lg flex items-center justify-center font-bold text-sm border ${spot.bgColor}`}
                >
                  {spot.imagePlaceholder}
                </div>
              )}

              <div className="w-full md:w-2/3">
                <span className="inline-block bg-[#68b723] text-white text-xs font-bold px-2.5 py-1 rounded-xs mb-2">
                  {spot.tag}
                </span>
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-3">
                  {spot.title}
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  {spot.description}
                </p>
                <div className="bg-gray-50 rounded-lg p-3.5 text-xs md:text-sm text-gray-700">
                  <span className="font-bold">アクセス・場所：</span>
                  {spot.access}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Tourism;
