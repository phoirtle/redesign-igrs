import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Icon from "../components/Icon";
import { getGameDetail } from "../services/gameService";

import vector1 from "../assets/Vector-1.png";
import vector2 from "../assets/Vector-2.png";
import vector3 from "../assets/Vector-3.png";
import vector4 from "../assets/Vector-4.png";
import vector5 from "../assets/Vector-5.png";

const DetailGame = () => {
  const { slug } = useParams(); 
  const navigate = useNavigate(); 
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState(null);

  const getRatingVector = (ratingCode) => {
    switch (ratingCode) {
      case "SU":
        return vector1;
      case "3+":
        return vector2;
      case "7+":
        return vector3;
      case "13+":
        return vector4;
      case "18+":
      default:
        return vector5;
    }
  };

  useEffect(() => {
    const fetchGameDetail = async () => {
      setLoading(true);
      setNotFound(false);
      setError(null);
      try {
        const data = await getGameDetail(slug);
        setGame(data);
      } catch (err) {
        if (err.message === "NOT_FOUND") {
          setNotFound(true);
        } else {
          console.error("Gagal mengambil detail game:", err);
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchGameDetail();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#070d19] text-base text-slate-400 font-bold">
        Loading..
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#070d19] text-slate-300">
        <p className="text-lg font-bold">Game tidak ditemukan</p>
        <Link to="/games" className="text-sm font-semibold text-green-500 hover:text-green-400">
          Kembali ke Daftar Game
        </Link>
      </div>
    );
  }

  if (error || !game) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#070d19] text-slate-300">
        <p className="text-lg font-bold text-red-400">Gagal memuat data: {error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070d19] font-sans text-slate-100 w-full pb-24 relative">

      <div 
        className="absolute top-0 left-0 w-full h-[800px] bg-cover bg-center z-0"
        style={{ backgroundImage: `linear-gradient(to bottom, rgba(7, 13, 25, 0.2), rgba(7, 13, 25, 1)), url(${game.background_image_url})` }}
      />

      <section className="relative w-full h-[380px] flex items-center z-10 pt-[120px]"> {/* Diberi padding top dikit supaya muat tombol kembali di atas */}
        <div className="mx-auto max-w-[1240px] w-full px-6 md:px-8 relative flex flex-col md:flex-row items-center md:items-end gap-8">

          <button 
            onClick={() => navigate(-1)} 
            className="absolute top-[-30px] left-6 md:left-8 flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white transition-all bg-black/20 hover:bg-black/40 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/5"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
            </svg>
            Kembali
          </button>

          {/* cover game */}
          <div className="w-48 h-64 bg-slate-800 rounded-lg border border-slate-700/40 shadow-2xl overflow-hidden shrink-0 translate-y-4">
            <img src={game.cover_image_url} alt={game.name} className="w-full h-full object-cover" />
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left pb-2">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-3">{game.name}</h1>
            
            {/* tag genre */}
            <div className="flex flex-wrap gap-2.5 justify-center md:justify-start">
              {game.genres.map(genre => (
                <span 
                  key={genre} 
                  className="px-4 py-1.5 bg-white/10 text-white/95 rounded-full text-xs font-medium backdrop-blur-md border border-white/10 shadow-sm"
                >
                  {genre}
                </span>
              ))}
            </div>

            {/* badge rating */}
            <div className="mt-6 flex flex-col items-center md:items-start">
              <span className="text-xs font-bold text-green-500 mb-2 tracking-wider uppercase">Rating IGRS</span>
              <div className="flex items-center gap-4">

                <div className="w-14 h-14 shrink-0 flex items-center justify-center">
                  <img 
                    src={getRatingVector(game.rating.code)} 
                    alt={`IGRS ${game.rating.code}`} 
                    className="w-full h-full object-contain drop-shadow-lg"
                  />
                </div>

                <div className="text-left flex flex-col justify-center">
                  <span className="text-xs text-slate-400">Cocok untuk</span>
                  <strong className="text-sm md:text-base font-bold text-white leading-tight">{game.rating.label}</strong>
                  <Link to="/info-rating" className="text-xs text-green-500 hover:text-green-400 font-semibold flex items-center gap-1 mt-1">
                    Tentang Rating IGRS
                  </Link>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 md:px-8 grid md:grid-cols-[1.9fr_1.1fr] gap-8 mt-10 relative z-20">
        
        <div className="flex flex-col gap-6">
          <div className="bg-[#0b1220]/90 border border-slate-800/80 rounded-xl p-6 md:p-8 shadow-xl backdrop-blur-sm">
            <h3 className="text-base font-bold text-white mb-4">Tentang Game ini</h3>
            <div className="grid lg:grid-cols-[2fr_1fr] gap-6 items-start">
              <p className="text-sm text-slate-300 leading-relaxed text-justify opacity-95">
                {game.description}
              </p>
              
              {/* trailer game */}
              <div className="relative group rounded-lg overflow-hidden border border-slate-800 bg-slate-950 aspect-video lg:aspect-[1.3/1] flex flex-col justify-end p-3 cursor-pointer shadow-inner shrink-0">
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10" />
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div className="w-10 h-10 rounded-full bg-white/10 group-hover:bg-white/20 text-white flex items-center justify-center transition backdrop-blur-md">
                    <svg className="w-4 h-4 fill-current ml-0.5" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
                <span className="text-xs font-semibold text-white z-20">Tonton Trailer</span>
                <span className="text-[11px] text-slate-400 z-20 mt-0.5">{game.trailer_duration}</span>
              </div>
            </div>
          </div>

          {/* bagian deskriptor */}
          <div className="bg-[#0b1220]/90 border border-slate-800/80 rounded-xl p-6 md:p-8 shadow-xl backdrop-blur-sm">
            <h3 className="text-base font-bold text-white">Deskriptor Konten</h3>
            <p className="text-sm text-slate-400 mt-1 opacity-80">
              Deskriptor konten membantu anda memahami jenis konten yang mungkin ditemui di game
            </p>
            
            {game.content_descriptors.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
                {game.content_descriptors.map((desc, idx) => {
                  const isRed = desc.icon === "skull" || desc.icon === "warning-triangle";
                  return (
                    <div key={idx} className="flex flex-col items-center text-center bg-slate-900/30 border border-slate-800/40 p-4 rounded-xl">
                      <span className={`text-xs font-bold tracking-wide uppercase ${isRed ? "text-red-500" : "text-green-500"}`}>{desc.name}</span>

                      <div className="w-16 h-16 rounded-lg bg-transparent border border-slate-800/80 flex items-center justify-center my-3 shadow-md">
                        <Icon 
                          name={desc.icon === "warning-triangle" ? "alert" : desc.icon === "message-circle" ? "chat" : "skull"} 
                          className={`w-8 h-8 ${isRed ? "text-red-500" : "text-green-500"}`} 
                        />
                      </div>
                      
                      <p className="text-[11px] text-slate-400 leading-relaxed max-w-[170px]">
                        {desc.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm font-semibold text-emerald-400 mt-4 bg-emerald-950/20 border border-emerald-900/40 rounded-lg p-4 text-center">
                Bebas unsur kekerasan, rokok, judi, ataupun seksualitas. Sangat aman dan ramah untuk dimainkan.
              </p>
            )}
          </div>
        </div>

        <div className="bg-[#0b1220]/90 border border-slate-800/80 rounded-xl p-6 md:p-8 shadow-xl backdrop-blur-sm h-fit">
          <h3 className="text-base font-bold text-white mb-5">Informasi Game</h3>
          
          <div className="flex flex-col gap-4 text-sm">
            <div className="flex items-center justify-between border-b border-slate-800/40 pb-2.5">
              <span className="text-slate-400">Platform</span>
              <span className="font-semibold text-slate-200">{game.platform.join(", ")}</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-800/40 pb-2.5">
              <span className="text-slate-400">Rilis Awal</span>
              <span className="font-semibold text-slate-200">{game.release_year}</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-800/40 pb-2.5">
              <span className="text-slate-400">Developer</span>
              <span className="font-semibold text-slate-200">{game.developer}</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-800/40 pb-2.5">
              <span className="text-slate-400">Ukuran</span>
              <span className="font-semibold text-slate-200">{game.size}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Mode Permainan</span>
              <span className="font-semibold text-slate-200">{game.game_modes.join(", ")}</span>
            </div>
          </div>
        </div>

      </section>

    </div>
  );
};

export default DetailGame;