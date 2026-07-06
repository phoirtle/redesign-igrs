import { Link } from "react-router-dom"; 

const NewsCard = ({ date, title, excerpt, image, category = "", slug }) => {
  const isArtikel = category?.toLowerCase() === "artikel";

  return (
    <div className="flex flex-col rounded-xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-md transition duration-300">
      {/* thumbnail berita */}
      <div className="relative h-58 w-full overflow-hidden bg-slate-100">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover hover:scale-105 transition duration-500"
        />
      </div>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-2.5 mb-3">
          <span
            className={`px-3 py-1 text-[11px] font-semibold rounded-full text-white tracking-wide uppercase shadow-sm ${
              isArtikel
                ? "bg-cyan-500" // artikel
                : "bg-[#00bd65]" // pengumuman
            }`}
          >
            {category}
          </span>

          {/* titik */}
          <span className="w-1 h-1 rounded-full bg-slate-300" />

          {/* tanggal */}
          <span className="text-[11px] font-semibold text-slate-400 tracking-wide">
            {date}
          </span>
        </div>

        {/* title berita */}
        <h3 className="text-s font-black text-slate-800 leading-snug line-clamp-2 mb-1">
          {title}
        </h3>

        {/* ringkasan */}
        <p className="text-s font-medium leading-normal text-slate-500 line-clamp-3 mb-5 flex-1">
          {excerpt}
        </p>

        <div className="pt-2 border-t border-slate-100 mt-auto">
          <Link
            to={`/news/${slug}`}
            className="inline-flex items-center gap-1.5 text-s font-semibold text-[#00bd65] hover:text-green-600 transition"
          >
            Lihat Selengkapnya{" "}
            <span className="text-sm font-normal"></span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;