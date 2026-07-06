import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';

const Navbar = () => {
  const location = useLocation();
  const isBeranda = location.pathname === '/';

  return (
    <nav 
      className={`w-full px-6 py-5 text-white md:px-[52px] z-50 transition-all duration-300 ${
        isBeranda || location.pathname.startsWith('/games/')
          ? 'absolute left-0 top-0 bg-transparent'
          : 'relative bg-[#005291] shadow-md'       
      }`}
    >
      <div className="flex w-full items-center">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="IGRS Logo" className="h-10 object-contain md:h-11" />
        </Link>

        <div className="ml-auto hidden items-center gap-8 text-base font-semibold md:flex">
          <Link 
            to="/" 
            className={`pb-1 border-b-4 transition-all duration-200 ${
              location.pathname === '/' 
                ? 'border-[#00c950] text-white opacity-100' 
                : 'border-transparent text-white/90 opacity-90 hover:opacity-100 hover:border-white/30'
            }`}
          >
            Beranda
          </Link>

          <Link 
            to="/tentang" 
            className={`pb-1 border-b-4 transition-all duration-200 ${
              location.pathname === '/tentang' 
                ? 'border-[#00c950] text-white opacity-100' 
                : 'border-transparent text-white/90 opacity-90 hover:opacity-100 hover:border-white/30'
            }`}
          >
            Tentang
          </Link>

          <a 
            href="/info-rating" 
            className={`pb-1 border-b-4 transition-all duration-200 ${
              location.pathname === '/info-rating' 
                ? 'border-[#00c950] text-white opacity-100' 
                : 'border-transparent text-white/90 opacity-90 hover:opacity-100 hover:border-white/30'
            }`}
          >
            Info Rating
          </a>

          <a 
            href="/kontak" 
            className={`pb-1 border-b-4 transition-all duration-200 ${
              location.pathname === '/kontak' 
                ? 'border-[#00c950] text-white opacity-100' 
                : 'border-transparent text-white/90 opacity-90 hover:opacity-100 hover:border-white/30'
            }`}
          >
            Kontak dan Konsultasi
          </a>

        </div>

        <button className="ml-8 hidden items-center gap-2 rounded-full border border-white/25 bg-white/20 px-4 py-2 text-sm font-bold backdrop-blur transition hover:bg-white/25 md:flex">
          <svg className="h-3.5 w-3.5 opacity-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1 12a15 15 0 0 1-5-6m8 0a15 15 0 0 1-3 4m2 4 4-9 4 9m-1.2-3h-5.6" />
          </svg>
          ID
          <svg className="h-3 w-3 opacity-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m6 9 6 6" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;