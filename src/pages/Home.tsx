import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { client } from '../libs/client';
import type { EventItem } from '../types';

const SLIDE_IMAGES = [
  {
    url: '/slide2.png',
    alt: 'FMわたらせ 熱気球',
    title: '見上げれば、彩りの気球が舞う空！',
    subtitle: '熱気球が舞うまち、道の駅かぞわたらせ',
  },
  {
    url: '/slide4.jpg',
    alt: '三県境',
    title: '3歩で3県を行き来できる三県境！',
    subtitle: '三県境のまち、道の駅かぞわたらせ',
  },
  {
    url: '/slide5.jpg',
    alt: '谷中湖 ハート形の遊水地',
    title: '近くには日本一大きなハート形の渡良瀬遊水地！',
    subtitle: '家族みんなで楽しめるハイブリッド道の駅かぞわたらせ',
  },
    {
    url: '/koibito.jpg',
    alt: '恋人の整地',
    title: '2人の願いがかなう、幸せが広がる',
    subtitle: '恋人の聖地がある、道の駅かぞわたらせ',
  },
  {
    url: '/fm.jpg',
    alt: 'FMわたらせ',
    title: '地域住民の声を電波に乗せて発信',
    subtitle: 'FMラジオスタジオがある、道の駅かぞわたらせ',
  },
];

const ATTRACTIONS = [
  {
    category: 'GOURMET',
    title: 'お食事',
    subtitle: '地元の味覚と焼きたてパン',
    description:
      '北川辺こしひかりを使った定食が自慢の「さくら食堂」、濃厚ソフトの「晴れのち晴れ」、焼きたての「パン屋さん はぁと」が揃います。',
    image: '/sakura.jpg',
    path: '/gourmet',
  },
  {
    category: 'SOUVENIR',
    title: 'お土産',
    subtitle: '朝採れ野菜と三県境グッズ',
    description:
      '地元農家直送の野菜やお米が並ぶ「かぞ市場」と、埼玉・群馬・栃木の特産品が集まる「三県境ショップさいぐんと」でお買い物を楽しめます。',
    image: '/saigunto.jpg',
    path: '/shop',
  },
  {
    category: 'SIGHTSEEING',
    title: '周辺観光情報',
    subtitle: 'ハート形の遊水地と三県境',
    description:
      '日本一大きなハートの「渡良瀬遊水地」や歩いて渡れる「三県境」、絶景の展望台、レンタサイクルなど見どころが満載です。',
    image: '/watarase.jpg',
    path: '/tourism',
  },
];

