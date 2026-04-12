// app/HomeClient.tsx
"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";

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

// ========== FUNGSI KONVERSI TEKS BIASA KE HTML ==========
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

// ========== MODAL COMPONENT (GAMBAR TIDAK KEPOTONG) ==========
const Modal = ({ isOpen, onClose, title, description, image }: any) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/80 backdrop-blur-sm transition-all">
      <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in-up border border-cyan-200">
        {image && (
          <div className="relative w-full bg-gray-100 rounded-t-2xl flex items-center justify-center p-4">
            <img
              src={image}
              alt={title}
              className="max-h-[50vh] w-auto object-contain rounded-lg"
            />
          </div>
        )}
        <div className="p-6 md:p-8">
          <h3 className="text-2xl md:text-4xl font-bold text-cyan-900 mb-4">{title}</h3>
          <div className="text-gray-700 leading-relaxed space-y-4 text-lg" dangerouslySetInnerHTML={{ __html: description }} />
          <button
            onClick={onClose}
            className="mt-6 w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-3 px-6 rounded-xl transition shadow-md"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

// ========== CAROUSEL ITEM (FULL GAMBAR + TEKS BLUR) ==========
interface CarouselItemProps {
  project: any;
  onClick: () => void;
}

const CarouselItem = ({ project, onClick }: CarouselItemProps) => {
  return (
    <div
      className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 w-80 md:w-96 flex-shrink-0 h-96"
      onClick={onClick}
    >
      <img
        src={project.image || "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800"}
        alt={project.title}
        className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute bottom-0 left-0 right-0 bg-black/50 backdrop-blur-md p-5 translate-y-0 transition-transform duration-300 group-hover:py-6">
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

// ========== CAROUSEL SECTION DENGAN DRAG + WHEEL (CEGAH SCROLL HALAMAN) ==========
const CarouselSection = ({ portfolios, onSelectProject }: { portfolios: any[], onSelectProject: (project: any) => void }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftStart, setScrollLeftStart] = useState(0);

  // Scroll dengan tombol panah
  const scrollCarousel = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // Drag scroll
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

  // Wheel scroll horizontal + prevent halaman scroll
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      container.scrollLeft += e.deltaY;
    };

    // Pasang event listener dengan passive: false agar preventDefault bekerja
    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      container.removeEventListener('wheel', handleWheel);
    };
  }, []);

  return (
    <div className="relative">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 z-10 ml-2">
        <button
          onClick={() => scrollCarousel('left')}
          className="bg-white/80 backdrop-blur p-3 rounded-full shadow-lg hover:bg-cyan-500 hover:text-white transition text-cyan-600"
          aria-label="Previous"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
      </div>
      <div className="absolute right-0 top-1/2 -translate-y-1/2 z-10 mr-2">
        <button
          onClick={() => scrollCarousel('right')}
          className="bg-white/80 backdrop-blur p-3 rounded-full shadow-lg hover:bg-cyan-500 hover:text-white transition text-cyan-600"
          aria-label="Next"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>

      <div
        ref={scrollContainerRef}
        className="flex overflow-x-auto gap-8 pb-6 scroll-smooth hide-scrollbar"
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
        {portfolios.map((project) => (
          <CarouselItem
            key={project.id}
            project={project}
            onClick={() => onSelectProject(project)}
          />
        ))}
      </div>
    </div>
  );
};

