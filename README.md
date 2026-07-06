# Redesign IGRS

Redesign frontend untuk **IGRS (Indonesia Game Rating System)**, dibuat oleh Team 9.

Website ini menampilkan sistem rating game di Indonesia: pencarian dan filter game, detail rating tiap game, berita seputar IGRS, informasi kategori rating, serta halaman kontak/konsultasi.

## Tech Stack

- React 19
- Vite
- Tailwind CSS 4
- React Router DOM 7
- Backend API (Node.js + Prisma, di-hosting di Railway)

## Struktur Folder

```
src/
├── assets/          # gambar, ikon, logo
├── components/      # komponen reusable (Navbar, Footer, GameCard, dst)
├── pages/           # halaman-halaman utama
│   ├── Beranda.jsx
│   ├── DaftarGame.jsx
│   ├── DetailGame.jsx
│   ├── DetailBerita.jsx
│   ├── InfoRating.jsx
│   ├── KontakKonsultasi.jsx
│   └── Tentang.jsx
├── services/
│   └── gameService.js   # semua request ke backend API
├── App.jsx          # routing utama
└── main.jsx         # entry point
```

## Cara Menjalankan Project

1. Install dependencies

   ```bash
   npm install
   ```

2. Buat file `.env` di root project, isi dengan URL backend:

   ```
   VITE_API_URL=https://igrs-redesign-backend-team9.up.railway.app
   ```

3. Jalankan mode development

   ```bash
   npm run dev
   ```

4. Cek kode dengan ESLint sebelum commit/push

   ```bash
   npm run lint
   ```

5. Build untuk production

   ```bash
   npm run build
   ```

## Halaman

- **Beranda** — landing page, statistik, kategori rating, game populer, berita terbaru
- **Daftar Game** — pencarian dan filter game (platform, rating, genre, mode)
- **Detail Game** — informasi lengkap satu game beserta rating dan deskripsi kontennya
- **Info Rating** — penjelasan tiap kategori rating IGRS
- **Detail Berita** — isi lengkap satu berita beserta berita terkait
- **Kontak/Konsultasi** — form untuk menghubungi tim IGRS

## Status

- Sebagian besar halaman sudah terhubung ke backend API asli (bukan data dummy)
- Form di halaman Kontak/Konsultasi belum terhubung ke API, saat ini hanya menyimpan data secara lokal

## Tim

Team 9 — Redesign IGRS