import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Icon from "../components/Icon";
import {
  getGamesList,
  getGameGenres,
  getPopularSearches,
  getRatings,
} from "../services/gameService";

import vector1 from "../assets/Vector-1.png"; // Untuk SU
import vector2 from "../assets/Vector-2.png"; // Untuk 3+
import vector3 from "../assets/Vector-3.png"; // Untuk 7+
import vector4 from "../assets/Vector-4.png"; // Untuk 13+
import vector5 from "../assets/Vector-5.png"; // Untuk 18+

const ratingVectorConfig = {
  SU: vector1,
  "3+": vector2,
  "7+": vector3,
  "13+": vector4,
  "18+": vector5,
};

const ratingButtonStyles = {
  Semua: {
    active: "bg-[#00bd65] border-[#00bd65] text-white",
    inactive: "border-[#00bd65] bg-white text-[#00bd65] hover:bg-green-50",
  },
  SU: {
    active: "bg-[#00c853] border-[#00c853] text-white",
    inactive: "border-[#00c853] bg-white text-[#00c853] hover:bg-green-50",
  },
  "3+": {
    active: "bg-[#2f80ed] border-[#2f80ed] text-white",
    inactive: "border-[#2f80ed] bg-white text-[#2f80ed] hover:bg-blue-50",
  },
  "7+": {
    active: "bg-[#f2c94c] border-[#f2c94c] text-white",
    inactive: "border-[#f2c94c] bg-white text-[#f2c94c] hover:bg-amber-50",
  },
  "13+": {
    active: "bg-[#f2994a] border-[#f2994a] text-white",
    inactive: "border-[#f2994a] bg-white text-[#f2994a] hover:bg-orange-50",
  },
  "18+": {
    active: "bg-[#eb5757] border-[#eb5757] text-white",
    inactive: "border-[#eb5757] bg-white text-[#eb5757] hover:bg-red-50",
  },
};

const PLATFORMS = [
  { id: "Semua", label: "Semua" },
  { id: "PC", label: "PC" },
  { id: "Mobile", label: "Mobile" },
  { id: "Nintendo", label: "Nintendo" }, // Sesuai dengan typo di gambar proto ("Nitendo")
  { id: "PlayStation", label: "PlayStation" },
  { id: "Lainnya", label: "Lainnya" },
];

const MODES = [
  { id: "Singleplayer", label: "Single Player" },
  { id: "Multiplayer", label: "Multiplayer" },
  { id: "Online", label: "Online" },
  { id: "Offline", label: "Offline" },
];

