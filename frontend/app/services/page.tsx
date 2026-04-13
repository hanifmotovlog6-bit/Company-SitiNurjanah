// app/services/page.tsx
import api from "@/lib/api";
import Link from "next/link";

async function getServices() {
  try {
    const res = await api.get("/services");
    return res.data.data || [];
  } catch (error) {
    return [];
  }
}

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <main className="bg-white overflow-hidden font-sans">
      {/* ========== HERO SECTION - FOTO KECIL DI KANAN, TEKS DI KIRI ========== */}
      <section className="relative w-full py-16 md:py-24 bg-gradient-to-br from-white via-gold-50/40 to-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="flex flex-col md:flex-row items-center gap-12">
            {/* Teks - kiri */}
            <div className="md:w-7/12 text-center md:text-left">
              <div className="inline-block px-4 py-1 rounded-full bg-gold-100 text-gold-700 text-sm font-semibold tracking-wide mb-5 border border-gold-300 shadow-sm">
                ✦ Layanan Kami ✦
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 leading-tight">
                Solusi <span className="text-gold-600">Profesional</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                Dari konsultasi hingga eksekusi — kami siap membantu Anda dengan pendekatan 
                terbaik dan hasil yang terukur.
              </p>
              <div className="mt-8 flex flex-wrap gap-5 justify-center md:justify-start">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-gold-600 hover:bg-gold-700 text-white px-7 py-3 rounded-full font-semibold transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 active:scale-95"
                >
                  Konsultasi Gratis <span>→</span>
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 border-2 border-gold-600 text-gold-600 hover:bg-gold-600 hover:text-white px-7 py-3 rounded-full font-semibold transition-all duration-300 hover:shadow-md hover:scale-105 active:scale-95"
                >
                  Tentang Kami
                </Link>
              </div>
            </div>

            {/* Foto kecil - kanan (gantian dari About) */}
            <div className="md:w-5/12">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-gold-400 to-gold-600 rounded-2xl blur-xl opacity-70 group-hover:opacity-100 transition duration-500"></div>
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=600&fit=crop"
                    alt="Layanan KonsultasiEmas"
                    className="w-full h-auto object-cover aspect-square"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-gold-900/30 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== DAFTAR LAYANAN - GRID CARD MODERN DENGAN BORDER EMAS ========== */}
      <section className="w-full py-24 bg-gradient-to-b from-white via-gold-50/20 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-gold-600 font-semibold tracking-wide uppercase text-sm">
              Yang Kami Tawarkan
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
              Layanan Unggulan
            </h2>
            <div className="w-20 h-0.5 bg-gold-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Pilih layanan yang paling sesuai dengan kebutuhan bisnis Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service: any, index: number) => (
              <div
                key={service.id}
                className="group bg-white rounded-2xl border border-gray-100 hover:border-gold-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <div className="relative p-6 pb-4">
                  <div className="flex items-start justify-between">
                    <div className="w-14 h-14 bg-gold-100 rounded-xl flex items-center justify-center text-2xl group-hover:bg-gold-600 transition-colors duration-300">
                      {service.icon ? (
                        <span className="text-gold-600 group-hover:text-white transition-colors">
                          {service.icon}
                        </span>
                      ) : (
                        <svg className="w-7 h-7 text-gold-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                      )}
                    </div>
                    <span className="text-gold-400 font-mono text-sm font-semibold bg-gold-50 px-2 py-1 rounded-md">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mt-4 group-hover:text-gold-700 transition-colors">
                    {service.title}
                  </h3>
                </div>
                <div className="h-0.5 w-12 bg-gold-300 mx-6 mb-4 group-hover:w-16 transition-all duration-300"></div>
                <div className="px-6 pb-6">
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>

          {services.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">Belum ada layanan yang tersedia.</p>
            </div>
          )}
        </div>
      </section>

      {/* ========== KOMITMEN & STATISTIK DENGAN AKSEN EMAS ========== */}
      <section className="w-full py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-gold-600 font-semibold tracking-wide uppercase text-sm">
              Komitmen Kami
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
              Mengapa Memilih Kami?
            </h2>
            <div className="w-20 h-0.5 bg-gold-500 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="prose prose-lg text-gray-700 mx-auto text-justify leading-relaxed space-y-6">
            <p className="text-xl text-gold-700 font-medium italic text-center">
              "Solusi tepat, tim profesional, dan hasil yang memuaskan."
            </p>
            <p className="text-gray-600">
              Setiap layanan kami dirancang dengan pendekatan berbasis data dan pengalaman industri.
              Tim ahli kami memastikan setiap proyek berjalan efisien, transparan, dan memberikan hasil maksimal.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mt-10 text-center">
              <div className="group border-b-2 border-gold-200 pb-4 hover:border-gold-500 transition-all duration-300">
                <div className="text-4xl font-bold text-gold-600 group-hover:text-gold-700 transition">
                  24/7
                </div>
                <div className="text-gray-500 text-sm mt-1">Layanan Support</div>
              </div>
              <div className="group border-b-2 border-gold-200 pb-4 hover:border-gold-500 transition-all duration-300">
                <div className="text-4xl font-bold text-gold-600 group-hover:text-gold-700 transition">
                  100+
                </div>
                <div className="text-gray-500 text-sm mt-1">Klien Terpercaya</div>
              </div>
              <div className="group border-b-2 border-gold-200 pb-4 hover:border-gold-500 transition-all duration-300">
                <div className="text-4xl font-bold text-gold-600 group-hover:text-gold-700 transition">
                  4.9/5
                </div>
                <div className="text-gray-500 text-sm mt-1">Kepuasan Klien</div>
              </div>
            </div>

            <p className="text-gray-600 mt-8">
              Siap meningkatkan bisnis Anda dengan layanan profesional kami? Konsultasi gratis bersama tim ahli kami.
            </p>

            <div className="text-center mt-10">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3 bg-gold-600 text-white font-semibold rounded-full shadow-md hover:bg-gold-700 transition-all duration-300 hover:shadow-lg hover:scale-105 active:scale-95"
              >
                Hubungi Kami <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}