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
      </div>
    </BrowserRouter>
  );
}

export default App;
