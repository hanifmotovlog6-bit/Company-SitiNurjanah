// app/contact/page.tsx
"use client";

import { useState } from "react";
import api from "@/lib/api";
import Link from "next/link";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<{ type: "success" | "error" | null; message: string }>({
    type: null,
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/contact", form);
      setStatus({ type: "success", message: "Pesan berhasil dikirim. Terima kasih!" });
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus({ type: "error", message: "Gagal mengirim pesan. Silakan coba lagi." });
    } finally {
      setLoading(false);
    }
  };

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
            📞 Hubungi Kami
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Siap <span className="text-cyan-300">Melayani Anda</span>
          </h1>
          <p className="text-lg md:text-xl text-cyan-100 max-w-2xl mx-auto">
            Ada pertanyaan, pesanan khusus, atau kolaborasi? Tim CyanBites siap membantu.
          </p>
        </div>
      </section>

      {/* Info Kontak dalam Grid 3 Kolom (Card interaktif) */}
      <section className="w-full py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Email */}
            <div className="group bg-cyan-50 rounded-2xl p-6 text-center hover:shadow-xl transition-all hover:-translate-y-2 border border-cyan-100">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md group-hover:scale-110 transition">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-cyan-900 mb-2">Email</h3>
              <a href="mailto:hello@cyanbites.com" className="text-cyan-700 hover:text-cyan-500 transition">hello@cyanbites.com</a>
              <p className="text-gray-500 text-sm mt-2">Balas dalam 1x24 jam</p>
            </div>
            {/* WhatsApp */}
            <div className="group bg-cyan-50 rounded-2xl p-6 text-center hover:shadow-xl transition-all hover:-translate-y-2 border border-cyan-100">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md group-hover:scale-110 transition">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-cyan-900 mb-2">WhatsApp</h3>
              <a href="https://wa.me/6281234567890" className="text-cyan-700 hover:text-cyan-500 transition">+62 812-3456-7890</a>
              <p className="text-gray-500 text-sm mt-2">Chat langsung dengan CS</p>
            </div>
            {/* Alamat & Jam */}
            <div className="group bg-cyan-50 rounded-2xl p-6 text-center hover:shadow-xl transition-all hover:-translate-y-2 border border-cyan-100">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md group-hover:scale-110 transition">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-cyan-900 mb-2">Outlet CyanBites</h3>
              <p className="text-cyan-700">Jl. Kuliner No. 45, Jakarta Selatan</p>
              <p className="text-gray-500 text-sm mt-2">Buka: 10:00 - 22:00 (Weekend s/d 23:00)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Kontak Full Width dengan Desain Modern */}
      <section className="w-full py-16 bg-cyan-50/30">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 border border-cyan-100">
            <div className="text-center mb-8">
              <span className="text-cyan-600 font-semibold tracking-wide uppercase text-sm">Kirim Pesan</span>
              <h2 className="text-3xl md:text-4xl font-bold text-cyan-900 mt-2">Ada yang bisa kami bantu?</h2>
              <div className="w-20 h-0.5 bg-cyan-500 mx-auto mt-3 rounded-full"></div>
              <p className="text-gray-500 mt-4">Isi form di bawah, tim kami akan merespon secepatnya.</p>
            </div>
            {status.type && (
              <div className={`mb-6 p-4 rounded-xl ${status.type === "success" ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
                {status.message}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-medium text-gray-700 mb-2">Nama Lengkap</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition"
                    placeholder="Nama kamu"
                  />
                </div>
                <div>
                  <label className="block font-medium text-gray-700 mb-2">Alamat Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition"
                    placeholder="kamu@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block font-medium text-gray-700 mb-2">Pesan</label>
                <textarea
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition"
                  placeholder="Tulis pesan atau pertanyaanmu..."
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white font-semibold py-3 rounded-xl transition transform hover:scale-[1.02] disabled:bg-gray-400 disabled:hover:scale-100 shadow-md"
              >
                {loading ? "Mengirim..." : "Kirim Pesan →"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Sosial Media & Kolaborasi */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-cyan-600 font-semibold tracking-wide uppercase text-sm">Stay Connected</span>
            <h2 className="text-4xl md:text-5xl font-bold text-cyan-900 mt-2">Ikuti Perjalanan Rasa Kami</h2>
            <div className="w-20 h-0.5 bg-cyan-500 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="prose prose-lg text-gray-600 mx-auto text-center leading-relaxed">
            <p className="text-lg">
              Dapatkan info menu terbaru, promo spesial, dan behind the scenes hanya di media sosial CyanBites.
            </p>
            <div className="flex justify-center gap-6 mt-6">
              <a href="https://instagram.com/cyanbites" target="_blank" rel="noopener noreferrer" className="text-cyan-600 hover:text-cyan-800 transition transform hover:scale-110">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/></svg>
              </a>
              <a href="https://tiktok.com/@cyanbites" target="_blank" rel="noopener noreferrer" className="text-cyan-600 hover:text-cyan-800 transition transform hover:scale-110">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v3.03c-1.49-.05-2.97-.45-4.3-1.17-.96-.52-1.81-1.19-2.54-1.99v6.96c.02 2.05-1.26 3.98-3.19 4.82-1.93.84-4.15.47-5.64-.86-1.49-1.33-2.14-3.46-1.62-5.36.52-1.9 2.13-3.36 4.06-3.67.66-.1 1.34-.03 1.98.19v3.04c-.29-.08-.6-.11-.9-.09-1.03.06-1.98.58-2.57 1.41-.59.83-.79 1.9-.53 2.9.26 1 .99 1.85 1.96 2.28.97.43 2.08.37 2.99-.18.91-.55 1.51-1.51 1.59-2.59.03-.57.03-1.14.03-1.71.01-5.46-.02-10.91.02-16.37z"/></svg>
              </a>
              <a href="https://twitter.com/cyanbites" target="_blank" rel="noopener noreferrer" className="text-cyan-600 hover:text-cyan-800 transition transform hover:scale-110">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.937 4.937 0 004.604 3.417 9.868 9.868 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0021.683-11.735c0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
            </div>
            <p className="mt-8 text-gray-500 italic">
              "Kolaborasi? Brand partnership? Atau sekadar ingin ngobrol tentang makanan? Hubungi kami sekarang!"
            </p>
            <div className="mt-8">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-cyan-600 hover:text-cyan-800 font-semibold transition"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}