import { useState, useEffect, useRef } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Gourmet from './pages/Gourmet';
import Shop from './pages/Shop';
import Tourism from './pages/Tourism';
import Recruit from './pages/Recruit';
import Access from './pages/Access';

function App() {
  const [isJumping, setIsJumping] = useState(false);
  const [message, setMessage] = useState('');
  const mascotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 初期位置（画面の右下あたり）
    let currentX = window.innerWidth - 150;
    let currentY = window.innerHeight - 150;
    let targetX = currentX;
    let targetY = currentY;
    let animationFrameId: number;

    // マウスが動いたら目標地点を更新（カーソルの少し斜め後ろを狙う）
    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX + 35;
      targetY = e.clientY + 35;
    };

    // 毎フレーム少しずつカーソルに近づくアニメーション
    const updatePosition = () => {
      // 0.06 の数値を大きくすると速く、小さくするとゆっくり追いかけてきます
      const speed = 0.06;
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX += dx * speed;
      currentY += dy * speed;

      // 移動している方向に合わせて少し体を傾ける
      const tilt = Math.max(-15, Math.min(15, dx * 0.15));

      if (mascotRef.current) {
        mascotRef.current.style.transform = `translate(${currentX}px, ${currentY}px) rotate(${tilt}deg)`;
      }

      animationFrameId = requestAnimationFrame(updatePosition);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animationFrameId = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const messages = [
    '道の駅かぞわたらせへようこそ！',
    '美味しいグルメがたくさんあるよ♪',
    '三県境まで歩いてすぐだよ！',
    'ゆっくりしていってね〜！',
  ];

  const handleMascotClick = () => {
    if (isJumping) return;

    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    setMessage(randomMsg);
    setIsJumping(true);

    setTimeout(() => {
      setIsJumping(false);
    }, 500);

    setTimeout(() => {
      setMessage('');
    }, 3500);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gourmet" element={<Gourmet />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/tourism" element={<Tourism />} />
            <Route path="/recruit" element={<Recruit />} />
            <Route path="/access" element={<Access />} />
          </Routes>
        </main>
        <Footer />

        {/* 画面中どこまでもカーソルを追いかけるマスコット */}
        <div
          ref={mascotRef}
          className="mascot-container"
          style={{
            top: 0,
            left: 0,
            bottom: 'auto',
            right: 'auto',
          }}
        >
          {message && <div className="mascot-bubble">{message}</div>}
          <img
            src="/character.png"
            alt="マスコットキャラクター"
            className={`mascot-img ${isJumping ? 'jump' : ''}`}
            onClick={handleMascotClick}
          />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
