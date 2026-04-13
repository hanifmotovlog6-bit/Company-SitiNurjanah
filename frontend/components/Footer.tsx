// components/Footer.tsx
"use client";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black text-gray-300 overflow-hidden">
      {/* Decorative gold line top */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        {/* Main grid: 4 kolom (logo+deskripsi, links, links, kontak) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gold-600 rounded-lg flex items-center justify-center shadow-lg">
                <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="text-white text-xl font-bold tracking-tight">Konsultasi<span className="text-gold-500">Emas</span></span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed pr-4">
              Mitra strategis Anda dalam transformasi bisnis. Solusi premium berbasis data untuk keunggulan kompetitif.
            </p>
            <div className="flex gap-3 pt-2">
              <a href="#" className="text-gray-500 hover:text-gold-500 transition transform hover:scale-110">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/></svg>
              </a>
              <a href="#" className="text-gray-500 hover:text-gold-500 transition transform hover:scale-110">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z"/></svg>
              </a>
              <a href="#" className="text-gray-500 hover:text-gold-500 transition transform hover:scale-110">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.937 4.937 0 004.604 3.417 9.868 9.868 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0021.683-11.735c0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 tracking-wide">Jelajahi</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-gold-500 transition flex items-center gap-1 group">Tentang Kami <span className="opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1">→</span></Link></li>
              <li><Link href="/services" className="hover:text-gold-500 transition flex items-center gap-1 group">Layanan <span className="opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1">→</span></Link></li>
              <li><Link href="/portfolio" className="hover:text-gold-500 transition flex items-center gap-1 group">Portofolio <span className="opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1">→</span></Link></li>
              <li><Link href="/contact" className="hover:text-gold-500 transition flex items-center gap-1 group">Kontak <span className="opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1">→</span></Link></li>
            </ul>
          </div>

          {/* Layanan */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 tracking-wide">Layanan</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services/strategy" className="hover:text-gold-500 transition">Strategi Bisnis</Link></li>
              <li><Link href="/services/consulting" className="hover:text-gold-500 transition">Konsultasi Manajemen</Link></li>
              <li><Link href="/services/digital" className="hover:text-gold-500 transition">Transformasi Digital</Link></li>
              <li><Link href="/services/training" className="hover:text-gold-500 transition">Pelatihan Eksekutif</Link></li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 tracking-wide">Kantor Pusat</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <svg className="w-4 h-4 text-gold-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <span className="text-gray-400">Menara BNI, Lantai 28, Jakarta Pusat</span>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                <a href="tel:+6281234567890" className="hover:text-gold-500 transition">+62 812-3456-7890</a>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                <a href="mailto:hello@konsultasiemas.com" className="hover:text-gold-500 transition">hello@konsultasiemas.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar dengan garis emas */}
        <div className="mt-16 pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-3">
          <p>© {currentYear} KonsultasiEmas — All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-gold-500 transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold-500 transition">Terms of Service</Link>
            <Link href="/cookies" className="hover:text-gold-500 transition">Cookie Settings</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}