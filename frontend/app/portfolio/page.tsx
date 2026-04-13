// app/portfolio/page.tsx
"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import api from "@/lib/api";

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

// ========== MODAL COMPONENT (Tema Merah Putih) ==========
const Modal = ({ isOpen, onClose, title, description, image, client, year, technologies }: any) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-all">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in-up border border-red-200">
        {image && (
          <div className="relative h-80 w-full overflow-hidden rounded-t-2xl bg-gray-100 flex items-center justify-center">
            <img src={image} alt={title} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="p-6 md:p-8">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">{title}</h3>
          <div className="flex flex-wrap gap-4 mb-4 text-sm">
            {client && <span className="text-red-600">👤 Client: {client}</span>}
            {year && <span className="text-gray-500">📅 {year}</span>}
          </div>
          {technologies && technologies.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {technologies.map((tech: string, idx: number) => (
                <span key={idx} className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">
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
            className="mt-6 w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-xl transition shadow-md"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

// ========== PORTFOLIO CARD ==========
interface PortfolioCardProps {
  project: any;
  onClick: () => void;
}

const PortfolioCard = ({ project, onClick }: PortfolioCardProps) => {
  return (
    <div
      className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer border border-gray-100 hover:border-red-200"
      onClick={onClick}
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={project.image || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"}
          alt={project.title}
          className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <span className="text-white text-sm font-semibold">Klik untuk detail →</span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-red-600 transition-colors line-clamp-1">
          {project.title}
        </h3>
        <p className="text-gray-500 text-sm line-clamp-2 mb-3">{project.description}</p>
        <div className="flex justify-between items-center">
          {project.client && (
            <span className="text-xs text-gray-400">Client: {project.client}</span>
          )}
          {project.year && (
            <span className="text-xs text-red-500">{project.year}</span>
          )}
        </div>
      </div>
    </div>
  );
};

// ========== PORTFOLIO GRID ==========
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

  // Get unique categories for filter
  const categories = ["all", ...new Set(portfolios.map(p => p.category).filter(Boolean))];
  
  const filteredPortfolios = filter === "all" 
    ? portfolios 
    : portfolios.filter(p => p.category === filter);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500"></div>
      </div>
    );
  }

  return (
    <main className="bg-white overflow-hidden font-sans">
      {/* ========== HERO SECTION - FOTO BESAR, TEXT RATA KIRI ========== */}
      <section className="relative w-full">
        <div className="relative h-[55vh] md:h-[65vh] w-full overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&q=80')`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 pb-16 md:pb-24 px-6 md:px-12 lg:px-24">
            <div className="max-w-3xl">
              <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-semibold tracking-wide mb-5 border border-white/30">
                ✦ Portfolio ✦
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight drop-shadow-2xl">
                Hasil Karya <span className="text-red-400">Terbaik</span>
              </h1>
              <p className="text-base md:text-xl text-white/90 max-w-2xl leading-relaxed">
                Kumpulan project yang telah kami selesaikan untuk berbagai klien dari berbagai industri.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FILTER BUTTONS ========== */}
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
                      ? "bg-red-600 text-white shadow-md"
                      : "bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-600"
                  }`}
                >
                  {cat === "all" ? "Semua Project" : cat}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========== PORTFOLIO GRID ========== */}
      <section className="w-full py-20 bg-gray-50/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-red-600 font-semibold tracking-wide uppercase text-sm">Project Unggulan</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">Yang Telah Kami Kerjakan</h2>
            <div className="w-16 h-0.5 bg-red-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Setiap project adalah kebanggaan kami. Berikut beberapa portofolio terbaik yang telah kami selesaikan.
            </p>
          </div>

          {filteredPortfolios.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500">Belum ada portfolio dalam kategori ini.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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

      {/* ========== STATISTIK & KOMITMEN ========== */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-red-600 font-semibold tracking-wide uppercase text-sm">Komitmen Kami</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">Mengapa Memilih Kami?</h2>
            <div className="w-16 h-0.5 bg-red-500 mx-auto mt-4 rounded-full"></div>
          </div>
          
          <div className="prose prose-lg text-gray-700 mx-auto text-justify leading-relaxed space-y-6">
            <p className="text-xl text-red-700 font-medium italic text-center">
              "Kami menghadirkan solusi digital yang tepat sasaran untuk bisnis Anda."
            </p>
            <p className="text-gray-600">
              Setiap project yang kami kerjakan didasari oleh pemahaman mendalam tentang kebutuhan klien, 
              riset pasar, dan implementasi teknologi terbaru. Tim profesional kami memastikan setiap 
              detail diperhatikan dari awal hingga akhir.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mt-10 text-center">
              <div className="border-b-2 border-red-200 pb-4">
                <div className="text-4xl font-bold text-red-600">50+</div>
                <div className="text-gray-500 text-sm mt-1">Project Selesai</div>
              </div>
              <div className="border-b-2 border-red-200 pb-4">
                <div className="text-4xl font-bold text-red-600">35+</div>
                <div className="text-gray-500 text-sm mt-1">Klien Puas</div>
              </div>
              <div className="border-b-2 border-red-200 pb-4">
                <div className="text-4xl font-bold text-red-600">4.9/5</div>
                <div className="text-gray-500 text-sm mt-1">Rating Klien</div>
              </div>
            </div>
            
            <p className="text-gray-600 mt-8">
              Siap membawa bisnis Anda ke level berikutnya? Mari diskusikan project Anda dengan tim kami.
            </p>
            
            <div className="text-center mt-10">
              <Link
                href="/contact"
                className="inline-block px-8 py-3 bg-red-600 text-white font-semibold rounded-full shadow-md hover:bg-red-700 transition transform hover:scale-105"
              >
                Diskusikan Project →
              </Link>
            </div>
          </div>
        </div>
      </section>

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