const Home = () => {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMotionEnded, setIsMotionEnded] = useState(false);

  useEffect(() => {
    client
      .getList<EventItem>({ endpoint: 'events' })
      .then((res) => {
        setEvents(res.contents);
        setLoading(false);
      })
      .catch((err) => {
        console.error('データ取得エラー:', err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    setIsMotionEnded(false);

    const motionTimer = setTimeout(() => {
      setIsMotionEnded(true);
    }, 2500);

    return () => clearTimeout(motionTimer);
  }, [currentSlide]);

  useEffect(() => {
    if (!isMotionEnded || SLIDE_IMAGES.length <= 1) return;

    const currentTitleLength = SLIDE_IMAGES[currentSlide].title.length;
    const textDisplayDuration =
      (currentTitleLength * 0.28 + 0.4 + 1.0 + 2.0) * 1000;

    const nextSlideTimer = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDE_IMAGES.length);
    }, textDisplayDuration);

    return () => clearTimeout(nextSlideTimer);
  }, [isMotionEnded, currentSlide]);

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? SLIDE_IMAGES.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDE_IMAGES.length);
  };


  return (
    <div>
      {/* ヘッダー直下のメイン10秒動画風スライダー */}
      <section className="relative w-full h-[550px] md:h-[750px] overflow-hidden bg-black">

        {SLIDE_IMAGES.map((slide, index) => {
          const isActive = index === currentSlide;
          const isHeartSlide = index === 2;
          const isFmSlide = slide.url === '/fm.jpg';
          const showCaption = isActive && isMotionEnded;

          return (
            <div
              key={slide.url}
              aria-hidden={!isActive}
              className={`absolute inset-0 w-full h-full ${
                isActive
                  ? 'opacity-100 z-10 transition-opacity duration-[1500ms] ease-in-out'
                  : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.url}
                alt={slide.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className={`relative z-0 w-full h-full will-change-transform ${
                  index === 0 ? 'object-contain' : 'object-cover object-center'
                } ${isActive ? 'animate-ken-burns' : ''} ${
                  showCaption ? 'grayscale' : ''
                }`}
              />

              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-black/40 transition-opacity duration-1000 ease-out pointer-events-none ${
                  showCaption ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {showCaption && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none z-10">
                  {isHeartSlide && (
                    <svg
                      viewBox="0 0 400 320"
                      className="absolute w-[340px] sm:w-[540px] md:w-[700px] h-auto -rotate-12 opacity-90 drop-shadow-[0_0_15px_rgba(244,63,94,0.85)]"
                      fill="none"
                    >
                      <path
                        d="M 200 285 C 120 225, 35 165, 35 100 C 35 50, 75 25, 120 25 C 155 25, 185 45, 200 75 C 215 45, 245 25, 280 25 C 325 25, 365 50, 365 100 C 365 165, 280 225, 200 285 Z"
                        stroke="#fb7185"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="animate-heart-draw"
                        style={{
                          animationDelay: `${slide.title.length * 0.28 + 0.3}s`,
                        }}
                      />
                    </svg>
                  )}

                  <h1
                    className="relative z-10 text-3xl sm:text-5xl md:text-6xl font-bold text-white/95 tracking-wider drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
                    style={{ fontFamily: "'Shippori Mincho', serif" }}
                  >
                    {slide.title.split('').map((char, charIndex) => (
                      <span
                        key={charIndex}
                        className="animate-char"
                        style={{ animationDelay: `${charIndex * 0.28}s` }}
                      >
                        {char === ' ' ? '\u00A0' : char}
                      </span>
                    ))}
                  </h1>

                  <p
                    className="relative z-10 mt-4 text-base sm:text-xl md:text-2xl font-bold text-white/95 tracking-widest drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] animate-char"
                    style={{
                      animationDelay: `${slide.title.length * 0.28 + 0.2}s`,
                    }}
                  >
                    {slide.subtitle}
                  </p>
                  {isFmSlide && (
                    <img
                      src="/fm-radio.png"
                      alt=""
                      aria-hidden="true"
                      className="absolute right-4 bottom-4 sm:right-8 sm:bottom-8 w-24 sm:w-36 md:w-44 h-auto invert mix-blend-screen opacity-90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] animate-char"
                      style={{
                        animationDelay: `${slide.title.length * 0.28 + 0.6}s`,
                      }}
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}



        {/* 左矢印ボタン */}
        <button
          onClick={prevSlide}
          aria-label="前の画像"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 text-white/90 hover:text-white drop-shadow-md transition cursor-pointer"
        >
          <ChevronLeft className="w-8 h-8 stroke-[2]" />
        </button>

        {/* 右矢印ボタン */}
        <button
          onClick={nextSlide}
          aria-label="次の画像"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-white/90 hover:text-white drop-shadow-md transition cursor-pointer"
        >
          <ChevronRight className="w-8 h-8 stroke-[2]" />
        </button>
      </section>

      {/* イベント情報セクション（microCMS連携） */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <span className="text-xs font-bold tracking-widest text-[#68b723] uppercase">
            EVENT &amp; NEWS
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mt-1">
            イベント・お知らせ
          </h2>
        </div>

        {loading ? (
          <p className="text-center text-gray-500">読み込み中...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map((event) => (
              <div
                key={event.id}
                className="border border-gray-200 rounded-xl overflow-hidden shadow-xs bg-white hover:shadow-md transition"
              >
                {event.image && (
                  <img
                    src={event.image.url}
                    alt={event.title}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-5">
                  <span className="text-xs text-gray-500">{event.date}</span>
                  <h3 className="font-bold text-lg text-gray-800 mt-1">
                    {event.title} {event.isFinished && '（終了しました）'}
                  </h3>
                  <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 3大魅力セクション（お食事・お土産・周辺観光情報） */}
      <section className="bg-green-50/50 border-t border-green-100 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-widest text-[#68b723] uppercase">
              ENJOY KADO WATARASE
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mt-1">
              道の駅かぞわたらせの楽しみ方
            </h2>
            <p className="text-sm text-gray-600 mt-3">
              食べる・買う・遊ぶがひとつになった、渡良瀬遊水地エリアの拠点スポットです。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ATTRACTIONS.map((item) => (
              <Link
                key={item.title}
                to={item.path}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition flex flex-col"
              >
                <div className="relative h-52 overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#68b723] text-white text-[11px] font-bold tracking-wider px-3 py-1 rounded-full shadow-xs">
                    {item.category}
                  </span>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#68b723] mb-1">
                      {item.subtitle}
                    </p>
                    <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-[#68b723] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-end text-sm font-bold text-[#68b723]">
                    <span>詳しく見る</span>
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
