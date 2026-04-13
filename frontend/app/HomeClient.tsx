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
      const formattedPara = para.replace(/\n/g, "<br/>");
      return `<p class="mb-4 leading-relaxed">${formattedPara}</p>`;
    })
    .join("");
};

// ========== MODAL COMPONENT ==========
const Modal = ({ isOpen, onClose, title, description, image }: any) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/80 backdrop-blur-sm transition-all">
      <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in-up border border-red-200">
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
          <h3 className="text-2xl md:text-4xl font-bold text-red-800 mb-4">{title}</h3>
          <div className="text-gray-700 leading-relaxed space-y-4 text-lg" dangerouslySetInnerHTML={{ __html: description }} />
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

// ========== CAROUSEL ITEM (untuk grid 2x2 per slide) ==========
const CarouselSlide = ({ items, onSelectProject }: { items: any[]; onSelectProject: (project: any) => void }) => {
  return (
    <div className="grid grid-cols-2 gap-4 min-w-[280px] md:min-w-[500px] lg:min-w-[700px]">
      {items.map((project) => (
        <div
          key={project.id}
          className="group relative cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 aspect-square"
          onClick={() => onSelectProject(project)}
        >
          <img
            src={project.image || "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800"}
            alt={project.title}
            className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
            <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              <h3 className="text-white font-bold text-sm md:text-base line-clamp-1">{project.title}</h3>
              <p className="text-white/80 text-xs line-clamp-2 mt-1">{project.description}</p>
              <div className="text-red-300 text-xs font-semibold mt-2 flex items-center gap-1">
                Klik →
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// ========== CAROUSEL SECTION DENGAN GRID 2x2 PER SLIDE ==========
const CarouselSection = ({ portfolios, onSelectProject }: { portfolios: any[]; onSelectProject: (project: any) => void }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftStart, setScrollLeftStart] = useState(0);

  // Group portfolios menjadi array of chunks (masing2 4 item untuk grid 2x2)
  const chunkSize = 4;
  const slides = [];
  for (let i = 0; i < portfolios.length; i += chunkSize) {
    slides.push(portfolios.slice(i, i + chunkSize));
  }

  const scrollCarousel = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 500;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeftStart(scrollContainerRef.current.scrollLeft);
    scrollContainerRef.current.style.cursor = "grabbing";
    scrollContainerRef.current.style.userSelect = "none";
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
    scrollContainerRef.current.style.cursor = "grab";
    scrollContainerRef.current.style.userSelect = "auto";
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

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      container.removeEventListener("wheel", handleWheel);
    };
  }, []);

  if (slides.length === 0) return null;

  return (
    <div className="relative">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 z-10 ml-2">
        <button
          onClick={() => scrollCarousel("left")}
          className="bg-white/80 backdrop-blur p-3 rounded-full shadow-lg hover:bg-red-600 hover:text-white transition text-red-600"
          aria-label="Previous"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
      </div>
      <div className="absolute right-0 top-1/2 -translate-y-1/2 z-10 mr-2">
        <button
          onClick={() => scrollCarousel("right")}
          className="bg-white/80 backdrop-blur p-3 rounded-full shadow-lg hover:bg-red-600 hover:text-white transition text-red-600"
          aria-label="Next"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>

      <div
        ref={scrollContainerRef}
        className="flex overflow-x-auto gap-6 pb-6 scroll-smooth hide-scrollbar"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          cursor: "grab",
          overflowX: "auto",
          overflowY: "hidden"
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      >
        {slides.map((slide, idx) => (
          <CarouselSlide key={idx} items={slide} onSelectProject={onSelectProject} />
        ))}
      </div>
    </div>
  );
};

// ========== HERO SECTION ==========
const HeroSection = () => {
  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-white via-red-50 to-white flex items-center">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="lg:w-1/2">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-red-600 rounded-2xl"></div>
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQiqy14nBj6yacITdD8afM8W5O7tU3xRabvIdppiD2qc2Iyaymh"
                  alt="Company Hero"
                  className="w-full h-auto object-cover aspect-square"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-red-900/30 via-transparent to-transparent"></div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 text-center lg:text-left">
            <div className="inline-block px-4 py-1 rounded-full bg-red-100 text-red-700 text-sm font-semibold tracking-wide mb-6 border border-red-300">
              ⚡ Profesional & Terpercaya • Est. 2024
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-gray-900 tracking-tight leading-tight">
              Solusi <span className="text-red-700">Profesional</span>
              <br />Untuk Bisnis Anda
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-600 font-light max-w-xl mx-auto lg:mx-0">
              Layanan berkualitas tinggi dengan standar profesional, didukung tim berpengalaman dan dedikasi penuh untuk kepuasan Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/contact"
                className="inline-block bg-red-600 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-red-700 transition transform hover:scale-105 duration-300"
              >
                Hubungi Kami →
              </Link>
              <Link
                href="/services"
                className="inline-block border-2 border-red-600 text-red-600 px-8 py-4 rounded-full font-bold hover:bg-red-600 hover:text-white transition duration-300"
              >
                Lihat Layanan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ========== SERVICE CARD 3 GRID ==========
const ServiceCard = ({ service }: { service: any }) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-red-100 hover:border-red-300 group">
      <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-3xl mb-5 group-hover:bg-red-600 transition-colors duration-300">
        <span className="text-red-600 group-hover:text-white transition-colors duration-300">{service.icon || "⭐"}</span>
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
      <p className="text-gray-600 leading-relaxed">{service.description}</p>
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
    setExpandedArticles((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getTruncatedContent = (htmlContent: string, limit: number = 350) => {
    const plainText = htmlContent.replace(/<[^>]*>/g, "");
    if (plainText.length <= limit) return htmlContent;
    const truncated = plainText.substring(0, limit) + "...";
    return "<p>" + truncated + "</p>";
  };

  return (
    <main className="bg-white overflow-hidden font-sans">
      <HeroSection />

      {aboutFishery && aboutFishery.content && (
        <RevealSection>
          <section className="w-full py-20 bg-gradient-to-b from-white to-red-50">
            <div className="max-w-5xl mx-auto px-6">
              <div className="text-center mb-12">
                <span className="text-red-600 font-semibold tracking-wide uppercase text-sm">Tentang Kami</span>
                <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mt-2">Dedikasi & Profesionalisme</h2>
                <div className="w-20 h-0.5 bg-red-500 mx-auto mt-5 rounded-full"></div>
              </div>
              <div
                className="prose prose-lg prose-headings:text-gray-800 prose-p:text-gray-600 mx-auto text-justify leading-relaxed"
                dangerouslySetInnerHTML={{ __html: formatPlainTextToHtml(aboutFishery.content) }}
              />
            </div>
          </section>
        </RevealSection>
      )}

      {/* Layanan - 3 Grid Card */}
      {services.length > 0 && (
        <RevealSection>
          <section className="w-full py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center mb-12">
                <span className="text-red-600 font-semibold tracking-wide uppercase text-sm">Layanan Kami</span>
                <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mt-2">Solusi Profesional</h2>
                <div className="w-20 h-0.5 bg-red-500 mx-auto mt-5 rounded-full"></div>
                <p className="text-gray-500 mt-4 max-w-2xl mx-auto">Kami menyediakan layanan terbaik untuk kebutuhan bisnis Anda.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            </div>
          </section>
        </RevealSection>
      )}

      {/* Galeri - Carousel dengan Grid 2x2 per slide */}
      {portfolios.length > 0 && (
        <RevealSection>
          <section className="w-full py-20 bg-gradient-to-b from-red-50 to-white">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center mb-12">
                <span className="text-red-600 font-semibold tracking-wide uppercase text-sm">Portofolio</span>
                <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mt-2">Galeri Karya</h2>
                <div className="w-20 h-0.5 bg-red-500 mx-auto mt-5 rounded-full"></div>
                <p className="text-gray-500 mt-4">Geser atau gulir untuk melihat portofolio kami.</p>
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
        description={formatPlainTextToHtml(selectedProject?.description || "")}
        image={selectedProject?.image}
      />

      {allPages.length > 0 && (
        <RevealSection>
          <section className="w-full py-20 bg-white">
            <div className="max-w-6xl mx-auto px-6">
              <div className="text-center mb-12">
                <span className="text-red-600 font-semibold tracking-wide uppercase text-sm">Blog & Artikel</span>
                <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mt-2">Wawasan Terkini</h2>
                <div className="w-20 h-0.5 bg-red-500 mx-auto mt-5 rounded-full"></div>
                <p className="text-gray-500 mt-4">Informasi dan tips terbaru dari tim profesional kami.</p>
              </div>
              <div className="space-y-10">
                {allPages.map((page: any) => {
                  const isExpanded = expandedArticles[page.id] || false;
                  const fullContent = formatPlainTextToHtml(page.content);
                  const previewContent = getTruncatedContent(fullContent, 350);
                  return (
                    <article key={page.id} className="border-b border-red-100 pb-8 last:border-0">
                      {page.featured_image && (
                        <div className="relative h-56 md:h-64 w-full overflow-hidden rounded-xl mb-6">
                          <img
                            src={page.featured_image}
                            alt={page.title}
                            className="w-full h-full object-cover transition duration-700 hover:scale-105"
                          />
                        </div>
                      )}
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">{page.title}</h3>
                      <div
                        className="prose prose-lg max-w-none text-gray-600 text-justify leading-relaxed prose-headings:text-gray-800"
                        dangerouslySetInnerHTML={{ __html: isExpanded ? fullContent : previewContent }}
                      />
                      <button
                        onClick={() => toggleArticleExpand(page.id)}
                        className="mt-4 inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition"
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
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        </RevealSection>
      )}

      <section className="bg-red-700 text-white py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Siap Bekerja Sama?</h2>
          <p className="text-red-100 mb-8 text-lg">Hubungi kami untuk konsultasi gratis dan penawaran terbaik.</p>
          <Link
            href="/contact"
            className="inline-block bg-white text-red-700 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-red-50 transition transform hover:scale-105 duration-300"
          >
            Hubungi Sekarang →
          </Link>
        </div>
      </section>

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