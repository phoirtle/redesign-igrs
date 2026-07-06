import { useState, useEffect } from "react";
import Icon from "../components/Icon";
import { getRatings } from "../services/gameService";

import vector1 from "../assets/Vector-1.png"; 
import vector2 from "../assets/Vector-2.png"; 
import vector3 from "../assets/Vector-3.png"; 
import vector4 from "../assets/Vector-4.png"; 
import vector5 from "../assets/Vector-5.png"; 

const localAssetConfig = {
  SU: vector1,
  "3+": vector2,
  "7+": vector3,
  "13+": vector4,
  "18+": vector5,
};

const cardBackgroundStyles = {
  SU: "bg-[#e8fbf0] border-[#bbf7d0]", 
  "3+": "bg-[#e0f2fe] border-[#bae6fd]",
  "7+": "bg-[#ecfccb] border-[#d9f99d]",
  "13+": "bg-[#ffedd5] border-[#fed7aa]",
  "18+": "bg-[#fee2e2] border-[#fecaca]", 
};

const ratingAccentStyles = {
  SU: {
    button: "bg-[#00c853] hover:bg-[#4ade80] text-white",
    dropdownActive: "text-green-700 bg-green-50",
    iconBg: "bg-green-50",
    iconText: "text-green-600",
  },
  "3+": {
    button: "bg-[#2f80ed] hover:bg-[#60a5fa] text-white",
    dropdownActive: "text-blue-700 bg-blue-50",
    iconBg: "bg-blue-50",
    iconText: "text-blue-600",
  },
  "7+": {
    button: "bg-[#84cc16] hover:bg-[#a3e635] text-white",
    dropdownActive: "text-lime-700 bg-lime-50",
    iconBg: "bg-lime-50",
    iconText: "text-lime-600",
  },
  "13+": {
    button: "bg-[#f2994a] hover:bg-[#f7b273] text-white",
    dropdownActive: "text-orange-700 bg-orange-50",
    iconBg: "bg-orange-50",
    iconText: "text-orange-600",
  },
  "18+": {
    button: "bg-[#eb5757] hover:bg-[#f08080] text-white",
    dropdownActive: "text-red-700 bg-red-50",
    iconBg: "bg-red-50",
    iconText: "text-red-600",
  },
};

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

