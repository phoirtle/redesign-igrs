import { useState } from "react";
import Button from "../components/Button";
import Icon from "../components/Icon";

import image3 from "../assets/image-3.png";
import vector1 from "../assets/Vector-1.png";
import vector2 from "../assets/Vector-2.png";
import vector3 from "../assets/Vector-3.png";
import vector4 from "../assets/Vector-4.png";
import vector5 from "../assets/Vector-5.png";

import facebook from "../assets/facebook.png";
import instagram from "../assets/instagram.png";
import youtube from "../assets/youtube.png";
import linkedin from "../assets/linkedin.png";

const KontakKonsultasi = () => {
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    topik: "",
    pesan: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Data Konsultasi lokal:", formData);
    alert("Pesan Anda berhasil dikirim secara lokal (Menunggu integrasi API)!");
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen font-sans text-slate-900 overflow-hidden flex flex-col gap-0 w-full">
      {/* 1. HERO HEADER SECTION - PERSIS SAMA DENGAN PAGES TENTANG */}
      <section className="relative w-full bg-gradient-to-r from-blue-50/60 via-indigo-50/30 to-blue-100/80 overflow-hidden pt-12 pb-12 md:pt-14 md:pb-14">
        <div className="mx-auto h-[120px] max-w-[1240px] px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Teks Utama */}
          <div className="max-w-[550px] text-center md:text-left">
            <h1 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight md:text-4xl">
              Hubungi Kami
            </h1>
            <p className="text-l font-medium leading-relaxed text-slate-500 mt-[15px]">
              Kami siap membantu anda mendapatkan informasi seputar IGRS atau
              konsultasi tambahan sesuai kebutuhan anda.
            </p>
          </div>

          <div className="relative w-64 h-32 flex items-center justify-center rounded-[64%] bg-gradient-to-tr from-blue-50 to-green-50 shadow-inner p-3 shrink-0">
            <div className="absolute -inset-4 md:-inset-6 rounded-full bg-gradient-to-tr from-blue-100/40 to-green-100/30 -z-10 border border-blue-50/50 pointer-events-none" />
            <img
              src={image3}
              alt=""
              className="w-4/5 h-4/5 object-contain z-10"
            />
          </div>
        </div>
      </section>

      <section className="relative w-full overflow-hidden bg-gradient-to-br from-green-50/70 via-blue-50/40 to-indigo-50/60 pt-14 pb-16 my-0 flex-1">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-green-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl pointer-events-none" />
        <img
          src={vector1}
          alt=""
          className="absolute left-6 top-20 w-18 opacity-[30%] -rotate-12 pointer-events-none select-none hidden lg:block"
        />
        <img
          src={vector2}
          alt=""
          className="absolute left-10 bottom-48 w-22 opacity-[30%] -rotate-12 pointer-events-none select-none hidden md:block"
        />
        <img
          src={vector3}
          alt=""
          className="absolute left-[45%] top-4 w-16 opacity-[30%] -rotate-6 pointer-events-none select-none"
        />
        <img
          src={vector4}
          alt=""
          className="absolute right-8 bottom-12 w-18 opacity-[30%] rotate-12 pointer-events-none select-none"
        />
        <img
          src={vector5}
          alt=""
          className="absolute right-14 top-36 w-16 opacity-[30%] -rotate-12 pointer-events-none select-none hidden lg:block"
        />

        <div className="mx-auto max-w-[1240px] px-5 md:px-8 relative z-10 grid md:grid-cols-[1.1fr_1.9fr] gap-8 items-start">
          <div className="h-[610px] bg-white border border-slate-200/80 shadow-sm rounded-2xl p-6 md:p-8 flex flex-col">
            <h2 className="text-xl font-black text-slate-800 mb-6 relative pb-2 after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-10 after:bg-[#00c950] after:rounded-full">
              Kontak Kami
            </h2>

            <div className="flex flex-col gap-5 border-b border-slate-100 pb-6 mb-6">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-500 text-white shadow-sm leading-none">
                  <Icon name="phone" className="h-5 w-5 block shrink-0" />
                </div>
                <div>
                  <h4 className="text-s font-black text-slate-400 uppercase tracking-wider">
                    Telepon
                  </h4>
                  <p className="text-sm font-bold text-slate-800 mt-0.5">
                    +62 23 2344 2222
                  </p>
                  <p className="text-[12px] font-semibold text-slate-400 mt-0.5">
                    Senin - Jumat, 08:00 - 18:00 WIB
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f6c323] text-white shadow-sm leading-none">
                  <Icon name="mail" className="h-5 w-5 block shrink-0" />
                </div>
                <div>
                  <h4 className="text-s font-black text-slate-400 uppercase tracking-wider">
                    Email
                  </h4>
                  <p className="text-sm font-bold text-slate-800 mt-0.5">
                    igrs_info@gmail.com
                  </p>
                  <p className="text-[12px] font-semibold text-slate-400 mt-0.5">
                    Kami akan membalas email Anda segera
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f47b2d] text-white shadow-sm leading-none">
                  <Icon name="location" className="h-5 w-5 block shrink-0" />
                </div>
                <div>
                  <h4 className="text-s font-black text-slate-400 uppercase tracking-wider">
                    Alamat
                  </h4>
                  <p className="text-sm font-bold text-slate-800 mt-0.5 leading-snug">
                    Jl. Jend. Sudirman, Perumahan Petinggi No.6767, Jakarta Raya
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#00bd65] text-white shadow-sm leading-none">
                  <Icon name="chat" className="h-5 w-5 block shrink-0" />
                </div>
                <div>
                  <h4 className="text-s font-black text-slate-400 uppercase tracking-wider">
                    Live Chat
                  </h4>
                  <p className="text-sm font-bold text-slate-800 mt-0.5">
                    Tersedia pada website resmi saat jam operasional
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-s font-black text-slate-700 mb-3">
                Ikuti Kami
              </h4>
              <div className="flex items-center gap-3">
                {[
                  { name: "facebook", src: facebook },
                  { name: "instagram", src: instagram },
                  { name: "youtube", src: youtube },
                  { name: "linkedin", src: linkedin },
                ].map((socmed) => (
                  <a
                    key={socmed.name}
                    href={`https://${socmed.name}.com`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-full bg-slate-100 hover:bg-blue-50 flex items-center justify-center text-slate-600 hover:text-blue-600 transition"
                  >
                    {/* Ganti komponen <Icon> dengan tag <img> biasa */}
                    <img
                      src={socmed.src}
                      alt={socmed.name}
                      className="w-8 h-8 object-contain shrink-0"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 shadow-sm rounded-2xl p-6 md:p-8 flex flex-col">
            <h2 className="text-xl font-black text-slate-800 mb-2 relative pb-2 after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-10 after:bg-[#00c950] after:rounded-full">
              Konsultasikan Kepada Kami
            </h2>
            <p className="text-s font-medium text-slate-400 mb-6">
              Sampaikan pertanyaan atau kebutuhan konsultasi Anda
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-s font-black text-slate-700">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    name="nama"
                    value={formData.nama}
                    onChange={handleChange}
                    placeholder="Masukkan nama Anda"
                    required
                    className="w-full text-s font-medium bg-white border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-[#00c950] transition placeholder:text-slate-300 text-slate-700"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-s font-black text-slate-700">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Masukkan email Anda"
                    required
                    className="w-full text-s font-medium bg-white border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-[#00c950] transition placeholder:text-slate-300 text-slate-700"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-s font-black text-slate-700">
                  Topik
                </label>
                <div className="relative">
                  <select
                    name="topik"
                    value={formData.topik}
                    onChange={handleChange}
                    required
                    className="w-full text-xs font-medium bg-white border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-[#00c950] appearance-none transition text-slate-700"
                  >
                    <option value="" disabled>
                      Pilih topik Anda
                    </option>
                    <option value="Klasifikasi Rating">
                      Klasifikasi Usia / Rating Game
                    </option>
                    <option value="Registrasi Game">
                      Pendaftaran Game Mandiri
                    </option>
                    <option value="Aduan">Pengaduan Konten Game</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                    <svg
                      className="fill-current h-4 w-4"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-s font-black text-slate-700">
                  Pesan
                </label>
                <textarea
                  name="pesan"
                  rows="5"
                  value={formData.pesan}
                  onChange={handleChange}
                  placeholder="Tuliskan pesan atau konsultasi Anda..."
                  required
                  className="w-full text-s font-medium bg-white border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-[#00c950] transition placeholder:text-slate-300 text-slate-700 resize-none"
                />
              </div>

              <div className="flex flex-col items-center gap-3 mt-2">
                <Button
                  type="submit"
                  className="w-full py-2.5 bg-[#7ad091] hover:bg-[#6bc081] text-white rounded-lg text-xs font-bold shadow-sm transition flex items-center justify-center gap-2"
                >
                  <Icon name="send" className="w-3.5 h-3.5 block shrink-0" />
                  Kirim Pesan
                </Button>

                <span className="flex items-center gap-1.5 text-[12px] font-semibold text-slate-400">
                  <Icon
                    name="lock"
                    className="w-3 h-3 text-emerald-500 block shrink-0"
                  />
                  Data yang anda berikan akan kamu jaga kerahasiaannya.
                </span>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default KontakKonsultasi;
