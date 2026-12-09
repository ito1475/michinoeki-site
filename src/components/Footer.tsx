import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t-4 border-[#68b723]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <p className="text-xs text-gray-400 mb-1">日本一大きなハート渡良瀬遊水地と三県境がある場所</p>
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-blue-700 text-white text-[10px] px-1.5 py-0.5 rounded-xs font-bold">道の駅</span>
              <span className="text-2xl font-bold text-white tracking-wider">道の駅かぞわたらせ</span>
            </div>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#68b723] shrink-0 mt-1" />
                <span>〒349-1202 埼玉県加須市小野袋1745-1</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#68b723] shrink-0" />
                <span className="font-bold text-white text-base">0280-62-5555</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#68b723] shrink-0 mt-1" />
                <div className="text-xs space-y-1 text-gray-400">
                  <p>物産店 かぞ市場：8:00〜17:00</p>
                  <p>お食事処 さくら食堂：10:30〜15:00（L.O.14:30 / 木曜定休）</p>
                  <p>売店 晴れのち晴れ：9:00〜16:00</p>
                  <p>パン屋 はぁと：10:30〜14:00（月・火曜定休）</p>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-sm border-b border-gray-700 pb-2 mb-4">サイトメニュー</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-[#68b723] transition-colors">ホーム</Link></li>
              <li><Link to="/gourmet" className="hover:text-[#68b723] transition-colors">お食事</Link></li>
              <li><Link to="/shop" className="hover:text-[#68b723] transition-colors">お土産</Link></li>
              <li><Link to="/tourism" className="hover:text-[#68b723] transition-colors">周辺観光情報</Link></li>
              <li><Link to="/recruit" className="hover:text-[#68b723] transition-colors">出品者大募集</Link></li>
              <li><Link to="/access" className="hover:text-[#68b723] transition-colors">アクセス</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-sm border-b border-gray-700 pb-2 mb-4">施設内店舗・直売所</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/gourmet#sakura" className="hover:text-[#68b723] transition-colors">お食事処 さくら食堂</Link></li>
              <li><Link to="/gourmet#hare" className="hover:text-[#68b723] transition-colors">売店 晴れのち晴れ</Link></li>
              <li><Link to="/gourmet#heart" className="hover:text-[#68b723] transition-colors">パン屋さん はぁと</Link></li>
              <li><Link to="/shop#kazo-ichiba" className="hover:text-[#68b723] transition-colors">物産展 かぞ市場</Link></li>
              <li><Link to="/shop#saigunto" className="hover:text-[#68b723] transition-colors">三県境ショップさいぐんと</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="bg-gray-950 py-4 text-center text-xs text-gray-500">
        © 道の駅かぞわたらせ All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
