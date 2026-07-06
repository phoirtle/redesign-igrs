import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Button from "../components/Button";
import NewsCard from "../components/NewsCard";
import { getNewsDetail, getRelatedNews } from "../services/gameService";

import image1 from "../assets/image-1.png";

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

const DetailBerita = () => {
  const { slug } = useParams();
  const [newsDetail, setNewsDetail] = useState(null);
  const [sidebarNews, setSidebarNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNewsData = async () => {
      setLoading(true);
      setNotFound(false);
      setError(null);
      try {
        const [detail, related] = await Promise.all([
          getNewsDetail(slug),
          getRelatedNews(slug, 3),
        ]);
        setNewsDetail(detail);
        setSidebarNews(related.data ?? related);
      } catch (err) {
        if (err.message === "NOT_FOUND") {
          setNotFound(true);
        } else {
          console.error("Gagal memuat data berita:", err);
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchNewsData();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f6fff6] font-bold text-color-primary-green">
        Memuat konten berita...
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#f6fff6]">
        <p className="text-lg font-bold text-slate-700">Berita tidak ditemukan</p>
        <Link to="/" className="text-sm font-semibold text-[#00bd65] hover:text-green-600">
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  if (error || !newsDetail) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#f6fff6]">
        <p className="text-lg font-bold text-red-500">Gagal memuat data: {error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f8fff2_0%,#eaffef_100%)] font-sans text-slate-900 pt-10 pb-16">
      <div className="mx-auto max-w-[1240px] px-6 md:px-[52px] lg:px-[72px]">
        <div className="grid gap-8 lg:grid-cols-[1.9fr_1fr] items-start">
          <article className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm md:p-9">
            <h1 className="text-3xl font-black leading-tight md:text-4xl">
              {newsDetail.title}
            </h1>

            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-400">
              <span>Dipublikasi resmi Indonesia Game Rating System</span>
              <span>•</span>
              <span>{formatNewsDate(newsDetail.published_at)}</span>
            </div>

            <div className="mt-6 overflow-hidden rounded-xl">
              <img
                src={newsDetail.thumbnail_url}
                alt={newsDetail.title}
                className="w-full max-h-[420px] object-cover"
              />
            </div>

            <p className="mt-2 text-left text-xs italic text-slate-400">
              {newsDetail.thumbnail_caption}
            </p>

            <hr className="my-6 border-slate-200" />

            <div
              className="prose prose-slate max-w-none text-sm font-medium leading-relaxed text-slate-700"
              dangerouslySetInnerHTML={{ __html: newsDetail.content }}
            />
          </article>

          <aside className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-black text-slate-800 mb-6">
              Berita Lainnya
            </h2>

            <div className="flex flex-col gap-6">
              {sidebarNews.map((item) => (
                <Link
                  key={item.id}
                  to={`/news/${item.slug}`}
                  className="block group"
                >
                  <NewsCard
                    id={item.id} 
                    slug={item.slug}
                    date={formatNewsDate(item.published_at)}
                    category={item.type}
                    title={item.title}
                    excerpt={item.excerpt}
                    image={item.thumbnail_url}
                  />
                </Link>
              ))}
            </div>

            <Link to="/news" className="block mt-6">
              <button className="w-full flex items-center justify-center gap-2 rounded-full bg-[#00bd65] py-3 text-sm font-bold text-white shadow-md hover:bg-[#00ab44] transition-all">
                Cek Berita Lainnya
              </button>
            </Link>
          </aside>
        </div>

        <section className="mt-16">
          <h2 className="text-3xl font-bold tracking-wider mb-4">
            Daftarkan Gim Kamu!
          </h2>
          <div className="relative min-h-[220px] sm:min-h-[260px] flex items-center overflow-hidden rounded-2xl bg-[linear-gradient(100deg,#1eea43_0%,#00bd65_60%,#00ab44_100%)] p-8 text-white shadow-[0_15px_35px_rgba(0,189,101,0.15)] md:p-12">
            <img
              src={image1}
              alt=""
              className="absolute bottom-0 right-0 h-full w-[38%] object-cover object-bottom pointer-events-none hidden sm:block"
            />
            <div className="absolute right-[27%] top-0 hidden h-full w-32 bg-gradient-to-r from-[#00bd65] to-transparent z-10 md:block" />

            <div className="relative z-10 max-w-[580px] my-auto">
              <h2 className="text-3xl font-semibold leading-tight md:text-4xl md:leading-[1.15]">
                Ketahui Ratingnya, Bermain Gim menjadi lebih aman sesuai usia!
              </h2>
              <Button
                variant="secondary"
                className="mt-6 px-7 py-3 text-sm font-bold text-[#00bd65] shadow-md hover:bg-gray-50 flex items-center gap-2 rounded-full"
              >
                Daftarkan Gim Mandiri
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default DetailBerita;