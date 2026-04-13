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
      className={`transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      } ${className}`}
    >
      {children}
    </div>
  );
};

// ========== FUNGSI KONVERSI TEKS BIASA KE HTML ==========
const formatPlainTextToHtml = (text: string) => {
  if (!text) return '<p class="text-gray-400">Konten kosong</p>';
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-all">
      <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in-up border border-gold-400">
        {image && (
          <div className="relative w-full bg-black rounded-t-2xl flex items-center justify-center p-4">
            <img
              src={image}
              alt={title}
              className="max-h-[50vh] w-auto object-contain rounded-lg"
            />
          </div>
        )}
        <div className="p-6 md:p-8">
          <h3 className="text-2xl md:text-4xl font-bold text-gold-700 mb-4">{title}</h3>
          <div className="text-gray-700 leading-relaxed space-y-4 text-lg" dangerouslySetInnerHTML={{ __html: description }} />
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

// ========== PORTFOLIO CAROUSEL MODERN (GRID 2x2 PER SLIDE) ==========
const PortfolioCarousel = ({ portfolios, onSelectProject }: { portfolios: any[]; onSelectProject: (project: any) => void }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftStart, setScrollLeftStart] = useState(0);
  const [showLeftNav, setShowLeftNav] = useState(false);
  const [showRightNav, setShowRightNav] = useState(true);

  const chunkSize = 4;
  const slides = [];
  for (let i = 0; i < portfolios.length; i += chunkSize) {
    slides.push(portfolios.slice(i, i + chunkSize));
  }

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftNav(scrollLeft > 20);
      setShowRightNav(scrollLeft + clientWidth < scrollWidth - 20);
    }
  };

  const scrollCarousel = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 500;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
      setTimeout(checkScroll, 300);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", checkScroll);
      checkScroll();
      return () => container.removeEventListener("scroll", checkScroll);
    }
  }, []);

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
    checkScroll();
  };

  const handleMouseUp = () => {
    if (!scrollContainerRef.current) return;
    setIsDragging(false);
    scrollContainerRef.current.style.cursor = "grab";
    scrollContainerRef.current.style.userSelect = "auto";
  };

  if (slides.length === 0) return null;

  return (
    <div className="relative">
      {/* Tombol navigasi kiri */}
      {showLeftNav && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 z-20 ml-2">
          <button
            onClick={() => scrollCarousel("left")}
            className="bg-white/20 backdrop-blur-md p-3 rounded-full shadow-lg hover:bg-gold-500 hover:text-white transition text-gold-500 border border-white/30"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
        </div>
      )}
      {showRightNav && (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 z-20 mr-2">
          <button
            onClick={() => scrollCarousel("right")}
            className="bg-white/20 backdrop-blur-md p-3 rounded-full shadow-lg hover:bg-gold-500 hover:text-white transition text-gold-500 border border-white/30"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      )}

      <div
        ref={scrollContainerRef}
        className="flex overflow-x-auto gap-6 pb-6 scroll-smooth hide-scrollbar"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none", cursor: "grab" }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {slides.map((slide, idx) => (
          <div key={idx} className="grid grid-cols-2 gap-4 min-w-[280px] md:min-w-[500px] lg:min-w-[700px]">
            {slide.map((project) => (
              <div
                key={project.id}
                className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 aspect-square bg-black/20 backdrop-blur-sm border border-white/10"
                onClick={() => onSelectProject(project)}
              >
                <img
                  src={project.image || "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800"}
                  alt={project.title}
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div>
                    <h3 className="text-white font-bold text-base md:text-lg line-clamp-1">{project.title}</h3>
                    <p className="text-white/80 text-xs line-clamp-2 mt-1">{project.description}</p>
                    <div className="text-gold-400 text-xs font-semibold mt-2 flex items-center gap-1">Klik →</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

// ========== HERO SECTION DENGAN BACKGROUND GAMBAR FULL + TEKS OVERLAY ==========
const HeroSection = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1600&h=900&fit=crop"
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
      </div>

      {/* Geometric Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 border-2 border-gold-400/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-gold-400/20 rounded-full"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block px-4 py-1 rounded-full bg-gold-600/20 backdrop-blur-sm text-gold-300 text-sm font-semibold tracking-wide mb-6 border border-gold-400/40">
            ✨ Premium Quality Since 2024
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
            Sentuhan <span className="text-gold-400 bg-gradient-to-r from-gold-400 to-amber-300 bg-clip-text text-transparent">Kemewahan</span> <br />
            Untuk Bisnis Anda
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto font-light">
            Layanan premium dengan standar tinggi, didukung tim berpengalaman dan dedikasi penuh untuk hasil terbaik.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-gold-600 hover:bg-gold-700 text-white px-8 py-3 rounded-full font-semibold shadow-lg transition transform hover:scale-105"
            >
              Konsultasi Gratis →
            </Link>
            <Link
              href="/services"
              className="border-2 border-white/80 text-white hover:bg-white/10 px-8 py-3 rounded-full font-semibold transition backdrop-blur-sm"
            >
              Lihat Layanan
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

// ========== SERVICE CARD TEKS PENUH (SEPERTI ARTIKEL) ==========
const ServiceArticleCard = ({ service }: { service: any }) => {
  return (
    <div className="group bg-white rounded-2xl p-6 transition-all duration-300 hover:shadow-xl border border-gray-100 hover:border-gold-200">
      <div className="mb-4">
        <div className="w-12 h-0.5 bg-gold-500 group-hover:w-20 transition-all duration-300 mb-4"></div>
        <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-gold-700 transition">{service.title}</h3>
        <p className="text-gray-600 leading-relaxed text-base">{service.description}</p>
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
    setExpandedArticles((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getTruncatedContent = (htmlContent: string, limit: number = 350) => {
    const plainText = htmlContent.replace(/<[^>]*>/g, "");
    if (plainText.length <= limit) return htmlContent;
    const truncated = plainText.substring(0, limit) + "...";
    return "<p>" + truncated + "</p>";
  };

  const showViewMoreButton = portfolios.length > 4;

  return (
    <main className="bg-white font-sans">
      <HeroSection />

      {/* Tentang Kami */}
      {aboutFishery && aboutFishery.content && (
        <RevealSection>
          <section className="py-24 bg-gradient-to-b from-white to-gray-50">
            <div className="max-w-5xl mx-auto px-6">
              <div className="text-center mb-12">
                <span className="text-gold-600 font-semibold tracking-wide uppercase text-sm">Tentang Kami</span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2">Dedikasi & Keunggulan</h2>
                <div className="w-24 h-0.5 bg-gold-500 mx-auto mt-5 rounded-full"></div>
              </div>
              <div
                className="prose prose-lg prose-headings:text-gray-800 prose-p:text-gray-600 mx-auto text-justify leading-relaxed"
                dangerouslySetInnerHTML={{ __html: formatPlainTextToHtml(aboutFishery.content) }}
              />
            </div>
          </section>
        </RevealSection>
      )}

      {/* Layanan - 3 Kolom Teks Penuh Seperti Artikel */}
      {services.length > 0 && (
        <RevealSection>
          <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center mb-16">
                <span className="text-gold-600 font-semibold tracking-wide uppercase text-sm">Layanan Kami</span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2">Solusi Profesional</h2>
                <div className="w-24 h-0.5 bg-gold-500 mx-auto mt-5 rounded-full"></div>
                <p className="text-gray-500 mt-4 max-w-2xl mx-auto">Kami menghadirkan layanan terbaik untuk kebutuhan bisnis Anda dengan sentuhan eksklusif.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service) => (
                  <ServiceArticleCard key={service.id} service={service} />
                ))}
              </div>
            </div>
          </section>
        </RevealSection>
      )}

      {/* Portfolio Carousel Modern */}
      {portfolios.length > 0 && (
        <RevealSection>
          <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center mb-16">
                <span className="text-gold-600 font-semibold tracking-wide uppercase text-sm">Portofolio</span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2">Karya Unggulan</h2>
                <div className="w-24 h-0.5 bg-gold-500 mx-auto mt-5 rounded-full"></div>
                <p className="text-gray-500 mt-4">Geser atau gulir untuk melihat proyek-proyek terbaik kami.</p>
              </div>
              <PortfolioCarousel portfolios={portfolios} onSelectProject={setSelectedProject} />
              {showViewMoreButton && (
                <div className="text-center mt-12">
                  <Link
                    href=".././portfolio"
                    className="inline-flex items-center gap-2 bg-gold-600 hover:bg-gold-700 text-white font-semibold px-6 py-3 rounded-full shadow-md transition transform hover:scale-105"
                  >
                    Lihat Foto Lainnya
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </Link>
                </div>
              )}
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

      {/* Blog Articles */}
      {allPages.length > 0 && (
        <RevealSection>
          <section className="py-24 bg-white">
            <div className="max-w-6xl mx-auto px-6">
              <div className="text-center mb-16">
                <span className="text-gold-600 font-semibold tracking-wide uppercase text-sm">Blog & Artikel</span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2">Wawasan Terkini</h2>
                <div className="w-24 h-0.5 bg-gold-500 mx-auto mt-5 rounded-full"></div>
                <p className="text-gray-500 mt-4">Informasi dan tips terbaru dari tim profesional kami.</p>
              </div>
              <div className="space-y-12">
                {allPages.map((page: any) => {
                  const isExpanded = expandedArticles[page.id] || false;
                  const fullContent = formatPlainTextToHtml(page.content);
                  const previewContent = getTruncatedContent(fullContent, 350);
                  return (
                    <article key={page.id} className="border-b border-gray-100 pb-10 last:border-0">
                      {page.featured_image && (
                        <div className="relative h-64 md:h-80 w-full overflow-hidden rounded-2xl mb-6">
                          <img
                            src={page.featured_image}
                            alt={page.title}
                            className="w-full h-full object-cover transition duration-700 hover:scale-105"
                          />
                        </div>
                      )}
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">{page.title}</h3>
                      <div
                        className="prose prose-lg max-w-none text-gray-600 text-justify leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: isExpanded ? fullContent : previewContent }}
                      />
                      <button
                        onClick={() => toggleArticleExpand(page.id)}
                        className="mt-4 inline-flex items-center gap-2 text-gold-600 font-semibold hover:text-gold-700 transition"
                      >
                        {isExpanded ? "Sembunyikan ↑" : "Baca Selengkapnya →"}
                      </button>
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
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1) forwards;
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
        /* Warna emas custom */
        .bg-gold-50 { background-color: #FEF9E6; }
        .bg-gold-100 { background-color: #FEF0C0; }
        .bg-gold-200 { background-color: #FDE68A; }
        .bg-gold-300 { background-color: #FCD34D; }
        .bg-gold-400 { background-color: #FBBF24; }
        .bg-gold-500 { background-color: #F59E0B; }
        .bg-gold-600 { background-color: #D4AF37; }
        .bg-gold-700 { background-color: #B8860B; }
        .bg-gold-800 { background-color: #926D1C; }
        .bg-gold-900 { background-color: #6B4E0A; }
        .text-gold-400 { color: #FBBF24; }
        .text-gold-500 { color: #F59E0B; }
        .text-gold-600 { color: #D4AF37; }
        .text-gold-700 { color: #B8860B; }
        .border-gold-400 { border-color: #FBBF24; }
        .border-gold-200 { border-color: #FDE68A; }
        .hover\\:border-gold-200:hover { border-color: #FDE68A; }
        .hover\\:bg-gold-700:hover { background-color: #B8860B; }
        .hover\\:text-gold-700:hover { color: #B8860B; }
        .from-gold-400 { --tw-gradient-from: #FBBF24; }
        .to-amber-300 { --tw-gradient-to: #FCD34D; }
      `}</style>
    </main>
  );
}