// ========== HERO SECTION ==========
const HeroSection = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/80 via-cyan-800/60 to-transparent" />
      </div>
      <div className="relative h-full flex items-center justify-start text-left px-6 md:px-12 lg:px-24">
        <div className="max-w-2xl animate-fade-in-up">
          <div className="inline-block px-4 py-1 rounded-full bg-cyan-500/20 backdrop-blur-sm text-cyan-100 text-sm font-semibold tracking-wide mb-6 border border-cyan-400/40">
            ⚡ Fast & Fresh • Est. 2024
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4 text-white drop-shadow-lg tracking-tight leading-tight">
            Fast Food, <span className="text-cyan-300">Real Quality</span>
          </h1>
          <p className="text-lg md:text-2xl mb-8 text-white/90 font-light max-w-xl">
            Premium cepat saji dengan bahan segar, rasa otentik, dan layanan tercepat untuk Anda.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-cyan-500 text-white px-8 py-4 rounded-full font-bold shadow-xl hover:bg-cyan-600 transition transform hover:scale-105 duration-300"
          >
            Pesan Sekarang →
          </Link>
        </div>
      </div>
    </div>
  );
};

// ========== CLIENT COMPONENT ==========
interface HomeClientProps {
  services: any[];
  portfolios: any[];
  allPages: any[];
  aboutFishery: any | null;
}

