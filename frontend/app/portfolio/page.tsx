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

// ========== MODAL COMPONENT (Tema Cyan) ==========
const Modal = ({ isOpen, onClose, title, description, image, date }: any) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cyan-900/80 backdrop-blur-sm transition-all">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in-up border border-cyan-200">
        {image && (
          <div className="relative h-96 w-full overflow-hidden rounded-t-2xl bg-gray-100 flex items-center justify-center">
            <img src={image} alt={title} className="max-h-96 w-auto object-contain" />
          </div>
        )}
        <div className="p-6 md:p-8">
          <h3 className="text-2xl md:text-3xl font-bold text-cyan-900 mb-2">{title}</h3>
          {date && <p className="text-sm text-cyan-600 mb-4">{date}</p>}
          <div
            className="text-gray-700 leading-relaxed space-y-4"
            dangerouslySetInnerHTML={{ __html: description }}
          />
          <button
            onClick={onClose}
            className="mt-6 w-full bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white font-semibold py-3 px-6 rounded-xl transition shadow-md"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

// ========== PORTFOLIO CAROUSEL ITEM (Full gambar, teks blur) ==========
interface CarouselItemProps {
  project: any;
  onClick: () => void;
}

const CarouselItem = ({ project, onClick }: CarouselItemProps) => {
  return (
    <div
      className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 w-96 flex-shrink-0 h-[420px]"
      onClick={onClick}
    >
      <img
        src={project.image || "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800"}
        alt={project.title}
        className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute bottom-0 left-0 right-0 bg-black/50 backdrop-blur-md p-5 transition-all duration-300 group-hover:py-6">
        <h3 className="text-white font-bold text-xl md:text-2xl line-clamp-1">{project.title}</h3>
        <p className="text-white/90 text-sm line-clamp-2 mt-2 opacity-90 group-hover:opacity-100">
          {project.description}
        </p>
        <div className="text-cyan-300 text-sm font-semibold mt-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          Klik untuk detail →
        </div>
      </div>
    </div>
  );
};

// ========== CAROUSEL ROW COMPONENT (dengan drag + wheel + tombol) ==========
interface CarouselRowProps {
  title: string;
  items: any[];
  onSelect: (item: any) => void;
}

const CarouselRow = ({ title, items, onSelect }: CarouselRowProps) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftStart, setScrollLeftStart] = useState(0);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 450;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeftStart(scrollContainerRef.current.scrollLeft);
    scrollContainerRef.current.style.cursor = 'grabbing';
    scrollContainerRef.current.style.userSelect = 'none';
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollContainerRef.current.scrollLeft = scrollLeftStart - walk;
  };

  const handleMouseUp = () => {
    if (!scrollContainerRef.current) return;
    setIsDragging(false);
    scrollContainerRef.current.style.cursor = 'grab';
    scrollContainerRef.current.style.userSelect = 'auto';
  };

  const handleMouseLeave = () => {
    if (isDragging) handleMouseUp();
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      container.scrollLeft += e.deltaY;
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      container.removeEventListener('wheel', handleWheel);
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="mb-12">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-cyan-900">{title}</h3>
        <div className="flex gap-2">
          <button
            onClick={() => scrollCarousel('left')}
            className="p-2 rounded-full bg-white border border-cyan-200 text-cyan-600 hover:bg-cyan-500 hover:text-white transition shadow-sm"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button
            onClick={() => scrollCarousel('right')}
            className="p-2 rounded-full bg-white border border-cyan-200 text-cyan-600 hover:bg-cyan-500 hover:text-white transition shadow-sm"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
      <div
        ref={scrollContainerRef}
        className="flex overflow-x-auto gap-6 pb-6 scroll-smooth hide-scrollbar"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          cursor: 'grab',
          overflowX: 'auto',
          overflowY: 'hidden'
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      >
        {items.map((project) => (
          <CarouselItem key={project.id} project={project} onClick={() => onSelect(project)} />
        ))}
      </div>
    </div>
  );
};

export default function PortfolioPage() {
  const [portfolios, setPortfolios] = useState<any[]>([]);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);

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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  // Bagi portfolio menjadi 2 baris: baris1 = setengah pertama, baris2 = sisanya
  const midIndex = Math.ceil(portfolios.length / 2);
  const row1Items = portfolios.slice(0, midIndex);
  const row2Items = portfolios.slice(midIndex);

  return (
    <main className="bg-white overflow-hidden font-sans">
      {/* Hero Section dengan tema Cyan */}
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
            🍔 Koleksi Unggulan
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Galeri <span className="text-cyan-300">CyanBites</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-cyan-100">
            Lihat langsung sajian terbaik kami — dari hidangan utama hingga menu spesial.
          </p>
        </div>
      </section>

      {/* Dua baris carousel portfolio */}
      <section className="w-full py-16 bg-cyan-50/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="text-cyan-600 font-semibold tracking-wide uppercase text-sm">Eksplorasi</span>
            <h2 className="text-4xl md:text-5xl font-bold text-cyan-900 mt-2">Menu Favorit</h2>
            <div className="w-24 h-0.5 bg-cyan-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 mt-4">Geser, gulir, atau klik panah untuk melihat lebih banyak.</p>
          </div>

          {row1Items.length > 0 && (
            <CarouselRow title="Menu Andalan" items={row1Items} onSelect={setSelectedProject} />
          )}
          {row2Items.length > 0 && (
            <CarouselRow title="Menu Spesial Lainnya" items={row2Items} onSelect={setSelectedProject} />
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
        date={selectedProject?.project_date && new Date(selectedProject.project_date).toLocaleDateString("id-ID")}
      />

      {/* Artikel Statis Penjelasan (disesuaikan dengan tema makanan) */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-cyan-600 font-semibold tracking-wide uppercase text-sm">Komitmen Kami</span>
            <h2 className="text-4xl md:text-5xl font-bold text-cyan-900 mt-2">Lebih dari Sekadar Makanan</h2>
            <div className="w-20 h-0.5 bg-cyan-500 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="prose prose-lg text-gray-700 mx-auto text-justify leading-relaxed space-y-6">
            <p className="text-xl text-cyan-800 font-semibold">
              Setiap menu yang kami sajikan adalah hasil riset rasa, bahan berkualitas, dan sentuhan kekinian khas CyanBites.
            </p>
            <p>
              Sejak berdiri, kami telah bekerja sama dengan petani lokal, supplier daging terbaik, dan mitra pengiriman terpercaya. Kami terus berinovasi menciptakan menu yang tidak hanya lezat tetapi juga menggugah selera secara visual.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-8 text-center">
              <div className="p-4 bg-cyan-50 rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-cyan-700">30+</div>
                <div className="text-gray-600">Menu Variatif</div>
              </div>
              <div className="p-4 bg-cyan-50 rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-cyan-700">50K+</div>
                <div className="text-gray-600">Porsi Terjual</div>
              </div>
              <div className="p-4 bg-cyan-50 rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-cyan-700">100%</div>
                <div className="text-gray-600">Bahan Segar</div>
              </div>
            </div>
            <p>
              Kami mengundang Anda untuk menjelajahi galeri menu kami dan temukan rasa yang paling Anda sukai.
            </p>
            <div className="text-center mt-8">
              <Link
                href="/contact"
                className="inline-block px-8 py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-semibold rounded-full shadow-md hover:shadow-xl transition transform hover:scale-105"
              >
                Pesan Sekarang →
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
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </main>
  );
}