const InfoRating = () => {
  const [ratingData, setRatingData] = useState([]);
  const [selectedRatingCode, setSelectedRatingCode] = useState("SU");
  const [activeCategory, setActiveCategory] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRatings = async () => {
      setLoading(true);
      setError(null);
      try {
        const responseData = await getRatings();
        setRatingData(responseData);
        if (responseData.length > 0) {
          setSelectedRatingCode(responseData[0].code);
        }
      } catch (err) {
        console.error("Gagal memuat data rating:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRatings();
  }, []);

  const currentRating = ratingData.find((r) => r.code === selectedRatingCode);
  const currentVectorAsset = localAssetConfig[selectedRatingCode];
  const accent = ratingAccentStyles[selectedRatingCode] || ratingAccentStyles.SU;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f6fff6] font-bold text-color-primary-green">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f6fff6] font-bold text-red-500">
        Gagal memuat data: {error}
      </div>
    );
  }

  return (
    <div className="relative bg-gradient-to-tr from-[#edf8ff] via-[#ffffff] to-[#eefcf2] min-h-screen font-sans text-slate-900 flex flex-col antialiased pb-16">
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none opacity-[0.22]">
        <img
          src={vector1}
          alt="decor"
          className="absolute top-24 -left-6 w-16 md:w-20 object-contain rotate-12 opacity-[80%]"
        />
        <img
          src={vector2}
          alt="decor"
          className="absolute top-[480px] -left-8 w-14 md:w-16 object-contain -rotate-12 opacity-[80%]"
        />
        <img
          src={vector3}
          alt="decor"
          className="absolute top-[220px] left-[45%] w-14 md:w-16 object-contain opacity-[80%]"
        />
        <img
          src={vector4}
          alt="decor"
          className="absolute top-12 right-6 w-14 md:w-18 object-contain opacity-[80%]"
        />
        <img
          src={vector5}
          alt="decor"
          className="absolute bottom-[400px] -right-4 w-16 md:w-20 object-contain -rotate-6 opacity-[80%]"
        />
        <img
          src={vector1}
          alt="decor"
          className="absolute bottom-20 left-10 w-16 object-contain opacity-[80%]"
        />
      </div>

      <div className="relative z-10 w-full flex flex-col flex-1">
        <section className="w-full pt-14 pb-8">
          <div className="mx-auto max-w-[1240px] px-6 md:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-[600px]">
              <h1 className="text-[34px] font-extrabold tracking-tight text-slate-900 md:text-[40px]">
                Informasi Rating
              </h1>
              <p className="mt-1.5 text-l font-medium leading-relaxed text-slate-600">
                Rating membantu melindungi pemain, terutama anak-anak dan
                remaja.
              </p>
            </div>

            <div className="relative shrink-0 mb-1 z-40">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`flex items-center justify-between w-44 font-bold px-4 py-2 rounded-xl text-xs transition-all shadow-sm ${accent.button}`}
              >
                <span className="tracking-wide font-semibold">
                  Rating {selectedRatingCode}
                </span>
                <svg
                  className={`h-4 w-4 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="m6 9 6 6 6-6"
                  />
                </svg>
              </button>

              {dropdownOpen && (
                <div className="font-semibold absolute right-0 mt-2 w-44 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-50">
                  {ratingData.map((r) => (
                    <button
                      key={r.code}
                      onClick={() => {
                        setSelectedRatingCode(r.code);
                        setDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-xs font-bold transition-colors ${
                        selectedRatingCode === r.code
                          ? (ratingAccentStyles[r.code] || ratingAccentStyles.SU).dropdownActive
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      Rating {r.code}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {currentRating && (
          <section className="mx-auto w-full max-w-[1240px] px-6 py-8 md:px-8 grid md:grid-cols-[1fr_2fr] gap-10 lg:gap-14 items-start mb-[-65px]">
            <div
              className={`border rounded-[24px] p-8 flex flex-col items-center justify-center text-center shadow-sm min-h-[400px] transition-all duration-300 ${cardBackgroundStyles[selectedRatingCode] || "bg-white border-slate-200"}`}
            >
              {currentVectorAsset && (
                <img
                  src={currentVectorAsset}
                  alt={`Logo IGRS ${selectedRatingCode}`}
                  className="h-30 w-30 object-contain"
                />
              )}

              <strong className="block mt-6 text-xl font-bold text-slate-800 tracking-tight">
                {currentRating.label}
              </strong>
              <p className="mt-2 text-l font-medium max-w-[220px] leading-relaxed">
                {currentRating.short_description}
              </p>
            </div>

            <div className="flex flex-col gap-4 h-full justify-center">
              <h2 className="text-2xl font-bold tracking-tight">
                Tentang Rating IGRS
              </h2>
              <p className="text-l font-medium leading-relaxed max-w-[620px] mb-1 text-slate-600">
                Sistem klasifikasi permainan interaktif elektronik berdasarkan
                kategori konten dan kelompok usia pengguna di Indonesia.
              </p>

              <div className="flex flex-col gap-3">
                {currentRating.highlights
                  ?.sort((a, b) => a.order - b.order)
                  .map((hl, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-4 border border-slate-100 bg-white rounded-xl p-4 shadow-sm"
                    >
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${accent.iconBg} ${accent.iconText}`}
                      >
                        <Icon
                          name={
                            hl.icon === "users"
                              ? "people"
                              : hl.icon === "file-text"
                                ? "info"
                                : "shield"
                          }
                          className="h-7 w-7"
                        />
                      </div>
                      <div>
                        <h4 className="text-l font-semibold tracking-tight">
                          {hl.title}
                        </h4>
                        <p className="mt-0.5 text-[12px] font-medium leading-normal text-slate-600">
                          {hl.description}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </section>
        )}

        <section className="mx-auto w-full max-w-[1240px] px-6 py-10 md:px-8">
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

        <section className="mx-auto w-full max-w-[1240px] px-6 py-8 md:px-8">
          <div className="mb-6">
            <h2 className="text-2xl font-extrabold tracking-tight">
              Kategori Konten
            </h2>
            <p className="mt-1 max-w-[680px] text-l font-medium leading-relaxed text-slate-600">
              Berdasarkan Peraturan Menteri Komunikasi dan Informatika Nomor 2
              Tahun 2024, terdapat delapan kategori konten, yaitu:
            </p>
          </div>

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
        </section>
      </div>
    </div>
  );
};

export default InfoRating;