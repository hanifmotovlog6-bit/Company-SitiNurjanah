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
      {/* Hero Section dengan tema Cyan - Makanan Cepat Saji */}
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
            ⚡ Fast & Fresh
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Layanan <span className="text-cyan-300">CyanBites</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-cyan-100">
            Dari pesan antar kilat hingga katering eksklusif — kami siap melayani Anda dengan kecepatan dan rasa terbaik.
          </p>
        </div>
      </section>

      {/* Daftar Layanan - Grid Modern dengan tema Cyan */}
      <section className="w-full py-20 bg-cyan-50/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-cyan-600 font-semibold tracking-wide uppercase text-sm">Yang Kami Tawarkan</span>
            <h2 className="text-4xl md:text-5xl font-bold text-cyan-900 mt-2">Nikmati Kemudahan & Kecepatan</h2>
            <div className="w-20 h-0.5 bg-cyan-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">Pilih layanan yang paling sesuai dengan kebutuhan Anda.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service: any) => (
              <div
                key={service.id}
                className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-cyan-100 hover:-translate-y-2 flex flex-col overflow-hidden"
              >
                <div className="h-1 w-full bg-gradient-to-r from-cyan-500 to-cyan-600"></div>
                <div className="p-8 text-center flex flex-col items-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center text-3xl mb-4 transition-transform group-hover:scale-110 duration-300 shadow-md">
                    {service.icon ? (
                      <span className="text-white text-3xl">{service.icon}</span>
                    ) : (
                      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                    )}
                  </div>
                  <h2 className="text-2xl font-bold text-cyan-900 mb-3">
                    {service.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Komitmen Kami & Statistik Interaktif */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-cyan-600 font-semibold tracking-wide uppercase text-sm">Komitmen Kami</span>
            <h2 className="text-4xl md:text-5xl font-bold text-cyan-900 mt-2">Mengapa Memilih Layanan Kami?</h2>
            <div className="w-20 h-0.5 bg-cyan-500 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="prose prose-lg text-gray-700 mx-auto text-justify leading-relaxed space-y-6">
            <p className="text-xl text-cyan-800 font-semibold">
              Kami tidak sekadar menyajikan makanan. Kami memberikan pengalaman kuliner yang cepat, bersih, dan berkesan.
            </p>
            <p>
              Setiap layanan dirancang untuk gaya hidup modern yang mengutamakan kecepatan tanpa mengorbankan kualitas. Dari pemesanan hingga pengantaran, tim kami memastikan setiap detail berjalan mulus.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-8 text-center">
              <div className="p-4 bg-cyan-50 rounded-xl shadow-sm hover:shadow-md transition">
                <div className="text-3xl font-bold text-cyan-700">15 menit</div>
                <div className="text-gray-600">Waktu Pengantaran</div>
              </div>
              <div className="p-4 bg-cyan-50 rounded-xl shadow-sm hover:shadow-md transition">
                <div className="text-3xl font-bold text-cyan-700">10.000+</div>
                <div className="text-gray-600">Pesanan Terpenuhi</div>
              </div>
              <div className="p-4 bg-cyan-50 rounded-xl shadow-sm hover:shadow-md transition">
                <div className="text-3xl font-bold text-cyan-700">4.9/5</div>
                <div className="text-gray-600">Rating Pelanggan</div>
              </div>
            </div>
            <p>
              Siap menikmati kemudahan layanan kami? Pesan sekarang dan rasakan sendiri kecepatan serta kelezatan CyanBites.
            </p>
            <div className="text-center mt-8">
              <Link
                href="/contact"
                className="inline-block px-8 py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-semibold rounded-full shadow-md hover:shadow-xl transition transform hover:scale-105"
              >
                Hubungi Kami →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}