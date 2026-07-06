import Button from "../components/Button";
import GameCard from "../components/GameCard";
import NewsCard from "../components/NewsCard";
import Icon from "../components/Icon";

import bgImage1 from "../assets/background-1.png";
import bgImage2 from "../assets/background-2.jpg";
import heroImage1 from "../assets/hero-1.png";
import heroImage2 from "../assets/hero-2.png";
import ellipse from "../assets/Ellipse.png";

import vector1 from "../assets/Vector-1.png";
import vector2 from "../assets/Vector-2.png";
import vector3 from "../assets/Vector-3.png";
import vector4 from "../assets/Vector-4.png";
import vector5 from "../assets/Vector-5.png";

import iconGame from "../assets/icon-game.png";
import iconPenerbit from "../assets/icon-penerbit.png";
import iconDevRegister from "../assets/icon-dev-register.png";

import front1 from "../assets/front-1.png";
import front2 from "../assets/front-2.png";
import front3 from "../assets/front-3.png";
import front4 from "../assets/front-4.png";
import front5 from "../assets/front-5.png";

import back1 from "../assets/back-1.png";
import back2 from "../assets/back-2.png";
import back3 from "../assets/back-3.png";
import back4 from "../assets/back-4.png";
import back5 from "../assets/back-5.png";

import image1 from "../assets/image-1.png";
import { useEffect, useState, useRef } from "react";
import {
  getDashboardStats,
  getGamesList,
  getPopularSearches,
  getNewsList,
  searchGames,
} from "../services/gameService";
import { Link, useNavigate } from "react-router-dom";

const flipCardsData = [
  { id: "SU", front: front1, back: back1 },
  { id: "3+", front: front2, back: back2 },
  { id: "7+", front: front3, back: back3 },
  { id: "13+", front: front4, back: back4 },
  { id: "18+", front: front5, back: back5 },
];

const reasons = [
  {
    title: "Lindungi Anak",
    text: "Memilih game sesuai usia untuk pengalaman tumbuh kembang anak.",
    color: "text-green-600 bg-green-50 border-green-100",
    icon: "shield",
  },
  {
    title: "Informasi Jelas",
    text: "Dapatkan informasi konten game secara transparan dan mudah dipahami.",
    color: "text-amber-500 bg-amber-50 border-amber-100",
    icon: "info",
  },
  {
    title: "Keputusan Bijak",
    text: "Bantu orang tua dan gamer membuat keputusan bermain yang lebih tepat.",
    color: "text-orange-500 bg-orange-50 border-orange-100",
    icon: "people",
  },
  {
    title: "Dukung Developer",
    text: "Bantu developer meningkatkan kepercayaan pemain melalui rating IGRS.",
    color: "text-sky-500 bg-sky-50 border-sky-100",
    icon: "bulb",
  },
];

const platforms = [
  { label: "PC", icon: "monitor" },
  { label: "Mobile", icon: "phone" },
  { label: "Nintendo", icon: "switch" },
  { label: "PlayStation", icon: "controller" },
  { label: "Lainnya", icon: "more" },
];

const contentCategories = [
  {
    label: "Horor",
    icon: "alert",
    description:
      "Game berisi konten yang menyeramkan, menakutkan, mengejutkan.",
  },
  {
    label: "Bahasa Kasar",
    icon: "message",
    description:
      "Konten yang berisi penggnaan bahasa kasar, kotor, dan tidak terfilter.",
  },
  {
    label: "Interaksi Daring",
    icon: "chat",
    description:
      "Game online yang membuat player bisa saling berinteraksi dengan player lainnya.",
  },
  {
    label: "Rokok, Narkotika, Alkohol",
    icon: "ban",
    description:
      "Game berisikaan konten konsumsi rokok, narkoba, dan minuman beralkohol.",
  },
  {
    label: "Kekerasan",
    icon: "skull",
    description:
      "Game berisikan konten yang mengandung kekerasan, siksaan, dan teriakan.",
  },
  {
    label: "Darah, Mutilasi, Kanibalisme",
    icon: "drop",
    description:
      "Game berisi konten mengandung darah, pembunuhan, praktek mutilasi dan/atau kanibalisme.",
  },
  {
    label: "Simulasi Judi",
    icon: "card",
    description:
      "Simulasi atau instruksi aktivitas perjudian di dalam permainan.",
  },
  {
    label: "Seksualitas/Pornografi",
    icon: "warning",
    description:
      "Konten berisi sexualitas, ketelanjangan, atau kegiatan berorientasi dewasa.",
  },
];

