// components/Footer.tsx
"use client";
import Link from "next/link";
import { useState } from "react";

export default function Footer() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  return (
    <footer className="bg-gradient-to-b from-white to-cyan-50 border-t border-cyan-100">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        {/* Bagian Atas: Brand + Statistik Interaktif (tanpa newsletter/kupon) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 pb-10 border-b border-cyan-200/50">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-cyan-400 rounded-full blur-md opacity-60"></div>
                <div className="relative w-10 h-10 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-full flex items-center justify-center shadow-md">
                  {/* SVG Burger Icon */}
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4a4 4 0 00-4 4v2h8V8a4 4 0 00-4-4zM4 12h16v2H4v-2zm2 4h12v2H6v-2z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16h16v2H4z" />
                  </svg>
                </div>
              </div>
              <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-700 to-cyan-500 bg-clip-text text-transparent">
                CyanBites
              </span>
            </div>
            <p className="text-gray-600 leading-relaxed max-w-md">
              Rasa cepat saji premium, bahan segar, dan pelayanan tercepat. 
              Dari dapur kami ke meja Anda dalam hitungan menit.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-cyan-600">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                4.9 (1.2k+ ulasan)
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Bersertifikat Halal
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Delivery 15 Menit
              </span>
            </div>
          </div>

          {/* Interaktif: Jam Operasional & Status Buka/Tutup (Live) */}
          <div className="bg-white rounded-2xl p-6 shadow-md border border-cyan-100">
            <div className="flex items-center gap-3 mb-3">
              <svg className="w-6 h-6 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-cyan-800 font-bold text-lg">Jam Operasional</h3>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-gray-800 font-semibold">Senin - Kamis</span>
                <span className="text-gray-900 font-bold">10:00 - 22:00</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-800 font-semibold">Jumat - Sabtu</span>
                <span className="text-gray-900 font-bold">10:00 - 23:00</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-800 font-semibold">Minggu</span>
                <span className="text-gray-900 font-bold">11:00 - 21:00</span>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-cyan-100">
              <div className="flex items-center gap-2 text-sm">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-green-600 font-medium">Buka sekarang</span>
                <span className="text-gray-400">— siap melayani Anda!</span>
              </div>
            </div>
          </div>
        </div>

        {/* Link Grid - 4 kolom dengan interaksi hover */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-12">
          {/* Tentang Kami */}
          <div>
            <h3 className="text-cyan-800 font-bold text-lg mb-4 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Tentang
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/about" className="text-gray-600 hover:text-cyan-600 transition flex items-center gap-1 group">
                  Cerita Kami 
                  <svg className="w-3 h-3 opacity-0 group-hover:opacity-100 transition translate-x-0 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-600 hover:text-cyan-600 transition flex items-center gap-1 group">
                  Menu Spesial
                  <svg className="w-3 h-3 opacity-0 group-hover:opacity-100 transition translate-x-0 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-gray-600 hover:text-cyan-600 transition flex items-center gap-1 group">
                  Galeri Makanan
                  <svg className="w-3 h-3 opacity-0 group-hover:opacity-100 transition translate-x-0 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-cyan-600 transition flex items-center gap-1 group">
                  Hubungi Kami
                  <svg className="w-3 h-3 opacity-0 group-hover:opacity-100 transition translate-x-0 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </Link>
              </li>
            </ul>
          </div>

          {/* Layanan */}
          <div>
            <h3 className="text-cyan-800 font-bold text-lg mb-4 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
              Layanan
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-gray-600">
                <svg className="w-4 h-4 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Dine In & Take Away
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <svg className="w-4 h-4 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Delivery 15 Menit
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <svg className="w-4 h-4 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Katering Acara
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <svg className="w-4 h-4 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Loyalty Program
              </li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="text-cyan-800 font-bold text-lg mb-4 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              Kontak
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3 text-gray-600">
                <svg className="w-4 h-4 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                <a href="mailto:hello@cyanbites.com" className="hover:text-cyan-600">hello@cyanbites.com</a>
              </li>
              <li className="flex items-center gap-3 text-gray-600">
                <svg className="w-4 h-4 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                <a href="https://wa.me/6281234567890" className="hover:text-cyan-600">+62 812-3456-7890</a>
              </li>
              <li className="flex items-start gap-3 text-gray-600">
                <svg className="w-4 h-4 text-cyan-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <span>Jl. Kuliner No. 45, Jakarta Selatan</span>
              </li>
            </ul>
          </div>

          {/* Social Media & Interaksi */}
          <div>
            <h3 className="text-cyan-800 font-bold text-lg mb-4 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              Ikuti Kami
            </h3>
            <div className="flex gap-4 mb-6">
              <a href="https://instagram.com/cyanbites" target="_blank" rel="noopener noreferrer" className="text-cyan-500 hover:text-cyan-700 transition transform hover:scale-110 duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a href="https://tiktok.com/@cyanbites" target="_blank" rel="noopener noreferrer" className="text-cyan-500 hover:text-cyan-700 transition transform hover:scale-110 duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v3.03c-1.49-.05-2.97-.45-4.3-1.17-.96-.52-1.81-1.19-2.54-1.99v6.96c.02 2.05-1.26 3.98-3.19 4.82-1.93.84-4.15.47-5.64-.86-1.49-1.33-2.14-3.46-1.62-5.36.52-1.9 2.13-3.36 4.06-3.67.66-.1 1.34-.03 1.98.19v3.04c-.29-.08-.6-.11-.9-.09-1.03.06-1.98.58-2.57 1.41-.59.83-.79 1.9-.53 2.9.26 1 .99 1.85 1.96 2.28.97.43 2.08.37 2.99-.18.91-.55 1.51-1.51 1.59-2.59.03-.57.03-1.14.03-1.71.01-5.46-.02-10.91.02-16.37z"/></svg>
              </a>
              <a href="https://twitter.com/cyanbites" target="_blank" rel="noopener noreferrer" className="text-cyan-500 hover:text-cyan-700 transition transform hover:scale-110 duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.937 4.937 0 004.604 3.417 9.868 9.868 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0021.683-11.735c0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
            </div>
            <div className="mt-2 text-sm text-gray-500">
              <p>Tag <span className="text-cyan-600 font-medium">#CyanBites</span> untuk dipromosikan</p>
              <div className="flex gap-2 mt-3">
                <span className="px-2 py-1 bg-cyan-100 rounded-full text-xs text-cyan-700">#FastFoodPremium</span>
                <span className="px-2 py-1 bg-cyan-100 rounded-full text-xs text-cyan-700">#RasaBahagia</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright dengan icon SVG dan animasi hover */}
        <div className="border-t border-cyan-200/50 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-cyan-600">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            <p>&copy; {new Date().getFullYear()} CyanBites — Rasa Bahagia Setiap Gigitan.</p>
          </div>
          <div className="flex gap-6 mt-2 md:mt-0">
            <Link href="/privacy" className="hover:text-cyan-800 transition flex items-center gap-1 group">
              Kebijakan Privasi
              <svg className="w-3 h-3 opacity-0 group-hover:opacity-100 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            </Link>
            <Link href="/terms" className="hover:text-cyan-800 transition">Syarat & Ketentuan</Link>
            <Link href="/faq" className="hover:text-cyan-800 transition">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}