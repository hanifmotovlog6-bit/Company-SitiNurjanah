// app/about/page.tsx
"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import {
  getAboutData,
  parseValues,
  formatMission,
  AboutData,
  AboutValue,
} from "@/lib/aboutService";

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

const RevealSection = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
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

// ========== LOADING STATE ==========
const LoadingSpinner = () => (
  <div className="flex justify-center items-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-600"></div>
  </div>
);

export default function AboutPage() {
  const [aboutData, setAboutData] = useState<AboutData | null>(null);
  const [loading, setLoading] = useState(true);
  const [values, setValues] = useState<AboutValue[]>([
    {
      title: "Integritas Tanpa Tawar",
      description:
        "Kami menjunjung tinggi kejujuran, transparansi, dan komitmen terhadap setiap klien.",
      icon: "⚖️",
    },
    {
      title: "Inovasi Berkelanjutan",
      description:
        "Terus beradaptasi dengan tren bisnis global dan teknologi terbaru untuk solusi terbaik.",
      icon: "💡",
    },
    {
      title: "Kolaborasi Strategis",
      description:
        "Membangun kemitraan jangka panjang dengan klien sebagai mitra, bukan sekadar vendor.",
      icon: "🤝",
    },
  ]);
  const [missionList, setMissionList] = useState<string[]>([
    "Memberikan solusi konsultasi yang terukur dan berbasis data untuk setiap klien.",
    "Meningkatkan kapasitas bisnis melalui pendekatan yang adaptif dan inovatif.",
    "Menjadi mitra terpercaya dalam transformasi digital dan strategi pertumbuhan.",
    "Membangun ekosistem bisnis yang berkelanjutan melalui kolaborasi lintas sektor.",
  ]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const data = await getAboutData();
      setAboutData(data);

      if (data) {
        let parsedValues = parseValues(data.values);
        if (!Array.isArray(parsedValues) || parsedValues.length === 0) {
          parsedValues = [
            {
              title: "Integritas Tanpa Tawar",
              description:
                "Kami menjunjung tinggi kejujuran, transparansi, dan komitmen terhadap setiap klien.",
              icon: "⚖️",
            },
            {
              title: "Inovasi Berkelanjutan",
              description:
                "Terus beradaptasi dengan tren bisnis global dan teknologi terbaru untuk solusi terbaik.",
              icon: "💡",
            },
            {
              title: "Kolaborasi Strategis",
              description:
                "Membangun kemitraan jangka panjang dengan klien sebagai mitra, bukan sekadar vendor.",
              icon: "🤝",
            },
          ];
        }
        setValues(parsedValues);

        let parsedMission = formatMission(data.mission);
        if (
          !Array.isArray(parsedMission) ||
          parsedMission.length === 0 ||
          (parsedMission.length === 1 && parsedMission[0] === "")
        ) {
          parsedMission = [
            "Memberikan solusi konsultasi yang terukur dan berbasis data untuk setiap klien.",
            "Meningkatkan kapasitas bisnis melalui pendekatan yang adaptif dan inovatif.",
            "Menjadi mitra terpercaya dalam transformasi digital dan strategi pertumbuhan.",
            "Membangun ekosistem bisnis yang berkelanjutan melalui kolaborasi lintas sektor.",
          ];
        }
        setMissionList(parsedMission);
      }

      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!aboutData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Data Tidak Ditemukan
          </h1>
          <p className="text-gray-600">Silakan hubungi administrator.</p>
        </div>
      </div>
    );
  }

  const safeValues = Array.isArray(values) ? values : [];
  const safeMissionList = Array.isArray(missionList) ? missionList : [];

  return (
    <main className="bg-white overflow-hidden font-sans">
      {/* ========== HERO SECTION ========== */}
      <section className="relative w-full py-16 md:py-24 bg-gradient-to-br from-white via-gold-50/40 to-white">
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gold-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-gold-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            {/* Foto dengan overlay emas */}
            <div className="md:w-5/12">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-gold-400 to-gold-600 rounded-2xl blur-xl opacity-70 group-hover:opacity-100 transition duration-500"></div>
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=600&fit=crop"
                    alt="Tentang KonsultasiEmas"
                    className="w-full h-auto object-cover aspect-square"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-gold-900/30 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>

            {/* Teks */}
            <div className="md:w-7/12 text-center md:text-left">
              <div className="inline-block px-4 py-1 rounded-full bg-gold-100 text-gold-700 text-sm font-semibold tracking-wide mb-5 border border-gold-300 shadow-sm">
                ✦ Tentang Kami ✦
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 leading-tight">
                {aboutData.hero_title}
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                {aboutData.hero_subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-5 justify-center md:justify-start">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-gold-600 hover:bg-gold-700 text-white px-7 py-3 rounded-full font-semibold transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 active:scale-95"
                >
                  Hubungi Kami <span>→</span>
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

      {/* ========== DESKRIPSI PERUSAHAAN ========== */}
      <RevealSection>
        <section className="w-full py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="text-gold-600 font-semibold tracking-wide uppercase text-sm">
                Perjalanan Kami
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
                Evolusi Menuju Keunggulan
              </h2>
              <div className="w-20 h-0.5 bg-gold-500 mx-auto mt-4 rounded-full"></div>
            </div>
            <div className="prose prose-lg text-gray-700 mx-auto text-justify leading-relaxed space-y-6">
              <p className="text-xl text-gold-700 font-medium italic text-center">
                "Bukan sekadar konsultan. Kami adalah mitra strategis yang
                berkomitmen pada pertumbuhan bisnis Anda."
              </p>
              <div
                className="text-gray-600 leading-loose"
                dangerouslySetInnerHTML={{
                  __html: aboutData.description.replace(/\n/g, "<br/>"),
                }}
              />
            </div>
          </div>
        </section>
      </RevealSection>

      {/* ========== VISI & MISI ========== */}
      <RevealSection>
        <section className="w-full py-20 bg-gradient-to-b from-gold-50/60 to-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-gold-600 font-semibold tracking-wide uppercase text-sm">
                Arahan Strategis
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
                Visi & Misi
              </h2>
              <div className="w-20 h-0.5 bg-gold-500 mx-auto mt-4 rounded-full"></div>
              <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
                Landasan kami dalam memberikan pelayanan terbaik
              </p>
            </div>

            <div className="space-y-12">
              {/* Visi */}
              <div className="border-l-4 border-gold-500 pl-8 md:pl-10 py-2 bg-white/70 rounded-r-2xl shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center group-hover:bg-gold-600 transition">
                    <svg
                      className="w-6 h-6 text-gold-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-800">
                    Visi Kami
                  </h3>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed pl-16">
                  {aboutData.vision}
                </p>
              </div>

              {/* Misi */}
              <div className="border-l-4 border-gold-300 pl-8 md:pl-10 py-2 bg-white/40 rounded-r-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gold-50 rounded-full flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-gold-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-800">
                    Misi Kami
                  </h3>
                </div>
                <div className="pl-16 space-y-3">
                  {safeMissionList.map((item, index) => (
                    <div
                      key={index}
                      className="flex gap-3 group cursor-default transition-all duration-200 hover:translate-x-1"
                    >
                      <span className="text-gold-500 font-bold text-lg mt-0.5 group-hover:text-gold-700">
                        {(index + 1).toString().padStart(2, "0")}.
                      </span>
                      <span className="text-gray-600 leading-relaxed flex-1 group-hover:text-gray-800">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* ========== NILAI-NILAI PERUSAHAAN ========== */}
      <RevealSection>
        <section className="w-full py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-gold-600 font-semibold tracking-wide uppercase text-sm">
                Landasan Kami
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
                Nilai-Nilai Perusahaan
              </h2>
              <div className="w-20 h-0.5 bg-gold-500 mx-auto mt-4 rounded-full"></div>
              <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
                Prinsip yang memandu setiap langkah kami
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {safeValues.map((value, index) => (
                <div
                  key={index}
                  className="group bg-white rounded-2xl p-8 transition-all duration-300 border border-gray-100 hover:border-gold-300 hover:shadow-xl hover:-translate-y-1 cursor-default"
                >
                  <div className="w-16 h-16 bg-gold-100 rounded-2xl flex items-center justify-center text-3xl mb-5 transition-all duration-300 group-hover:bg-gold-600 group-hover:shadow-md">
                    <span className="transition-colors duration-300 group-hover:text-white">
                      {value.icon}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3 transition-colors duration-300 group-hover:text-gold-700">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </RevealSection>
    </main>
  );
}