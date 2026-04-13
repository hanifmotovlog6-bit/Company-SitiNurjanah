// app/portfolio/page.tsx
"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import api from "@/lib/api";

// ========== SCROLL REVEAL HOOK (sama dengan About) ==========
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
      className={`transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
};

// ========== FUNGSI KONVERSI TEKS KE HTML ==========
const formatPlainTextToHtml = (text: string) => {
  if (!text) return '<p class="text-gray-500">Konten kosong</p>';
  const paragraphs = text.split(/\n\s*\n/);
  return paragraphs
    .map((para) => {
      const formattedPara = para.replace(/\n/g, '<br/>');
      return `<p class="mb-4 leading-relaxed">${formattedPara}</p>`;
    })
    .join('');
};

// ========== MODAL COMPONENT (Tema Emas) ==========
const Modal = ({ isOpen, onClose, title, description, image, client, year, technologies }: any) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-all">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in-up border border-gold-200">
        {image && (
          <div className="relative h-80 w-full overflow-hidden rounded-t-2xl bg-gray-100 flex items-center justify-center">
            <img src={image} alt={title} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="p-6 md:p-8">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">{title}</h3>
          <div className="flex flex-wrap gap-4 mb-4 text-sm">
            {client && <span className="text-gold-600">👤 Client: {client}</span>}
            {year && <span className="text-gray-500">📅 {year}</span>}
          </div>
          {technologies && technologies.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {technologies.map((tech: string, idx: number) => (
                <span key={idx} className="px-2 py-1 bg-gold-100 text-gold-700 text-xs rounded-full">
                  {tech}
                </span>
              ))}
            </div>
          )}
          <div
            className="text-gray-700 leading-relaxed space-y-4"
            dangerouslySetInnerHTML={{ __html: description }}
          />
          <button
            onClick={onClose}
            className="mt-6 w-full bg-gold-600 hover:bg-gold-700 text-white font-semibold py-3 px-6 rounded-xl transition shadow-md"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

// ========== PORTFOLIO CARD (Lebar, 2 kolom) ==========
interface PortfolioCardProps {
  project: any;
  onClick: () => void;
}

const PortfolioCard = ({ project, onClick }: PortfolioCardProps) => {
  return (
    <div
      className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer border border-gray-100 hover:border-gold-300 hover:-translate-y-1"
      onClick={onClick}
    >
      <div className="relative h-64 md:h-72 lg:h-80 overflow-hidden bg-gold-50">
        <img
          src={project.image || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"}
          alt={project.title}
          className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <span className="text-white text-sm font-semibold bg-gold-600/80 px-3 py-1 rounded-full">Klik untuk detail →</span>
        </div>
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="text-xl font-bold text-gray-800 group-hover:text-gold-700 transition-colors line-clamp-1">
            {project.title}
          </h3>
          {project.year && (
            <span className="text-xs font-medium bg-gold-100 text-gold-600 px-2 py-1 rounded-full whitespace-nowrap">
              {project.year}
            </span>
          )}
        </div>
        <p className="text-gray-500 text-sm line-clamp-2 mb-3">{project.description}</p>
        {project.client && (
          <div className="flex items-center gap-1 text-xs text-gray-400 mt-2">
            <span>👤</span>
            <span>{project.client}</span>
          </div>
        )}
      </div>
    </div>
  );
};

// ========== PORTFOLIO PAGE ==========
export default function PortfolioPage() {
  const [portfolios, setPortfolios] = useState<any[]>([]);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    async function fetchPortfolios() {
      try {
        const res = await api.get("/portfolios");
        setPortfolios(res.data.data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchPortfolios();
  }, []);

  const categories = ["all", ...new Set(portfolios.map(p => p.category).filter(Boolean))];
  const filteredPortfolios = filter === "all" ? portfolios : portfolios.filter(p => p.category === filter);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-600"></div>
      </div>
    );
  }

  return (
    <main className="bg-white overflow-hidden font-sans">
      {/* ========== HERO SECTION - FOTO KECIL DI KIRI, TEKS DI KANAN (seperti About) ========== */}
      <section className="relative w-full py-16 md:py-24 bg-gradient-to-br from-white via-gold-50/40 to-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="flex flex-col md:flex-row items-center gap-12">
            {/* Foto kecil - kiri */}
            <div className="md:w-5/12">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-gold-400 to-gold-600 rounded-2xl blur-xl opacity-70 group-hover:opacity-100 transition duration-500"></div>
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=600&fit=crop"
                    alt="Portfolio KonsultasiEmas"
                    className="w-full h-auto object-cover aspect-square"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-gold-900/30 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>
            
            {/* Teks - kanan */}
            <div className="md:w-7/12 text-center md:text-left">
              <div className="inline-block px-4 py-1 rounded-full bg-gold-100 text-gold-700 text-sm font-semibold tracking-wide mb-5 border border-gold-300 shadow-sm">
                ✦ Portfolio ✦
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 leading-tight">
                Hasil Karya <span className="text-gold-600">Terbaik</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                Kumpulan project yang telah kami selesaikan untuk berbagai klien dari berbagai industri.
              </p>
              <div className="mt-8 flex flex-wrap gap-5 justify-center md:justify-start">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-gold-600 hover:bg-gold-700 text-white px-7 py-3 rounded-full font-semibold transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 active:scale-95"
                >
                  Diskusikan Project <span>→</span>
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 border-2 border-gold-600 text-gold-600 hover:bg-gold-600 hover:text-white px-7 py-3 rounded-full font-semibold transition-all duration-300 hover:shadow-md hover:scale-105 active:scale-95"
                >
                  Lihat Layanan
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FILTER BUTTONS (Tema Emas) ========== */}
      {categories.length > 1 && (
        <section className="w-full py-8 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                    filter === cat
                      ? "bg-gold-600 text-white shadow-md"
                      : "bg-gray-100 text-gray-600 hover:bg-gold-100 hover:text-gold-700"
                  }`}
                >
                  {cat === "all" ? "Semua Project" : cat}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========== PORTFOLIO GRID - 2 KOLOM LEBAR ========== */}
      <RevealSection>
        <section className="w-full py-20 bg-gradient-to-b from-white via-gold-50/20 to-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="text-gold-600 font-semibold tracking-wide uppercase text-sm">Project Unggulan</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">Yang Telah Kami Kerjakan</h2>
              <div className="w-20 h-0.5 bg-gold-500 mx-auto mt-4 rounded-full"></div>
              <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
                Setiap project adalah kebanggaan kami. Berikut beberapa portofolio terbaik yang telah kami selesaikan.
              </p>
            </div>

            {filteredPortfolios.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-500">Belum ada portfolio dalam kategori ini.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                {filteredPortfolios.map((project) => (
                  <PortfolioCard
                    key={project.id}
                    project={project}
                    onClick={() => setSelectedProject(project)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </RevealSection>

      {/* Modal */}
      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title}
        description={formatPlainTextToHtml(selectedProject?.description || '')}
        image={selectedProject?.image}
        client={selectedProject?.client}
        year={selectedProject?.year}
        technologies={selectedProject?.technologies}
      />

      {/* ========== STATISTIK & KOMITMEN (Tema Emas) ========== */}
      <RevealSection>
        <section className="w-full py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="text-gold-600 font-semibold tracking-wide uppercase text-sm">Komitmen Kami</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">Mengapa Memilih Kami?</h2>
              <div className="w-20 h-0.5 bg-gold-500 mx-auto mt-4 rounded-full"></div>
            </div>
            
            <div className="prose prose-lg text-gray-700 mx-auto text-justify leading-relaxed space-y-6">
              <p className="text-xl text-gold-700 font-medium italic text-center">
                "Kami menghadirkan solusi digital yang tepat sasaran untuk bisnis Anda."
              </p>
              <p className="text-gray-600">
                Setiap project yang kami kerjakan didasari oleh pemahaman mendalam tentang kebutuhan klien, 
                riset pasar, dan implementasi teknologi terbaru. Tim profesional kami memastikan setiap 
                detail diperhatikan dari awal hingga akhir.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 mt-10 text-center">
                <div className="group border-b-2 border-gold-200 pb-4 hover:border-gold-500 transition-all duration-300">
                  <div className="text-4xl font-bold text-gold-600 group-hover:text-gold-700 transition">50+</div>
                  <div className="text-gray-500 text-sm mt-1">Project Selesai</div>
                </div>
                <div className="group border-b-2 border-gold-200 pb-4 hover:border-gold-500 transition-all duration-300">
                  <div className="text-4xl font-bold text-gold-600 group-hover:text-gold-700 transition">35+</div>
                  <div className="text-gray-500 text-sm mt-1">Klien Puas</div>
                </div>
                <div className="group border-b-2 border-gold-200 pb-4 hover:border-gold-500 transition-all duration-300">
                  <div className="text-4xl font-bold text-gold-600 group-hover:text-gold-700 transition">4.9/5</div>
                  <div className="text-gray-500 text-sm mt-1">Rating Klien</div>
                </div>
              </div>
              
              <p className="text-gray-600 mt-8">
                Siap membawa bisnis Anda ke level berikutnya? Mari diskusikan project Anda dengan tim kami.
              </p>
              
              <div className="text-center mt-10">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-3 bg-gold-600 text-white font-semibold rounded-full shadow-md hover:bg-gold-700 transition-all duration-300 hover:shadow-lg hover:scale-105 active:scale-95"
                >
                  Diskusikan Project <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </RevealSection>

      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </main>
  );
}