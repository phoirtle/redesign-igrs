import { Link } from "react-router-dom";
import logo3D from "../assets/logo-polosan.png";
import image2 from "../assets/image-2.png";

import vector1 from "../assets/Vector-1.png";
import vector2 from "../assets/Vector-2.png";
import vector3 from "../assets/Vector-3.png";
import vector4 from "../assets/Vector-4.png";
import vector5 from "../assets/Vector-5.png";

const Tentang = () => {
  return (
    <div className="bg-[#f8fafc] min-h-screen font-sans text-slate-900 overflow-hidden flex flex-col gap-0">
      <section className="relative w-full bg-gradient-to-r from-blue-50/60 via-indigo-50/30 to-blue-100/80 overflow-hidden pt-12 pb-12 md:pt-14 md:pb-14">
        <div className="mx-auto h-[120px] max-w-[1240px] px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-[550px] text-center md:text-left">
            <h1 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight md:text-4xl">
              Tentang IGRS
            </h1>
            <p className="text-l text-slate-500 font-medium leading-relaxed mt-[15px]">
              Kami siap membantu anda mendapatkan informasi seputar IGRS atau
              konsultasi tambahan sesuai kebutuhan anda.
            </p>
          </div>

          <div className="relative w-64 h-32 flex items-center justify-center rounded-[64%] bg-gradient-to-tr from-blue-50 to-green-50 shadow-inner p-3 shrink-0">
            <div className="absolute -inset-4 md:-inset-6 rounded-full bg-gradient-to-tr from-blue-100/40 to-green-100/30 -z-10 border border-blue-50/50 pointer-events-none" />
            <img
              src={logo3D}
              alt="IGRS 3D Logo"
              className="w-4/5 h-4/5 object-contain z-10"
            />
          </div>
        </div>
      </section>

      <section className="relative w-full overflow-hidden bg-gradient-to-br from-green-50/70 via-blue-50/40 to-indigo-50/60 pt-14 pb-16 my-0">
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
        {/* ========================================================================= */}

        <div className="mx-auto max-w-[1240px] px-5 md:px-8 relative z-10">
          <div className="bg-white border border-slate-200/80 rounded-2xl p-8 md:p-12 shadow-sm">
            <h2 className="text-xl font-black text-slate-800 uppercase tracking-wider mb-2">
              Tentang Kami IGRS
            </h2>
            <h3 className="text-2xl font-semibold text-slate-900 mb-2">
              Indonesia Game Rating System
            </h3>

            <div className="space-y-5 text-sm font-medium text-slate-600 leading-relaxed text-justify">
              <p>
                <span className="italic font-semibold text-slate-800">
                  Indonesia Game Rating System (IGRS)
                </span>{" "}
                adalah layanan publik yang diselenggarakan oleh Kementerian
                Komunikasi dan Digital (Komdigi) sebagai bentuk komitmen
                pemerintah dalam rangka mewujudkan penyelenggaraan sistem dan
                transaksi elektronik khususnya Gim yang aman, andal, dan
                bertanggung jawab. Adapun klasifikasi Gim dilakukan sesuai
                Peraturan Menteri Komunikasi dan Informatika Nomor 2 Tahun 2024
                tentang Klasifikasi Gim. Layanan ini bertujuan untuk memberikan
                klasifikasi usia dan konten dalam Gim yang beredar di Indonesia,
                dengan memperhatikan norma sosial, budaya bangsa, serta
                kesesuaian dengan peraturan perundang-undangan. Melalui sistem
                klasifikasi yang transparan dan akuntabel, IGRS hadir sebagai
                upaya strategis negara dalam menyeimbangkan antara perkembangan
                industri kreatif digital dan kebutuhan perlindungan publik dari
                potensi dampak negatif konten gim.
              </p>
              <p>
                Dalam pelaksanaannya, IGRS memberikan kemudahan bagi penerbit
                gim untuk mendaftarkan dan mengklasifikasikan produknya sesuai
                kategori usia yang berlaku, serta memfasilitasi aduan serta
                konsultasi masyarakat terkait klasifikasi Gim dan pemanfaatannya
                secara luas di masyarakat. Layanan ini tidak hanya memperkuat
                pelindungan konsumen, tetapi juga mendukung pertumbuhan industri
                Gim nasional yang berkelanjutan serta memperkuat reputasi
                Indonesia sebagai negara yang peduli terhadap regulasi konten
                digital. Proses bisnis utama IGRS meliputi pembuatan akun
                klasifikasi, verifikasi, pengujian kesesuaian, penanganan
                pengaduan, dan konsultasi Gim.
              </p>
              <p>
                Indonesia Game Rating System (IGRS) menerapkan proses
                klasifikasi Gim yang bertujuan untuk menentukan rating usia yang
                tepat bagi setiap Gim yang akan dirilis di Indonesia. Proses ini
                dirancang untuk memastikan bahwa setiap Gim yang tersedia sesuai
                dengan usia dan nilai budaya masyarakat Indonesia, serta
                memberikan panduan yang jelas bagi pengguna, terutama orang tua,
                dalam memilih Gim yang aman untuk dimainkan oleh anak-anak.
              </p>
              <p>
                Proses Klasifikasi Gim IGRS dilakukan dengan mudah melalui
                sistem daring yang dapat diakses oleh pengembang atau penerbit
                Gim. Pengembang atau penerbit Gim cukup mengisi formulir
                deskripsi Gim, mengunggah cuplikan Gim (konten dan simulasi
                permainan), dan menjawab kuesioner klasifikasi Gim.
              </p>
            </div>
          </div>

          <div className="mt-[70px] relative overflow-visible bg-gradient-to-r from-blue-50 via-indigo-50/30 to-blue-50/60 border border-blue-100 rounded-2xl p-8 md:py-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="flex flex-col sm:flex-row items-center gap-6 max-w-[750px] md:pl-44 relative w-full">
              <div className="absolute -left-6 md:-left-4 z-10 w-44 md:w-56 shrink-0">
                <img
                  src={image2}
                  alt="Puzzle Icon"
                  className="w-full h-auto object-contain drop-shadow-md"
                />
              </div>

              <div className="text-center sm:text-left ml-9 mt-36 sm:mt-0">
                <h4 className="text-xl font-bold text-slate-800 leading-tight mb-2">
                  Bersama Membangun Ekosistem Game yang Sehat
                </h4>
                <p className="text-sm font-medium text-slate-500 leading-relaxed">
                  Kami siap membantu anda mendapatkan informasi seputar IGRS atau
                  konsultasi tambahan sesuai kebutuhan anda.
                </p>
              </div>
            </div>

            {/* Sisi Kanan: Tombol */}
            <Link to="/kontak" className="w-full md:w-auto shrink-0 z-20">
              <button className="w-full md:w-auto px-7 py-3 text-sm font-bold text-white bg-[#004e92] hover:bg-[#00396c] rounded-full flex items-center justify-center gap-2 transition shadow-sm">
                Hubungi Kami ➝
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tentang;