const STATS_ICONS = {
  games: iconGame,
  publishers: iconPenerbit,
  users: iconDevRegister,
};

// published_at dari API bentuknya ISO date string, ubah jadi format Indonesia
function formatNewsDate(isoDate) {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

const RATING_ASSETS = {
  SU: { icon: vector1, desc: "Jumlah game untuk kategori semua umur" },
  "3+": { icon: vector2, desc: "Jumlah game untuk usia 3 tahun keatas" },
  "7+": { icon: vector3, desc: "Jumlah game untuk usia 7 tahun keatas" },
  "13+": { icon: vector4, desc: "Jumlah game untuk usia 13 tahun keatas" },
  "18+": { icon: vector5, desc: "Jumlah game untuk usia 18 tahun keatas" },
};

const Beranda = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false); 
  const [suggestions, setSuggestions] = useState([]); 
  const [isSearching, setIsSearching] = useState(false);

  // pas ke daftar game parameternya ttp sama
  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/games?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate("/games");
    }
  };

  // tombol platform ke daftar game
  const handlePlatformClick = (platformLabel) => {
    navigate(`/games?platform=${encodeURIComponent(platformLabel)}`);
  };

  const [apiData, setApiData] = useState(null);
  const [popularSearchesFromAPI, setPopularSearchesFromAPI] = useState([]);
  const [gamesFromAPI, setGamesFromAPI] = useState([]);
  const [newsFromAPI, setNewsFromAPI] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const carouselRef = useRef(null);

  const scrollCarousel = (direction) => {
    if (carouselRef.current) {
      const { scrollLeft, clientWidth } = carouselRef.current;
      const scrollAmount = clientWidth * 0.7; 
      carouselRef.current.scrollTo({
        left:
          direction === "left"
            ? scrollLeft - scrollAmount
            : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setError(null);

        const [stats, games, popularSearches, news] = await Promise.all([
          getDashboardStats(),
          getGamesList({ sort: "popular", limit: 10 }), 
          getPopularSearches(), 
          getNewsList({ limit: 3 }), 
        ]);

        setApiData(stats);
        setGamesFromAPI(games.data);
        setPopularSearchesFromAPI(popularSearches);
        setNewsFromAPI(news.data);
      } catch (err) {
        console.error("Gagal mengambil data.:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  // rekomendasi searching
  useEffect(() => {
    const query = searchQuery.trim();

    const delayDebounceFn = setTimeout(async () => {
      if (!query) {
        setSuggestions([]);
        return;
      }

      try {
        setIsSearching(true);
        const results = await searchGames(query);
        setSuggestions(results || []);
      } catch (err) {
        console.error("Gagal mengambil rekomendasi:", err);
        setSuggestions([]);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const primaryStats = apiData
    ? [
        {
          value: `${apiData.games_total?.toLocaleString()}+`,
          label: "Game Terdaftar",
          icon: STATS_ICONS.games,
        },
        {
          value: `${apiData.publishers_total?.toLocaleString()}+`,
          label: "Penerbit Terdaftar",
          icon: STATS_ICONS.publishers,
        },
        {
          value: `${apiData.genres_total?.toLocaleString()}+`,
          label: "Genre Terdaftar",
          icon: STATS_ICONS.users,
        },
      ]
    : [];

  const ratingSummary = apiData?.rating_distribution
    ? Object.keys(apiData.rating_distribution).map((key) => {
        return {
          rating: key,
          value: apiData.rating_distribution[key],
          desc: RATING_ASSETS[key]?.desc || "Deskripsi game",
          icon: RATING_ASSETS[key]?.icon,
        };
      })
    : [];

  return (
    <div className="min-h-screen overflow-hidden bg-[#f6fff6] font-sans text-slate-900">
      {loading && (
        <div className="bg-slate-50 border-b border-slate-200 px-5 py-3 text-center text-sm font-semibold text-slate-500">
          Loading...
        </div>
      )}
      {error && (
        <div className="bg-red-50 border-b border-red-200 px-5 py-3 text-center text-sm text-red-700">
          Gagal memuat data dari server: {error}. Menampilkan tampilan kosong
          sementara.
        </div>
      )}
      <section className="relative min-h-[770px] h-screen overflow-hidden bg-color-primary-dark">
        <div className="absolute inset-0 bottom-[-60px] h-[calc(100%+60px)] z-0">
          <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(1,72,139,.96)_0%,rgba(0,147,203,.86)_45%,rgba(0,201,80,.72)_100%)]" />
          <img
            src={bgImage1}
            alt=""
            className="top-[70%] h-[2000px] w-[2000px] object-cover opacity-80"
          />
        </div>

        <div className="pointer-events-none absolute inset-0 z-2 flex justify-center">
          <div className="relative hidden h-full w-full max-w-[1260px] md:block">
            <img
              src={ellipse}
              alt=""
              className="absolute bottom-[-380px] left-[80%] z-0 h-[820px] w-[820px] -translate-x-1/2 rotate-[10deg]"
            />
            <img
              src={heroImage1}
              alt=""
              className="absolute bottom-[-200px] left-[60%] z-10 h-[800px] w-[800px] object-contain lg:right-[-28px]"
            />
            <img
              src={heroImage2}
              alt=""
              className="absolute bottom-[-450px] left-[17%] z-20 h-[1200px] w-[1200px] object-contain lg:right-[285px]"
            />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 z-10 hidden md:block [perspective:1000px]">
          <img
            src={vector1}
            alt=""
            className="absolute left-[45%] top-[50%] h-[110px] w-[110px] [transform:rotateY(20deg)_rotateX(20deg)_rotateZ(10deg)] object-contain drop-shadow-md opacity-80"
          />
          <img
            src={vector2}
            alt=""
            className="absolute right-[14%] top-[12%] h-[95px] w-[95px] [transform:rotateY(20deg)_rotateX(20deg)_rotateZ(10deg)] object-contain drop-shadow-md opacity-80"
          />
          <img
            src={vector3}
            alt=""
            className="absolute right-[18%] top-[36%] h-[110px] w-[110px] [transform:rotateY(20deg)_rotateX(20deg)_rotateZ(10deg)] object-contain drop-shadow-md opacity-80"
          />
          <img
            src={vector4}
            alt=""
            className="absolute right-[-0.5%] top-[34%] h-[95px] w-[95px] [transform:rotateY(-20deg)_rotateX(-20deg)_rotateZ(-10deg)] object-contain drop-shadow-md opacity-80"
          />
          <img
            src={vector5}
            alt=""
            className="absolute left-[50%] top-[20%] h-[95px] w-[95px] [transform:rotateY(-20deg)_rotateX(-20deg)_rotateZ(-10deg)] object-contain drop-shadow-md opacity-80"
          />
        </div>

        <div className="relative z-40 flex h-full max-w-[1240px] items-center px-6 md:px-[52px] lg:px-[72px]">
          <div className="max-w-[670px] pt-4 text-white">
            <h1 className="text-[38px] font-medium leading-[1.08] tracking-normal drop-shadow md:text-[54px]">
              <span className="font-black">Kenali </span>
              <span className="font-black text-[#FFD033]">Ratingnya</span>
              <span className="font-black"> Dulu,</span>
              <br />
              <span className="font-black">Baru Nikmati </span>
              <span className="font-black text-[#FFD033]">Gamenya</span>
              <span className="font-black">!</span>
            </h1>
            <p className="mt-4 max-w-[510px] text-[15px] font-medium leading-relaxed text-white/95 md:text-base">
              IGRS membantu anda menemukan rating game yang{" "}
              <span className="font-black">terpercaya</span> untuk pengalaman
              bermain yang <span className="font-black">lebih aman.</span>
            </p>

            {/* bagian searchbar */}
            <div className="relative mt-8 w-full max-w-[560px]">
              <div className="flex w-full items-center rounded-full bg-white p-2 shadow-[0_18px_35px_rgba(15,23,42,.18)]">
                <Icon name="search" className="ml-4 h-5 w-5 text-slate-400" />

                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setTimeout(() => setIsFocused(false), 200)}
                  className="flex-1 bg-transparent px-4 py-2 text-slate-800 placeholder-slate-400 outline-none border-none min-w-0"
                  placeholder="Ketik nama game... (cth. minecraft)"
                />

                <Button
                  onClick={handleSearch}
                  className="w-28 flex-none rounded-full px-6 py-2 text-white font-medium"
                >
                  Cari
                </Button>
              </div>

              {/* dropdown rekomendasi */}
              {isFocused && searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-60 overflow-y-auto rounded-2xl bg-white py-2 text-slate-800 shadow-xl border border-slate-100">
                  {isSearching ? (
                    <div className="px-5 py-3 text-sm text-slate-400 italic">
                      Mencari rekomendasi...
                    </div>
                  ) : suggestions.length > 0 ? (
                    suggestions.map((game) => (
                      <Link
                        key={game.id}
                        to={`/games/${game.slug}`}
                        className="flex items-center px-5 py-3 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-none"
                      >
                        <Icon
                          name="search"
                          className="mr-3 h-4 w-4 text-slate-400"
                        />
                        <span className="font-medium text-sm">{game.name}</span>
                      </Link>
                    ))
                  ) : (
                    <div className="px-5 py-3 text-sm text-slate-400 italic">
                      Game tidak ditemukan...
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* tab penarian populer, 3 aja */}
            <div className="mt-5 flex flex-wrap items-center gap-2 text-s">
              <span className="mr-1 text-white drop-shadow font-bold">
                Pencarian Populer:
              </span>
              {popularSearchesFromAPI.slice(0, 3).map((item) => (
                <Link
                  key={item.id}
                  to={`/games/${item.slug}`}
                  className="rounded-full bg-white px-4 py-1.5 text-s text-slate-800 shadow-sm cursor-pointer hover:bg-slate-100 transition-colors block"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto -mt-20 max-w-[1240px] px-5 md:px-8 relative z-30">
        <div className="overflow-hidden rounded-[24px] border border-slate-200/80 bg-white shadow-[0_20px_48px_rgba(15,23,42,_0.12)]">
          <div className="relative grid gap-8 p-7 md:grid-cols-[1fr_1.9fr] md:p-9">
            <div className="absolute bottom-0 right-0 h-36 w-2/3 bg-[linear-gradient(120deg,transparent_20%,rgba(0,201,80,.32)_58%,rgba(0,147,203,.28)_100%)]" />
            <div className="relative z-10">
              <h2 className="text-2xl font-black">Tentang Kami</h2>
              <p className="mt-4 max-w-[390px] text-[16px] font-medium leading-relaxed text-slate-700">
                <strong>IGRS (Indonesia Game Rating System)</strong> adalah
                sistem klasifikasi usia untuk game yang di kelola oleh
                Kementerian Komunikasi dan Digital Republik Indonesia. Kami
                membantu orang tua, gamer, dan developer memilih serta
                menyediakan game yang sesuai untuk semua umur di Indonesia.
              </p>
              <Link to={"/tentang"}>
                <Button
                  variant="outline"
                  className="mt-6 rounded-md border-color-primary-green bg-white px-5 py-2 text-xs"
                >
                  Pelajari Lebih Lanjut
                </Button>
              </Link>
            </div>

            <div className="relative z-10 grid gap-5 sm:grid-cols-3">
              {primaryStats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex min-h-[150px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-5 text-center shadow-[0_10px_30px_rgba(15,23,42,.06)]"
                >
                  <img
                    src={stat.icon}
                    alt={stat.label}
                    className="h-12 w-12 object-contain"
                  />
                  <strong className="mt-4 text-2xl font-black">
                    {stat.value}
                  </strong>
                  <span className="mt-1 text-[14px] font-semibold text-slate-600">
                    {stat.label}
                  </span>
                  <a
                    href="#"
                    className="mt-4 text-[12px] font-semibold text-[#00c950] flex items-center gap-1 hover:underline"
                  > 
                    Lihat Semua ➝
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 border-t border-slate-100 bg-white/70 p-5 sm:grid-cols-2 lg:grid-cols-5">
            {ratingSummary.map((item) => (
              <div
                key={item.rating}
                className="flex items-center gap-3 rounded-md border border-slate-200 bg-white p-3 shadow-sm"
              >
                <img
                  src={item.icon}
                  alt={`Rating ${item.rating}`}
                  className="h-12 w-12 object-contain flex-shrink-0"
                />
                <div>
                  <strong className="block text-s leading-none">
                    {item.value}
                  </strong>
                  <span className="mt-[8px] block text-[12px] font-medium leading-tight text-slate-500 mt-1">
                    {item.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="relative z-20 bg-gradient-to-b from-[daffe3] via-[#f8fff2] to-[#ffffff]">
        <section className="mx-auto max-w-[1240px] px-5 py-14 md:px-8">
          <div className="mb-8 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-black">Kategori Rating IGRS</h2>
            <Link to="/info-rating">
              <Button className="px-5 py-2 text-xs">
                Pelajari Rating IGRS ➝
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-5">
            {flipCardsData.map((card) => (
              <div
                key={card.id}
                className="group h-[300px] w-full [perspective:1000px] cursor-pointer"
              >
                <div className="relative h-full w-full rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.12)] transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  <div className="absolute inset-0 h-full w-full [backface-visibility:hidden] rounded-2xl overflow-hidden">
                    <img
                      src={card.front}
                      alt={`Rating ${card.id} Front`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 h-full w-full [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl overflow-hidden">
                    <img
                      src={card.back}
                      alt={`Rating ${card.id} Back`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <h3 className="text-2xl font-black">Mengapa Rating Penting?</h3>
            <p className="mt-2 text-base text-slate-600">
              Rating membantu melindungi pemain, terutama anak-anak dan remaja.
            </p>
            <div className="mt-8 grid gap-5 text-left md:grid-cols-4">
              {reasons.map((reason) => (
                <div
                  key={reason.title}
                  className="flex min-h-[84px] items-center gap-4 rounded-md border border-slate-300 bg-white p-4 shadow-sm"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded ${reason.color}`}
                  >
                    <Icon name={reason.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold">{reason.title}</h4>
                    <p className="mt-1 text-[13px] font-medium leading-snug text-slate-600">
                      {reason.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#07162b] py-16 text-white">
          <div className="absolute -top-1 left-0 h-20 w-full rounded-b-[55%] bg-[#f8fff2] z-10" />
          <img
            src={bgImage2}
            alt=""
            className="left-[36px] absolute inset-x-0 h-[1500px] w-[1500px] opacity-40 mix-blend-screen"
          />

          <div className="absolute inset-x-0 top-0 h-[400px] bg-gradient-to-b from-[#0093cb]/80 via-[#0093cb]/30 to-transparent pointer-events-none z-0 mix-blend-screen" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#07162b]/60 to-[#07162b] pointer-events-none z-0" />

          <div className="mt-10 relative z-10 mx-auto max-w-[1490px] px-5 pt-12 md:px-8">
            <div className="text-center flex flex-col items-center">
              <h2 className="text-4xl font-semibold">
                Jelajahi Game <span className="text-[#FFD033]">Populer</span>
                <span>!</span>
              </h2>
              <p className="mt-2 text-2xl text-white/80">
                Ketahui Ratingnya, untuk Bermain Lebih Aman.
              </p>

              <div className="mt-12 h-[4px] w-36 rounded-full bg-[#00bd65] shadow-[0_2px_10px_rgba(0,189,101,0.5)]" />
            </div>

            {/* carousel */}
            <div className="relative mt-12 flex items-center">
              <button
                onClick={() => scrollCarousel("left")}
                className="absolute left-2 z-20 flex h-10 w-10 items-center justify-center rounded-full border-2 border-green-300 bg-[#07162b]/80 font-bold text-green-400 hover:bg-green-400 hover:text-white transition active:scale-95"
              >
                &lt;
              </button>

              <div
                ref={carouselRef}
                className="flex w-full gap-5 overflow-x-auto pb-6 pt-2 scrollbar-none snap-x snap-mandatory px-12 scroll-smooth"
              >
                {gamesFromAPI.map((game) => (
                  <Link
                    key={game.id}
                    to={`/games/${game.slug}`}
                    className="w-[240px] shrink-0 snap-start block group transition-transform hover:scale-[1.02]"
                  >
                    <GameCard
                      title={game.name}
                      genres={game.genres.join(", ")}
                      platforms={game.platform.join(", ")}
                      rating={game.rating.code}
                      image={game.cover_image_url}
                    />
                  </Link>
                ))}
              </div>

              <button
                onClick={() => scrollCarousel("right")}
                className="absolute right-2 z-20 flex h-10 w-10 items-center justify-center rounded-full border-2 border-green-300 bg-[#07162b]/80 font-bold text-green-400 hover:bg-green-400 hover:text-white transition active:scale-95"
              >
                &gt;
              </button>
            </div>

            <div className="mt-8 flex justify-end px-12 relative z-30">
              <Link to="/games" className="inline-block">
                <Button
                  variant="outline"
                  className="rounded-full border-color-primary-green px-6 py-2 text-sm text-color-primary-green hover:bg-color-primary-green hover:text-white transition-all active:scale-95"
                >
                  Jelajahi Game ➝
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1240px] px-5 py-12 md:px-8">
          <h2 className="text-center text-2xl font-black">
            Cari Berdasarkan Platform
          </h2>
          <div className="mx-auto mt-7 grid max-w-[1240px] grid-cols-2 gap-5 rounded-[18px] bg-[linear-gradient(105deg,#f6c323_0%,#f47b2d_100%)] p-6 shadow-[0_15px_28px_rgba(15,23,42,.24)] md:grid-cols-5">
            {platforms.map((platform) => (
              <button
                key={platform.label}
                onClick={() => handlePlatformClick(platform.label)}
                className="flex h-20 flex-col items-center justify-center rounded-lg border border-slate-500/40 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-color-primary-green"
              >
                <Icon name={platform.icon} className="h-7 w-7" />
                <span className="mt-2 text-l font-black">{platform.label}</span>
              </button>
            ))}
          </div>

          <div className="mt-12">
            <h2 className="text-2xl font-black">Kategori Konten</h2>
            <p className="mt-2 max-w-[640px] text-l leading-relaxed text-slate-800">
              Berdasarkan Peraturan Menteri Komunikasi dan Informatika Nomor 2
              Tahun 2024, terdapat delapan kategori konten, yaitu:
            </p>

            <div className="mt-7 grid gap-x-14 gap-y-5 md:grid-cols-2 items-start">
              {contentCategories.map((category) => {
                const isOpen = activeCategory === category.label;

                return (
                  <div
                    key={category.label}
                    className="flex flex-col rounded-lg border border-slate-400 bg-white shadow-[0_4px_10px_rgba(15,23,42,.16)] transition-all overflow-hidden"
                  >
                    <button
                      onClick={() =>
                        setActiveCategory(isOpen ? null : category.label)
                      }
                      className={`flex h-[58px] w-full items-center justify-between px-5 text-left transition-colors ${
                        isOpen ? "bg-green-50/50" : "hover:bg-gray-50"
                      }`}
                    >
                      <span className="flex items-center gap-4 font-black text-slate-800">
                        <Icon
                          name={category.icon}
                          className={`h-6 w-6 ${isOpen ? "text-color-primary-green" : "text-red-500"}`}
                        />
                        {category.label}
                      </span>
                      <svg
                        className={`h-4 w-4 text-slate-800 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="m6 9 6 6 6-6"
                        />
                      </svg>
                    </button>

                    <div
                      className={`transition-all duration-300 ease-in-out ${
                        isOpen
                          ? "max-h-[200px] border-t border-slate-200 p-5 bg-white"
                          : "max-h-0 opacity-0 pointer-events-none"
                      }`}
                    >
                      <p className="text-l font-medium leading-relaxed text-slate-600">
                        {category.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1240px] px-5 py-10 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-7">
            <h2 className="text-2xl font-black">Berita dan Pengumuman</h2>
            <Button className="px-6 py-2 text-sm shrink-0 w-fit">
              Berita Selengkapnya ➝
            </Button>
          </div>

          <div className="rounded-xl border border-green-200 bg-green-50/70 p-7 shadow-[0_8px_20px_rgba(15,23,42,.14)]">
            <div className="grid gap-8 md:grid-cols-3">
              {newsFromAPI.map((item) => (
                <NewsCard
                  key={item.id}
                  slug={item.slug}
                  date={formatNewsDate(item.published_at)}
                  category={item.type}
                  title={item.title}
                  excerpt={item.excerpt}
                  image={item.thumbnail_url}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1240px] px-5 pt-6 pb-16 md:px-8">
          <div className="relative min-h-[220px] sm:min-h-[260px] flex items-center overflow-hidden rounded-2xl bg-[linear-gradient(100deg,#1eea43_0%,#00bd65_60%,#00ab44_100%)] p-8 text-white shadow-[0_15px_35px_rgba(0,189,101,0.15)] md:p-12">
            <img
              src={image1}
              alt="Om Nom Pond"
              className="absolute bottom-0 right-0 h-full w-[49%] object-cover object-bottom pointer-events-none hidden sm:block"
            />
            <div className="absolute right-[455px] top-0 hidden h-full w-31 bg-gradient-to-r from-[#00bd65] to-transparent z-10 md:block" />

            <div className="relative z-10 max-w-[580px] my-auto">
              <h2 className="text-3xl font-semibold leading-tight md:text-4xl md:leading-[1.15]">
                Ketahui Ratingnya, Bermain Gim menjadi lebih aman sesuai usia!
              </h2>
              <Button
                variant="secondary"
                className="mt-6 px-7 py-3 text-sm font-bold text-[#00bd65] shadow-md hover:bg-gray-50 flex items-center gap-2 rounded-full"
              >
                Daftarkan Gim Mandiri <span>&rarr;</span>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Beranda;