import { Link } from "react-router-dom";
import logoIgrs from "../assets/logo.png";
import logoKomdigi from "../assets/logo-komdigi.png"; 
import logoBsre from "../assets/logo-bsre.png";
import logoEmail from "../assets/email.png"; 
import logoShare from "../assets/share.png";

const PixelBlocks = ({ side = "right" }) => (
  <div
    className={`absolute ${side === "right" ? "right-0 top-0" : "bottom-0 left-0"} opacity-35`}
  >
    <div className="grid grid-cols-4 gap-2 text-sky-200/50">
      {Array.from({ length: 12 }).map((_, index) => (
        <span
          key={index}
          className={`${[1, 4, 6, 9, 10].includes(index) ? "opacity-100" : "opacity-0"} block h-5 w-5 rounded-sm bg-current md:h-7 md:w-7`}
        />
      ))}
    </div>
  </div>
);

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#004b87] px-6 py-14 text-white md:px-12 lg:px-20">
      <PixelBlocks side="left" />
      <PixelBlocks side="right" />

      {/* grid utama */}
      <div className="relative z-10 mx-auto grid max-w-[1240px] gap-10 md:grid-cols-[2fr_1fr_1fr] lg:gap-16">
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3.5">
              <img
                src={logoKomdigi}
                alt="Komdigi"
                className="h-9 object-contain"
              />

              {/* garis tipis */}
              <div className="h-7 w-[1.5px] bg-white/40" />

              {/* logo IGRS */}
              <img
                src={logoIgrs}
                alt="IGRS"
                className="h-8 object-contain"
              />
            </div>

            <h3 className="mt-6 text-xl font-bold tracking-wide">
              Indonesia Game Rating System
            </h3>
            <p className="mt-3 max-w-[420px] text-sm font-medium leading-relaxed text-white/90">
              Sistem klasifikasi permainan interaktif elektronik berdasarkan
              kategori konten dan kelompok usia pengguna di Indonesia.
            </p>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <span className="text-sm font-medium text-white/90">
              Didukung oleh:
            </span>
            <img
              src={logoBsre}
              alt="BSRE"
              className="h-9 object-contain"
            />
          </div>
        </div>

        <div className="md:pt-4">
          <h4 className="text-base font-bold tracking-wide">Tautan Cepat</h4>
          <ul className="mt-5 space-y-3.5 text-sm font-medium text-white/90">
            <li>
              <Link to="/" className="hover:underline transition">
                Beranda
              </Link>
            </li>
            <li>
              <Link to="/tentang" className="hover:underline transition">
                Tentang Kami
              </Link>
            </li>
            <li>
              <Link to="/info-rating" className="hover:underline transition">
                Informasi Rating
              </Link>
            </li>
            <li>
              <Link to="/games" className="hover:underline transition">
                Daftar Game
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col justify-between md:pt-4">
          <div>
            <h4 className="text-base font-bold tracking-wide">Dukungan</h4>
            <ul className="mt-5 space-y-3.5 text-sm font-medium text-white/90">
              <li>
                <Link
                  to="/kebijakan-privasi"
                  className="hover:underline transition"
                >
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link
                  to="/syarat-ketentuan"
                  className="hover:underline transition"
                >
                  Syarat & Ketentuan
                </Link>
              </li>
              <li>
                <Link to="/kontak" className="hover:underline transition">
                  Kontak Kami
                </Link>
              </li>
            </ul>
          </div>

          <div className="mt-8 flex gap-3">
            <button className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#004b87] shadow-sm hover:bg-slate-100 transition">
              <img src={logoShare} className="h-9 w-9" />
            </button>
            <button className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#004b87] shadow-sm hover:bg-slate-100 transition">
              <img src={logoEmail} className="h-9 w-9" />
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-12 max-w-[1240px] border-t border-white/20 pt-6 text-xs font-medium text-white/90 tracking-wide">
        &copy; 2026 Indonesia Game Rating System (IGRS) | Kementerian Komunikasi
        dan Digital RI
      </div>
    </footer>
  );
};

export default Footer;
