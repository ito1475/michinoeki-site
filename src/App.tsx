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
    let currentX = window.innerWidth - 150;
    let currentY = window.innerHeight - 150;
    let mouseX = currentX;
    let mouseY = currentY;
    let animationFrameId: number;

    // マウスの現在位置を記録
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const updatePosition = () => {
      // キャラクターの中心あたりを計算
      const centerX = currentX + 55;
      const centerY = currentY + 55;

      // カーソルとキャラクターの距離を計算
      const distX = mouseX - centerX;
      const distY = mouseY - centerY;
      const distance = Math.hypot(distX, distY);

      let tilt = 0;

      // 距離が 120px より離れているときだけ追いかける（近づいたらピタッと止まる！）
      if (distance > 120) {
        const speed = 0.05;
        currentX += distX * speed;
        currentY += distY * speed;
        tilt = Math.max(-15, Math.min(15, distX * 0.1));
      }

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
    }, 800);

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

        {/* 近づくと止まってクリックできるマスコット */}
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
