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

  const contactInfo = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: "Email Resmi",
      detail: "hello@konsultasiemas.com",
      sub: "support@konsultasiemas.com",
      action: "mailto:hello@konsultasiemas.com",
      cta: "Kirim Email"
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      title: "WhatsApp Business",
      detail: "+62 812-3456-7890",
      sub: "Respons cepat dalam 15 menit",
      action: "https://wa.me/6281234567890",
      cta: "Chat Sekarang"
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: "Kantor Pusat",
      detail: "ICE BSD City, Tangerang",
      sub: "Gedung Perkantoran, Lantai 5",
      action: "https://maps.google.com/?q=ICE+BSD",
      cta: "Lihat Peta"
    }
  ];

  return (
    <main className="bg-white overflow-hidden font-sans">
      {/* ========== HERO SECTION - BANNER FOTO DENGAN TEKS TIMPA ========== */}
      <section className="relative w-full h-[60vh] md:h-[70vh] bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1600&q=80')" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-gold-900/60 to-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-semibold tracking-wide mb-5 border border-white/30">
              ✦ Hubungi Kami ✦
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight drop-shadow-2xl">
              Mari <span className="text-gold-300">Berkolaborasi</span>
            </h1>
            <p className="text-base md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Tim kami siap mendengar ide, pertanyaan, atau kebutuhan bisnis Anda.
            </p>
          </div>
        </div>
      </section>

      {/* ========== KONTAK INFO - 3 CARD HORIZONTAL ========== */}
      <section className="w-full py-20 bg-white relative -mt-10 z-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactInfo.map((item, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 hover:border-gold-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-gold-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-gold-600 transition-colors duration-300">
                  <div className="text-gold-600 group-hover:text-white transition-colors">
                    {item.icon}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-1">{item.title}</h3>
                <p className="text-gray-800 font-medium">{item.detail}</p>
                <p className="text-gray-500 text-sm mb-4">{item.sub}</p>
                <a
                  href={item.action}
                  target={item.action.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-gold-600 font-semibold text-sm group-hover:text-gold-700 transition"
                >
                  {item.cta}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FORM KONTAK & GAMBAR ORANG TELEPON ========== */}
      <section className="w-full py-20 bg-gradient-to-b from-gold-50/30 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-gold-600 font-semibold tracking-wide uppercase text-sm">Kirim Pesan</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">Tanyakan Apa Saja</h2>
            <div className="w-20 h-0.5 bg-gold-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Isi form di bawah, tim kami akan merespon dalam waktu 1x24 jam.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-stretch">
            {/* Form Section */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gold-100 hover:border-gold-300 transition-all">
              {status.type && (
                <div className={`mb-6 p-4 rounded-xl ${status.type === "success" ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
                  {status.message}
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition"
                    placeholder="Nama Anda"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Alamat Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition"
                    placeholder="email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pesan</label>
                  <textarea
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition resize-none"
                    placeholder="Tulis pesan Anda di sini..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gold-600 hover:bg-gold-700 text-white font-semibold py-3 rounded-xl transition transform hover:scale-[1.02] disabled:bg-gray-400 disabled:hover:scale-100 shadow-md"
                >
                  {loading ? "Mengirim..." : "Kirim Pesan →"}
                </button>
              </form>
            </div>

            {/* Gambar Orang Telepon + Info Kontak */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gold-100 flex flex-col">
              <div className="relative h-64 md:h-80 overflow-hidden bg-gold-50">
                <img
                  src="https://miro.medium.com/0*oc4oJs_ZgsFiCiH0.jpg"
                  alt="Customer service sedang melayani telepon"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-4">
                  <span className="text-white text-sm font-semibold bg-gold-600/80 px-3 py-1 rounded-full">Tim siap membantu Anda</span>
                </div>
              </div>
              <div className="p-6 flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gold-100 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Hubungi langsung</p>
                    <p className="font-semibold text-gray-800">+62 812-3456-7890 (WhatsApp)</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gold-100 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Jam operasional</p>
                    <p className="font-semibold text-gray-800">Senin - Jumat: 09.00 - 18.00</p>
                    <p className="text-sm text-gray-600">Sabtu: 09.00 - 15.00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== SOSIAL MEDIA & CTA ========== */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Sosial Media dengan SVG icons */}
            <div className="text-center md:text-left">
              <div className="inline-block px-3 py-1 bg-gold-100 text-gold-700 rounded-full text-sm font-semibold mb-4">
                Ikuti Kami
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Media Sosial</h3>
              <div className="w-12 h-0.5 bg-gold-500 mt-3 rounded-full md:mx-0 mx-auto"></div>
              <div className="flex justify-center md:justify-start gap-5 mt-6">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="group">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-gold-600 transition-all duration-300 group-hover:scale-110">
                    <svg className="w-5 h-5 text-gray-600 group-hover:text-white transition" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/>
                    </svg>
                  </div>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="group">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-gold-600 transition-all duration-300 group-hover:scale-110">
                    <svg className="w-5 h-5 text-gray-600 group-hover:text-white transition" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z"/>
                    </svg>
                  </div>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="group">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-gold-600 transition-all duration-300 group-hover:scale-110">
                    <svg className="w-5 h-5 text-gray-600 group-hover:text-white transition" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.937 4.937 0 004.604 3.417 9.868 9.868 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0021.683-11.735c0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                  </div>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="group">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-gold-600 transition-all duration-300 group-hover:scale-110">
                    <svg className="w-5 h-5 text-gray-600 group-hover:text-white transition" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </div>
                </a>
              </div>
              <p className="text-gray-500 text-sm mt-6">
                Dapatkan update terbaru dan tips bisnis dari kami.
              </p>
            </div>

            {/* CTA WhatsApp */}
            <div className="text-center md:text-left">
              <div className="inline-block px-3 py-1 bg-gold-100 text-gold-700 rounded-full text-sm font-semibold mb-4">
                Butuh Cepat?
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Hubungi via WhatsApp</h3>
              <div className="w-12 h-0.5 bg-gold-500 mt-3 rounded-full md:mx-0 mx-auto"></div>
              <p className="text-gray-600 mt-4">
                Tim customer service kami siap membantu Anda dengan respons cepat.
              </p>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 mt-6 bg-gold-600 hover:bg-gold-700 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.967-.94 1.165-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.15-.173.2-.298.3-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.075 4.487.708.306 1.261.489 1.692.624.712.227 1.359.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                </svg>
                Chat Sekarang
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========== BANNER LOKASI RINGKAS ========== */}
    </main>
  );
}