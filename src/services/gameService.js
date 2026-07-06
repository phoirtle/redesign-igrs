const BASE_URL = `${import.meta.env.VITE_API_URL}/api`;

async function apiFetch(path, options) {
  const response = await fetch(`${BASE_URL}${path}`, options);
  if (response.status === 404) {
    throw new Error("NOT_FOUND");
  }
  if (!response.ok) {
    throw new Error(`Request ke ${path} gagal (status ${response.status})`);
  }
  return response.json();
}

function buildQuery(params = {}) {
  const cleaned = Object.fromEntries(
    Object.entries(params).filter(
      ([, v]) => v !== undefined && v !== null && v !== ""
    )
  );
  const searchParams = new URLSearchParams();
  Object.entries(cleaned).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((v) => searchParams.append(key, v));
    } else {
      searchParams.append(key, value);
    }
  });
  const query = searchParams.toString();
  return query ? `?${query}` : "";
}

// GET /stats/dashboard
// {games_total, publishers_total, users_total, rating_distribution}
export const getDashboardStats = () => apiFetch("/stats/dashboard");

// GET /games/popular-search
// [{ id, name, slug }]  (pill tag "Pencarian Populer")
export const getPopularSearches = () => apiFetch("/games/popular-search");

// GET /games/search?q=
// [{ name, slug, cover_image_url }] max 8 item (autocomplete search bar)
export const searchGames = (q) => apiFetch(`/games/search${buildQuery({ q })}`);

// GET /games/genres
// [{ name, slug }]
export const getGameGenres = () => apiFetch("/games/genres");

// GET /games?q=&platform=&rating=&genre=&mode=&sort=&page=&limit=
// { data: [...cards], meta: { total, page, limit, total_pages } }
export const getGamesList = (params = {}) =>
  apiFetch(`/games${buildQuery(params)}`);

// GET /games/{slug}
// detail lengkap 1 game (description, trailer, content_descriptors, dst)
// throw error("NOT_FOUND") kalo slug ga ditemukan, jadi halaman 404
export const getGameDetail = (slug) => apiFetch(`/games/${slug}`);

// GET /ratings
// [{ id, code, label, short_description, badge_image_url, color, highlights: [...] }]
// difetchnya sekali, dipake di: flip card homepage, halaman info rating, filter rating di daftar game
export const getRatings = () => apiFetch("/ratings");

// GET /news?limit=&page=&type=&exclude=
// { data: [...preview], meta: { total, page, limit, total_pages } }
export const getNewsList = (params = {}) =>
  apiFetch(`/news${buildQuery(params)}`);

// GET /news/{slug}
// detail lengkap 1 berita (content, thumbnail_caption, dst)
// throw error("NOT_FOUND") kalo slug ga ditemukan, muncul jadi halaman 404
export const getNewsDetail = (slug) => apiFetch(`/news/${slug}`);

// (reuse GET /news?limit=&exclude=)
export const getRelatedNews = (slug, limit = 3) =>
  getNewsList({ limit, exclude: slug });