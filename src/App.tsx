import { useState } from 'react';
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

  // クリックしたときに喋るセリフのリスト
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

        {/* 右下のマスコットエリア */}
        <div className="mascot-container">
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
