// src/App.jsx
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Beranda from "./pages/Beranda";
import Tentang from "./pages/Tentang";
import InfoRating from "./pages/InfoRating";
import KontakKonsultasi from "./pages/KontakKonsultasi";
import DaftarGame from "./pages/DaftarGame";
import DetailGame from "./pages/DetailGame";
import DetailBerita from "./pages/DetailBerita";
import Navbar from "./components/Navbar"; 
import Footer from "./components/Footer"; 

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      
      <div className="flex min-h-screen flex-col">
        <Navbar /> 

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Beranda />} />
            <Route path="/tentang" element={<Tentang />} />
            <Route path="/info-rating" element={<InfoRating />} />
            <Route path="/kontak" element={<KontakKonsultasi />} />
            <Route path="/games" element={<DaftarGame />} />
            <Route path="/games/:slug" element={<DetailGame />} />
            <Route path="/news/:slug" element={<DetailBerita />} />
          </Routes>
        </main>

        <Footer />
      </div>

    </Router>
  );
}

export default App;