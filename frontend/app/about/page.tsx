// app/about/page.tsx
"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";

// ========== HOOK SCROLL REVEAL ==========
const useScrollReveal = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
};

const RevealSection = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const { ref, isVisible } = useScrollReveal();
  return (
    <div
      ref={ref as any}
      className={`transition-all duration-500 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default function AboutPage() {
  return (
    <main className="bg-white overflow-hidden font-sans">
      {/* Hero Section dengan foto makanan cepat saji modern */}
      <section className="relative w-full bg-cyan-900 py-20 md:py-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80')",
          }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-6 text-center text-white">
          <div className="inline-block px-4 py-1 rounded-full bg-cyan-500/20 backdrop-blur-sm text-cyan-100 text-sm font-semibold tracking-wide mb-6 border border-cyan-400/40">
            ⚡ Sejak 2024
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">Tentang <span className="text-cyan-300">CyanBites</span></h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-cyan-100">
            Rasa premium, bahan segar, dan layanan cepat. Dari dapur kami ke meja Anda.
          </p>
        </div>
      </section>

      {/* Konten Utama: Filosofi & Cerita Brand */}
      <RevealSection>
        <section className="w-full py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="text-cyan-600 font-semibold tracking-wide uppercase text-sm">Filosofi Kami</span>
              <h2 className="text-4xl md:text-5xl font-bold text-cyan-900 mt-2">Cepat, Segar, Berkelas</h2>
              <div className="w-20 h-0.5 bg-cyan-500 mx-auto mt-4 rounded-full"></div>
            </div>
            <div className="prose prose-lg text-gray-700 mx-auto text-justify leading-relaxed space-y-6">
              <p className="text-xl text-cyan-800 font-semibold">
                Bukan sekadar makanan cepat saji. Ini pengalaman rasa yang dirancang untuk gaya hidup modern tanpa mengorbankan kualitas.
              </p>
              <p>
                CyanBites lahir dari kecintaan pada kuliner yang lezat, cepat, dan menyehatkan. Kami percaya bahwa makanan cepat saji tidak harus identik dengan bahan rendah kualitas. Setiap menu kami dibuat dari bahan-bahan segar, dipilih langsung dari petani dan peternak lokal terpercaya.
              </p>
              <p>
                Didirikan pada tahun 2024, CyanBites telah menjadi favorit di kalangan pekerja kantoran, mahasiswa, dan keluarga yang menginginkan makanan enak tanpa antre panjang. Dengan konsep "Fast & Fresh", kami siap menyajikan hidangan dalam waktu kurang dari 15 menit tanpa mengurangi cita rasa.
              </p>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* Visi & Misi dengan Card Interaktif */}
      <RevealSection>
        <section className="w-full py-20 bg-cyan-50/30">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="text-cyan-600 font-semibold tracking-wide uppercase text-sm">Arahan Kami</span>
              <h2 className="text-4xl md:text-5xl font-bold text-cyan-900 mt-2">Visi & Misi</h2>
              <div className="w-20 h-0.5 bg-cyan-500 mx-auto mt-4 rounded-full"></div>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-8 border border-cyan-100 hover:-translate-y-2 group">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3L6 6M9 12L6 9M18 6L15 9M21 21L18 18M12 9V6M9 12H6M18 12H15M12 18V15M12 12L9 15M12 12L15 9M12 12L12 15M12 12L15 15" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-cyan-900 mb-3">Visi</h3>
                <p className="text-gray-600 leading-relaxed">
                  Menjadi jaringan restoran cepat saji premium terbesar di Indonesia yang dikenal dengan kecepatan layanan, kualitas rasa, dan kepedulian terhadap bahan baku lokal yang berkelanjutan.
                </p>
              </div>
              <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-8 border border-cyan-100 hover:-translate-y-2 group">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-cyan-900 mb-3">Misi</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Menyajikan menu dengan waktu tunggu maksimal 15 menit tanpa mengurangi kualitas.</li>
                  <li>Bermitra dengan petani lokal untuk bahan baku segar setiap hari.</li>
                  <li>Mengembangkan menu inovatif yang menggabungkan cita rasa internasional dengan sentuhan lokal.</li>
                  <li>Menciptakan pengalaman pelanggan yang ramah, cepat, dan berkesan melalui teknologi digital.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* Nilai-Nilai Kami - 3 pilar dengan icon SVG */}
      <RevealSection>
        <section className="w-full py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="text-cyan-600 font-semibold tracking-wide uppercase text-sm">Prinsip Kami</span>
              <h2 className="text-4xl md:text-5xl font-bold text-cyan-900 mt-2">Nilai-Nilai Kami</h2>
              <div className="w-20 h-0.5 bg-cyan-500 mx-auto mt-4 rounded-full"></div>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center group bg-cyan-50 rounded-2xl p-8 transition-all hover:shadow-lg hover:-translate-y-1">
                <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition shadow-md">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-cyan-900 mb-2">Kecepatan Tanpa Kompromi</h3>
                <p className="text-gray-600">
                  Setiap pesanan diproses dengan sistem efisien sehingga Anda tidak perlu menunggu lama, namun rasa tetap terjaga.
                </p>
              </div>
              <div className="text-center group bg-cyan-50 rounded-2xl p-8 transition-all hover:shadow-lg hover:-translate-y-1">
                <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition shadow-md">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-cyan-900 mb-2">Kualitas Bahan Baku</h3>
                <p className="text-gray-600">
                  Hanya bahan segar, tanpa pengawet. Daging sapi pilihan, ayam kampung, sayuran organik, dan rempah asli.
                </p>
              </div>
              <div className="text-center group bg-cyan-50 rounded-2xl p-8 transition-all hover:shadow-lg hover:-translate-y-1">
                <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition shadow-md">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-cyan-900 mb-2">Komunitas Foodie</h3>
                <p className="text-gray-600">
                  Kami membangun ruang bagi pecinta kuliner untuk berbagi pengalaman, review, dan eksplorasi rasa bersama.
                </p>
              </div>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* CTA ke Menu atau Kontak - interaktif */}
      <RevealSection>
        <section className="w-full py-20 bg-gradient-to-r from-cyan-600 to-cyan-500 text-white">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Siap Menikmati Rasa Terbaik?</h2>
            <p className="text-cyan-100 text-lg mb-8">Kunjungi outlet terdekat atau pesan online sekarang juga.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/services"
                className="px-8 py-3 bg-white text-cyan-700 font-semibold rounded-full shadow-md hover:shadow-xl transition transform hover:scale-105"
              >
                Lihat Menu
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-cyan-700 transition"
              >
                Hubungi Kami
              </Link>
            </div>
          </div>
        </section>
      </RevealSection>
    </main>
  );
}