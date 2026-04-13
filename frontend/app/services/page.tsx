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
      {/* ========== HERO SECTION - FOTO BESAR, TEXT RATA KIRI ========== */}
      <section className="relative w-full">
        <div className="relative h-[65vh] md:h-[75vh] w-full overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQiqy14nBj6yacITdD8afM8W5O7tU3xRabvIdppiD2qc2Iyaymh')`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 pb-16 md:pb-24 px-6 md:px-12 lg:px-24">
            <div className="max-w-3xl">
              <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-semibold tracking-wide mb-5 border border-white/30">
                ✦ Layanan Kami ✦
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight drop-shadow-2xl">
                Layanan <span className="text-red-400">Profesional</span>
              </h1>
              <p className="text-base md:text-xl text-white/90 max-w-2xl leading-relaxed">
                Dari konsultasi hingga eksekusi — kami siap membantu Anda dengan solusi terbaik dan pelayanan prima.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== DAFTAR LAYANAN - LIST ARTIKEL (BUKAN CARD) ========== */}
      <section className="w-full py-24 bg-gradient-to-b from-white to-red-50/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-red-600 font-semibold tracking-wide uppercase text-sm">Yang Kami Tawarkan</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">Solusi Profesional</h2>
            <div className="w-16 h-0.5 bg-red-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Pilih layanan yang paling sesuai dengan kebutuhan bisnis Anda.
            </p>
          </div>

          <div className="space-y-8">
            {services.map((service: any, index: number) => (
              <div
                key={service.id}
                className="group border-b border-gray-100 last:border-0 pb-8 last:pb-0"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-8">
                  {/* Icon Section */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-red-600 transition-colors duration-300">
                      {service.icon ? (
                        <span className="text-red-600 group-hover:text-white transition-colors text-3xl">
                          {service.icon}
                        </span>
                      ) : (
                        <svg className="w-8 h-8 text-red-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                      )}
                    </div>
                  </div>
                  
                  {/* Content Section */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-red-500 font-mono text-sm font-semibold">
                        {(index + 1).toString().padStart(2, '0')}
                      </span>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-800 group-hover:text-red-600 transition-colors">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed pl-0 md:pl-12">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== KOMITMEN & STATISTIK ========== */}
      <section className="w-full py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-red-600 font-semibold tracking-wide uppercase text-sm">Komitmen Kami</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">Mengapa Memilih Kami?</h2>
            <div className="w-16 h-0.5 bg-red-500 mx-auto mt-4 rounded-full"></div>
          </div>
          
          <div className="prose prose-lg text-gray-700 mx-auto text-justify leading-relaxed space-y-6">
            <p className="text-xl text-red-700 font-medium italic text-center">
              "Kami memberikan solusi profesional yang tepat sasaran untuk bisnis Anda."
            </p>
            <p className="text-gray-600">
              Setiap layanan dirancang untuk kebutuhan bisnis modern yang mengutamakan efisiensi, 
              kualitas, dan hasil maksimal. Tim profesional kami memastikan setiap detail 
              berjalan sesuai rencana.
            </p>
            
            {/* Statistik Grid - Clean Tanpa Card */}
            <div className="grid md:grid-cols-3 gap-8 mt-10 text-center">
              <div className="border-b-2 border-red-200 pb-4">
                <div className="text-4xl font-bold text-red-600">24/7</div>
                <div className="text-gray-500 text-sm mt-1">Layanan Support</div>
              </div>
              <div className="border-b-2 border-red-200 pb-4">
                <div className="text-4xl font-bold text-red-600">100+</div>
                <div className="text-gray-500 text-sm mt-1">Klien Terpercaya</div>
              </div>
              <div className="border-b-2 border-red-200 pb-4">
                <div className="text-4xl font-bold text-red-600">4.9/5</div>
                <div className="text-gray-500 text-sm mt-1">Kepuasan Klien</div>
              </div>
            </div>
            
            <p className="text-gray-600 mt-8">
              Siap meningkatkan bisnis Anda dengan layanan profesional kami? 
              Hubungi tim kami untuk konsultasi gratis.
            </p>
            
            <div className="text-center mt-10">
              <Link
                href="/contact"
                className="inline-block px-8 py-3 bg-red-600 text-white font-semibold rounded-full shadow-md hover:bg-red-700 transition transform hover:scale-105"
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