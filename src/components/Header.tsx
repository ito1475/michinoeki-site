import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

interface SubItem {
  name: string;
  path: string;
}

interface NavItem {
  name: string;
  path: string;
  subItems?: SubItem[];
}

const Header = () => {
  const location = useLocation();

  const navItems: NavItem[] = [
    { name: 'ホーム', path: '/' },
    {
      name: 'お食事',
      path: '/gourmet',
      subItems: [
        { name: 'お食事処 さくら食堂', path: '/gourmet#sakura' },
        { name: '売店 晴れのち晴れ', path: '/gourmet#hare' },
        { name: 'パン屋さん はぁと', path: '/gourmet#heart' },
      ],
    },
    {
      name: 'お土産',
      path: '/shop',
      subItems: [
        { name: '物産展 かぞ市場', path: '/shop#kazo-ichiba' },
        { name: '三県境ショップさいぐんと', path: '/shop#saigunto' },
      ],
    },
    { name: '周辺観光情報', path: '/tourism' },
    { name: '出品者大募集', path: '/recruit' },
    { name: 'アクセス', path: '/access' },
  ];

  return (
    <header
      className="bg-white border-b border-gray-100 sticky top-0 z-50"
      style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3 flex justify-between items-center">
        {/* 左側：キャッチコピー＋道の駅ロゴ */}
        <Link to="/" className="flex flex-col leading-tight group">
          <span className="text-[11px] text-gray-500 font-medium mb-1">
            日本一大きなハート渡良瀬遊水地と三県境がある場所
          </span>
          <div className="flex items-center gap-2">
            <span className="bg-blue-700 text-white text-[10px] px-1.5 py-0.5 rounded-xs font-bold">
              道の駅
            </span>
            <span
              className="text-xl lg:text-2xl font-bold tracking-wider text-gray-800"
              style={{ fontFamily: "'Shippori Mincho', serif" }}
            >
              道の駅かぞわたらせ
            </span>
          </div>
        </Link>

        {/* 右側：6項目のナビゲーションメニュー（ドロップダウン対応） */}
        <nav className="hidden lg:flex items-center gap-7 text-[14px] font-bold tracking-wide text-gray-800">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <div key={item.name} className="relative group py-2">
                <Link
                  to={item.path}
                  className="relative py-1.5 flex items-center gap-1 transition-colors hover:text-[#68b723]"
                >
                  <span>{item.name}</span>
                  {item.subItems && (
                    <ChevronDown className="w-3.5 h-3.5 text-gray-500 group-hover:text-[#68b723] transition-transform group-hover:rotate-180" />
                  )}
                  {/* 選択中ページの緑色の下線 */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#68b723]" />
                  )}
                </Link>

                {/* マウスを乗せたときに開くドロップダウンメニュー */}
                {item.subItems && (
                  <div className="absolute left-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="bg-white border border-gray-100 rounded-lg shadow-lg py-2">
                      {item.subItems.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.path}
                          className="block px-4 py-2.5 text-[13px] font-medium text-gray-700 hover:bg-green-50 hover:text-[#68b723] transition-colors"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Header;