const DaftarGame = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [q, setQ] = useState(searchParams.get("q") || "");
  const [rating, setRating] = useState(searchParams.get("rating") || "Semua");
  const [platform, setPlatform] = useState(
    searchParams.get("platform") || "Semua",
  );
  const [genre, setGenre] = useState(searchParams.get("genre") || "Semua");
  const [selectedModes, setSelectedModes] = useState(
    searchParams.getAll("mode") || [],
  );

  const [games, setGames] = useState([]);
  const [meta, setMeta] = useState({
    total: 0,
    page: 1,
    limit: 12,
    total_pages: 1,
  });
  const [genresList, setGenresList] = useState([]); // [{ name, slug }]
  const [popularTags, setPopularTags] = useState([]); // [{ id, name, slug }]
  const [ratingCodes, setRatingCodes] = useState([
    "SU",
    "3+",
    "7+",
    "13+",
    "18+",
  ]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // sinkronisasi input (misal dr page lain)
  useEffect(() => {
    queueMicrotask(() => {
      setQ(searchParams.get("q") || "");
      setPlatform(searchParams.get("platform") || "Semua");
      setRating(searchParams.get("rating") || "Semua");
      setGenre(searchParams.get("genre") || "Semua");
      setSelectedModes(searchParams.getAll("mode") || []);
    });
  }, [searchParams]);

  useEffect(() => {
    const fetchFilterOptions = async () => {
      try {
        const [genresRes, popularRes, ratingsRes] = await Promise.all([
          getGameGenres(),
          getPopularSearches(),
          getRatings(),
        ]);
        setGenresList(genresRes);
        setPopularTags(popularRes);
        setRatingCodes(ratingsRes.map((r) => r.code));
      } catch (err) {
        console.error("Gagal mengambil opsi filter:", err);
      }
    };
    fetchFilterOptions();
  }, []);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await getGamesList({
          q: searchParams.get("q"),
          platform: searchParams.get("platform"),
          rating: searchParams.get("rating"),
          genre: searchParams.get("genre"),
          mode: searchParams.getAll("mode"),
          page: searchParams.get("page") || 1,
          limit: 12,
        });
        setGames(res.data);
        setMeta(res.meta);
      } catch (err) {
        console.error("Gagal mengambil daftar game:", err);
        setError(err.message);
        setGames([]);
      } finally {
        setLoading(false);
      }
    };
    fetchGames();
  }, [searchParams]);

  const handleResetAll = () => {
    setQ("");
    setRating("Semua");
    setPlatform("Semua");
    setGenre("Semua");
    setSelectedModes([]);
    setSearchParams({});
  };

  const handlePopularTagClick = (tagName) => {
    setQ(tagName);
    updateQueryParams({ q: tagName, page: 1 });
  };

  const updateQueryParams = (updatedFields, resetPage = true) => {
    const currentParams = Object.fromEntries(searchParams.entries());
    if (searchParams.getAll("mode").length) {
      currentParams.mode = searchParams.getAll("mode");
    }

    const combined = { ...currentParams, ...updatedFields };
    if (resetPage && !("page" in updatedFields)) {
      combined.page = 1;
    }

    Object.keys(combined).forEach((key) => {
      if (
        !combined[key] ||
        combined[key] === "Semua" ||
        combined[key].length === 0
      ) {
        delete combined[key];
      }
      if (key === "page" && Number(combined[key]) <= 1) {
        delete combined[key];
      }
    });

    setSearchParams(combined);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateQueryParams({ q });
  };

  const handleModeCheckboxChange = (modeId) => {
    let updated;
    if (selectedModes.includes(modeId)) {
      updated = selectedModes.filter((m) => m !== modeId);
    } else {
      updated = [...selectedModes, modeId];
    }
    setSelectedModes(updated);
    updateQueryParams({ mode: updated });
  };

  const goToPage = (targetPage) => {
    updateQueryParams({ page: targetPage }, false);
  };

  const renderPlatformIcon = (id, isSelected) => {
    const iconColor = isSelected ? "text-[#00bd65]" : "text-slate-700";
    switch (id) {
      case "Semua":
        return <Icon name="" className={`w-8 h-8 mb-1 ${iconColor}`} />;
      case "PC":
        return <Icon name="monitor" className={`w-8 h-8 mb-1 ${iconColor}`} />;
      case "Mobile":
        return <Icon name="phone" className={`w-8 h-8 mb-1 ${iconColor}`} />;
      case "Nintendo":
        return <Icon name="switch" className={`w-8 h-8 mb-1 ${iconColor}`} />;
      case "PlayStation":
        return (
          <Icon name="controller" className={`w-8 h-8 mb-1 ${iconColor}`} />
        );
      case "Lainnya":
        return <Icon name="more" className={`w-8 h-8 mb-1 ${iconColor}`} />;
      default:
        return (
          <Icon
            name="more-horizontal"
            className={`w-8 h-8 mb-1 ${iconColor}`}
          />
        );
    }
  };

  return (
    <div className="relative bg-[#fafafa] min-h-screen font-sans text-slate-900 flex flex-col antialiased pb-16">
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none opacity-[0.18]">
        <img
          src={vector1}
          alt="decor"
          className="absolute top-24 -left-6 w-16 md:w-20 object-contain rotate-12"
        />
        <img
          src={vector2}
          alt="decor"
          className="absolute top-[480px] -left-8 w-14 md:w-16 object-contain -rotate-12"
        />
        <img
          src={vector4}
          alt="decor"
          className="absolute top-12 right-6 w-14 md:w-18 object-contain"
        />
        <img
          src={vector5}
          alt="decor"
          className="absolute bottom-[400px] -right-4 w-16 md:w-20 object-contain -rotate-6"
        />
      </div>

      <div className="relative z-10 w-full flex flex-col flex-1">
        <section className="w-full pt-14 pb-8">
          <div className="mx-auto max-w-[1240px] px-6 md:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-[600px]">
              <h1 className="text-[34px] font-extrabold tracking-tight text-slate-900 md:text-[40px]">
                Daftar Rating Game
              </h1>
              <p className="mt-1.5 text-base font-medium leading-relaxed text-slate-600">
                Temukan game berdasarkan rating usia, genre, platform, dan
                kriteria lainnya secara transparan.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 w-full md:w-[460px] md:items-end mb-1">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center bg-white border border-slate-200 shadow-sm rounded-full pl-4 pr-1.5 py-1.5 w-full"
              >
                <Icon
                  name="search"
                  className="w-4 h-4 text-slate-400 shrink-0"
                />
                <input
                  type="text"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Cari game, genre, atau developer..."
                  className="w-full bg-transparent px-3 text-xs font-medium text-slate-700 outline-none placeholder:text-slate-400"
                />
                <button
                  type="submit"
                  className="bg-[#00bd65] hover:bg-green-600 text-white text-xs font-bold px-5 py-1.5 rounded-full transition shadow-sm"
                >
                  Cari
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-1.5 text-[11px] md:justify-end">
                <span className="font-bold text-slate-400">
                  Pencarian Populer:
                </span>
                {popularTags.slice(0, 3).map((tag) => (
                  <button
                    key={tag.slug}
                    onClick={() => handlePopularTagClick(tag.name)}
                    className="px-2.5 py-0.5 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 font-medium transition"
                  >
                    {tag.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1240px] px-6 py-4 md:px-8">
          <div className="grid gap-8 lg:grid-cols-[340px_1fr] items-start w-full">
            <aside className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                <h2 className="text-xl font-bold text-slate-900">Filter</h2>
                <button
                  onClick={handleResetAll}
                  className="text-sm font-semibold text-[#00bd65] hover:text-green-600 transition"
                >
                  Reset Semua
                </button>
              </div>

              <div className="mb-8">
                <label className="block text-base font-bold text-slate-900 mb-3">
                  Rating Usia
                </label>
                <div className="flex flex-wrap gap-2">
                  {["Semua", ...ratingCodes].map((r) => {
                    const isSelected = rating === r;
                    const style =
                      ratingButtonStyles[r] || ratingButtonStyles["Semua"];
                    const currentClass = isSelected
                      ? style.active
                      : style.inactive;

                    return (
                      <button
                        key={r}
                        onClick={() => {
                          setRating(r);
                          updateQueryParams({ rating: r });
                        }}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all duration-150 ${currentClass}`}
                      >
                        {r}
                      </button>
                    );
                  })}
                </div>
              </div>

              <hr className="border-slate-100 mb-6" />

              <div className="mb-8">
                <label className="block text-base font-bold text-slate-900 mb-3">
                  Platform
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {PLATFORMS.map((p) => {
                    const isSelected = platform === p.id;
                    return (
                      <button
                        key={p.id}
                        onClick={() => {
                          setPlatform(p.id);
                          updateQueryParams({ platform: p.id });
                        }}
                        className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all ${
                          isSelected
                            ? "border-[#00bd65] text-[#00bd65] font-bold bg-white"
                            : "border-slate-700 text-slate-700 bg-white hover:bg-slate-50"
                        }`}
                      >
                        {renderPlatformIcon(p.id, isSelected)}

                        <span className="text-[11px] font-bold mt-0.5">
                          {p.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <hr className="border-slate-100 mb-6" />

              <div className="mb-8">
                <label className="block text-base font-bold text-slate-900 mb-3">
                  Genre
                </label>
                <div className="flex flex-wrap gap-2">
                  {genresList.map((g) => {
                    const isSelected = genre === g.slug;
                    return (
                      <button
                        key={g.slug}
                        onClick={() => {
                          setGenre(g.slug);
                          updateQueryParams({ genre: g.slug });
                        }}
                        className={`px-4 py-1.5 rounded-full border text-xs font-bold transition-all ${
                          isSelected
                            ? "bg-[#00bd65] border-[#00bd65] text-white"
                            : "border-[#00bd65] text-slate-500 bg-white hover:bg-green-50/30"
                        }`}
                      >
                        {g.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <hr className="border-slate-100 mb-6" />

              <div>
                <label className="block text-base font-bold text-slate-900 mb-4">
                  Fitur
                </label>
                <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                  {MODES.map((m) => (
                    <label
                      key={m.id}
                      className="flex items-center gap-2.5 cursor-pointer select-none"
                    >
                      <input
                        type="checkbox"
                        checked={selectedModes.includes(m.id)}
                        onChange={() => handleModeCheckboxChange(m.id)}
                        className="w-4 h-4 rounded border-slate-400 text-[#00bd65] focus:ring-0 cursor-pointer accent-[#00bd65]"
                      />
                      <span className="text-sm font-semibold text-slate-600">
                        {m.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </aside>

            <main className="flex flex-col gap-4">
              {loading && (
                <div className="py-16 text-center text-sm font-semibold text-slate-400">
                  Memuat daftar game...
                </div>
              )}

              {!loading && error && (
                <div className="py-16 text-center text-sm font-semibold text-red-500">
                  Gagal memuat data: {error}
                </div>
              )}

              {!loading && !error && games.length === 0 && (
                <div className="py-16 text-center text-sm font-semibold text-slate-400">
                  Tidak ada game yang cocok dengan filter ini.
                </div>
              )}

              {!loading && !error && games.length > 0 && (
                <div className="flex flex-col gap-4">
                  {games.map((game) => {
                    const ratingVector =
                      ratingVectorConfig[game.rating.code] || vector1;

                    return (
                      <Link
                        key={game.id}
                        to={`/games/${game.slug}`}
                        className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-white border border-slate-200/60 rounded-2xl px-6 py-5 gap-4 hover:shadow-md transition duration-200 group"
                      >
                        <div className="flex items-center gap-5 w-full sm:w-auto">
                          <div className="w-24 h-36 md:w-28 md:h-40 rounded-xl overflow-hidden bg-slate-100 shrink-0 relative shadow-inner border border-slate-100">
                            <img
                              src={game.cover_image_url}
                              alt={game.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                            />
                          </div>

                          <div className="flex flex-col">
                            <h3 className="text-base font-black text-slate-900 leading-tight group-hover:text-[#00bd65] transition">
                              {game.name}
                            </h3>
                            <span className="text-xs font-bold text-slate-400 mt-1">
                              {game.developer}
                            </span>

                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {game.genres.map((g, idx) => (
                                <span
                                  key={idx}
                                  className="bg-slate-100 text-slate-500 font-bold px-2.5 py-0.5 rounded text-[10px]"
                                >
                                  {g}
                                </span>
                              ))}
                            </div>

                            <div className="flex items-center gap-2.5 mt-3 text-slate-400">
                              {game.platform.includes("PC") && (
                                <Icon
                                  name="monitor"
                                  className="w-4 h-4 stroke-[2]"
                                />
                              )}
                              {game.platform.includes("Mobile") && (
                                <Icon
                                  name="phone"
                                  className="w-4 h-4 stroke-[2]"
                                />
                              )}
                              {game.platform.includes("PlayStation") && (
                                <Icon
                                  name="controller"
                                  className="w-4 h-4 stroke-[2]"
                                />
                              )}
                              {game.platform.includes("Nintendo") && (
                                <Icon
                                  name="switch"
                                  className="w-4 h-4 stroke-[2]"
                                />
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-8 w-full sm:w-auto border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0">
                          <div className="text-left sm:text-right">
                            <span className="block text-[11px] font-black text-slate-400 uppercase tracking-wider">
                              Tanggal Rilis
                            </span>
                            <span className="text-sm font-black text-slate-600 mt-0.5 block">
                              {game.release_year}
                            </span>
                          </div>

                          <div className="w-16 h-16 md:w-[72px] md:h-[72px] flex items-center justify-center p-1 shrink-0 bg-slate-50/50 rounded-xl border border-slate-100">
                            <img
                              src={ratingVector}
                              alt={`IGRS ${game.rating.code}`}
                              className="w-full h-full object-contain drop-shadow-sm"
                            />
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}

              {!loading && !error && meta.total_pages > 1 && (
                <div className="flex items-center justify-center gap-1 mt-8">
                  <button
                    onClick={() => goToPage(Math.max(1, meta.page - 1))}
                    disabled={meta.page <= 1}
                    className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center bg-white hover:bg-slate-50 text-slate-500 text-xs transition disabled:opacity-40"
                  >
                    <Icon
                      name="chevron-left"
                      className="w-4 h-4 stroke-[2.5]"
                    />
                  </button>

                  {Array.from(
                    { length: meta.total_pages },
                    (_, i) => i + 1,
                  ).map((p) => (
                    <button
                      key={p}
                      onClick={() => goToPage(p)}
                      className={`w-8 h-8 rounded-lg text-xs font-bold flex items-center justify-center transition ${
                        p === meta.page
                          ? "bg-green-50 border border-green-200 text-[#00bd65]"
                          : "text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {p}
                    </button>
                  ))}

                  <button
                    onClick={() =>
                      goToPage(Math.min(meta.total_pages, meta.page + 1))
                    }
                    disabled={meta.page >= meta.total_pages}
                    className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center bg-white hover:bg-slate-50 text-slate-500 text-xs transition disabled:opacity-40"
                  >
                    <Icon
                      name="chevron-right"
                      className="w-4 h-4 stroke-[2.5]"
                    />
                  </button>
                </div>
              )}
            </main>
          </div>
        </section>
      </div>
    </div>
  );
};

export default DaftarGame;