export default function HomeClient({ services, portfolios, allPages, aboutFishery }: HomeClientProps) {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [expandedArticles, setExpandedArticles] = useState<Record<number, boolean>>({});

  const toggleArticleExpand = (id: number) => {
    setExpandedArticles(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const getTruncatedContent = (htmlContent: string, limit: number = 350) => {
    const plainText = htmlContent.replace(/<[^>]*>/g, '');
    if (plainText.length <= limit) return htmlContent;
    const truncated = plainText.substring(0, limit) + '...';
    return `<p>${truncated}</p>`;
  };

  const mainService = services[0];
  const secondaryServices = services.slice(1, 3);
  const restServices = services.slice(3);

  return (
    <main className="bg-white overflow-hidden font-sans">
      <HeroSection />

      {aboutFishery && aboutFishery.content && (
        <RevealSection>
          <section className="w-full py-24 bg-gradient-to-b from-white to-cyan-50">
            <div className="max-w-5xl mx-auto px-6">
              <div className="text-center mb-10">
                <span className="text-cyan-600 font-semibold tracking-wide uppercase text-sm">Tentang Kami</span>
                <h2 className="text-4xl md:text-5xl font-bold text-cyan-900 mt-2">Cerita Rasa & Kualitas</h2>
                <div className="w-24 h-0.5 bg-cyan-500 mx-auto mt-5 rounded-full"></div>
              </div>
              <div
                className="prose prose-lg prose-headings:text-cyan-900 prose-p:text-gray-700 mx-auto text-justify leading-relaxed"
                dangerouslySetInnerHTML={{ __html: formatPlainTextToHtml(aboutFishery.content) }}
              />
            </div>
          </section>
        </RevealSection>
      )}

      {services.length > 0 && (
        <RevealSection>
          <section className="w-full py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center mb-16">
                <span className="text-cyan-600 font-semibold tracking-wide uppercase text-sm">Menu Spesial</span>
                <h2 className="text-4xl md:text-5xl font-bold text-cyan-900 mt-2">Makanan Tersedia</h2>
                <div className="w-24 h-0.5 bg-cyan-500 mx-auto mt-5 rounded-full"></div>
                <p className="text-gray-500 mt-4 max-w-2xl mx-auto">Pilihan terbaik dari dapur kami, siap memanjakan lidah Anda.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-min">
                {mainService && (
                  <div className="lg:row-span-2 lg:col-span-2">
                    <div className="bg-cyan-50 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                      <div className="p-8 flex-1 flex flex-col">
                        <div className="w-20 h-20 bg-cyan-100 rounded-2xl flex items-center justify-center text-5xl mb-6 shadow-md">
                          <span className="text-cyan-600">{mainService.icon || "🍔"}</span>
                        </div>
                        <h3 className="text-3xl font-bold text-cyan-900 mb-4">{mainService.title}</h3>
                        <p className="text-gray-600 text-lg leading-relaxed flex-1">{mainService.description}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="lg:col-span-1 space-y-6">
                  {secondaryServices.map((service) => (
                    <div key={service.id} className="bg-cyan-50 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                      <div className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-cyan-100 rounded-xl flex items-center justify-center text-3xl shadow-sm">
                            <span className="text-cyan-600">{service.icon || "🍟"}</span>
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-cyan-900">{service.title}</h3>
                            <p className="text-gray-600 text-sm mt-1">{service.description}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {restServices.length > 0 && (
                  <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                    {restServices.map((service) => (
                      <div key={service.id} className="bg-cyan-50 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                        <div className="p-6">
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-cyan-100 rounded-xl flex items-center justify-center text-2xl">
                              <span className="text-cyan-600">{service.icon || "🥤"}</span>
                            </div>
                            <div>
                              <h3 className="text-lg font-bold text-cyan-900">{service.title}</h3>
                              <p className="text-gray-600 text-sm mt-1 line-clamp-2">{service.description}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        </RevealSection>
      )}

      {portfolios.length > 0 && (
        <RevealSection>
          <section className="w-full py-24 bg-cyan-50/30">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center mb-12">
                <span className="text-cyan-600 font-semibold tracking-wide uppercase text-sm">Menu Andalan</span>
                <h2 className="text-4xl md:text-5xl font-bold text-cyan-900 mt-2">Daftar Makanan Cepat Saji</h2>
                <div className="w-24 h-0.5 bg-cyan-500 mx-auto mt-5 rounded-full"></div>
                <p className="text-gray-500 mt-4">Geser, gulir (di area carousel), atau klik panah untuk menjelajahi menu favorit.</p>
              </div>
              <CarouselSection portfolios={portfolios} onSelectProject={setSelectedProject} />
            </div>
          </section>
        </RevealSection>
      )}

      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title}
        description={formatPlainTextToHtml(selectedProject?.description || '')}
        image={selectedProject?.image}
      />

      {allPages.length > 0 && (
        <RevealSection>
          <section className="w-full py-24 bg-white">
            <div className="max-w-6xl mx-auto px-6">
              <div className="text-center mb-16">
                <span className="text-cyan-600 font-semibold tracking-wide uppercase text-sm">Wawasan & Inspirasi</span>
                <h2 className="text-4xl md:text-5xl font-bold text-cyan-900 mt-2">Artikel & Berita Terkini</h2>
                <div className="w-24 h-0.5 bg-cyan-500 mx-auto mt-5 rounded-full"></div>
                <p className="text-gray-500 mt-4">Kisah kuliner, tips, dan perkembangan terbaru dari dapur kami.</p>
              </div>
              <div className="space-y-12">
                {allPages.map((page: any) => {
                  const isExpanded = expandedArticles[page.id] || false;
                  const fullContent = formatPlainTextToHtml(page.content);
                  const previewContent = getTruncatedContent(fullContent, 350);
                  return (
                    <article key={page.id} className="bg-cyan-50/30 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-cyan-100">
                      {page.featured_image && (
                        <div className="relative h-64 md:h-80 w-full overflow-hidden">
                          <img
                            src={page.featured_image}
                            alt={page.title}
                            className="w-full h-full object-cover transition duration-700 hover:scale-105"
                          />
                        </div>
                      )}
                      <div className="p-6 md:p-8">
                        <h3 className="text-3xl font-bold text-cyan-900 mb-4">{page.title}</h3>
                        <div
                          className="prose prose-lg max-w-none text-gray-700 text-justify leading-relaxed prose-headings:text-cyan-900 prose-strong:text-cyan-600"
                          dangerouslySetInnerHTML={{ __html: isExpanded ? fullContent : previewContent }}
                        />
                        <button
                          onClick={() => toggleArticleExpand(page.id)}
                          className="mt-6 inline-flex items-center gap-2 text-cyan-600 font-semibold hover:text-cyan-700 transition"
                        >
                          {isExpanded ? (
                            <>
                              Sembunyikan <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
                            </>
                          ) : (
                            <>
                              Baca Selengkapnya <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                            </>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        </RevealSection>
      )}

      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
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