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
      icon: "✉️",
      title: "Email Resmi",
      detail: "hello@perusahaan.com",
      sub: "support@perusahaan.com",
      action: "mailto:hello@perusahaan.com",
      cta: "Kirim Email"
    },
    {
      icon: "💬",
      title: "WhatsApp Business",
      detail: "+62 812-3456-7890",
      sub: "Respons cepat dalam 15 menit",
      action: "https://wa.me/6281234567890",
      cta: "Chat Sekarang"
    },
    {
      icon: "📍",
      title: "Kantor Pusat",
      detail: "ICE BSD City, Tangerang",
      sub: "Gedung Perkantoran, Lantai 5",
      action: "https://maps.google.com/?q=ICE+BSD",
      cta: "Lihat Peta"
    }
  ];

  return (
    <main className="bg-white overflow-hidden font-sans">
      {/* ========== HERO SECTION ========== */}
      <section className="relative w-full">
        <div className="relative h-[50vh] md:h-[60vh] w-full overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1600&q=80')`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 pb-16 md:pb-24 px-6 md:px-12 lg:px-24">
            <div className="max-w-3xl">
              <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-semibold tracking-wide mb-5 border border-white/30">
                ✦ Hubungi Kami ✦
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight drop-shadow-2xl">
                Mari <span className="text-red-400">Berkolaborasi</span>
              </h1>
              <p className="text-base md:text-xl text-white/90 max-w-2xl leading-relaxed">
                Tim kami siap mendengar ide, pertanyaan, atau kebutuhan bisnis Anda.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== KONTAK INFO - LAYOUT LIST ELEGAN ========== */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-red-600 font-semibold tracking-wide uppercase text-sm">Kontak Kami</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">Terhubung Dengan Kami</h2>
            <div className="w-16 h-0.5 bg-red-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Pilih saluran yang paling nyaman untuk Anda. Kami siap membantu 24/7.
            </p>
          </div>

          <div className="divide-y divide-gray-100">
            {contactInfo.map((item, idx) => (
              <div key={idx} className="py-8 first:pt-0 last:pb-0 group">
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-red-600 transition-colors duration-300">
                      <span className="group-hover:scale-110 transition-transform inline-block">
                        {item.icon}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-1">{item.title}</h3>
                    <p className="text-gray-800 font-medium">{item.detail}</p>
                    <p className="text-gray-500 text-sm">{item.sub}</p>
                  </div>
                  <div className="flex-shrink-0">
                    <a
                      href={item.action}
                      target={item.action.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 border border-red-300 text-red-600 rounded-full hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-300 text-sm font-semibold"
                    >
                      {item.cta}
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FORM KONTAK DAN PETA ICE BSD ========== */}
      <section className="w-full py-20 bg-gradient-to-b from-red-50/30 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Form Section */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <div className="mb-6">
                <span className="text-red-600 text-sm font-semibold uppercase tracking-wide">Kirim Pesan</span>
                <h3 className="text-2xl font-bold text-gray-800 mt-1">Ada pertanyaan?</h3>
                <div className="w-12 h-0.5 bg-red-500 mt-3 rounded-full"></div>
              </div>
              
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
                    className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition"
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
                    className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition"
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
                    className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition resize-none"
                    placeholder="Tulis pesan Anda di sini..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-xl transition transform hover:scale-[1.02] disabled:bg-gray-400 disabled:hover:scale-100 shadow-md"
                >
                  {loading ? "Mengirim..." : "Kirim Pesan →"}
                </button>
              </form>
            </div>

            {/* Map Section - ICE BSD */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
              <div className="h-full flex flex-col">
                <div className="bg-red-600 px-6 py-4">
                  <h3 className="text-white font-bold text-xl">Kantor Pusat</h3>
                  <p className="text-red-100 text-sm mt-1">ICE BSD City, Tangerang Selatan</p>
                </div>
                <div className="flex-1 min-h-[300px] bg-gray-100">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.123456789!2d106.649123!3d-6.302456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d2e5c5c5c5%3A0x5e5e5e5e5e5e5e5e!2sICE%20BSD%20City!5e0!3m2!1sen!2sid!4v1234567890!5m2!1sen!2sid"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: 300 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="ICE BSD Office Location"
                  ></iframe>
                </div>
                <div className="bg-gray-50 px-6 py-3 border-t border-gray-100">
                  <p className="text-sm text-gray-600 flex items-center gap-2">
                    <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Kawasan ICE BSD, Gedung Perkantoran Lantai 5
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== SOSIAL MEDIA & JAM OPERASIONAL ========== */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Sosial Media */}
            <div>
              <div className="text-center md:text-left">
                <span className="text-red-600 font-semibold tracking-wide uppercase text-sm">Ikuti Kami</span>
                <h3 className="text-2xl font-bold text-gray-800 mt-2">Media Sosial</h3>
                <div className="w-12 h-0.5 bg-red-500 mt-3 rounded-full md:mx-0 mx-auto"></div>
              </div>
              <div className="flex justify-center md:justify-start gap-5 mt-6">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="group">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-red-600 transition-colors duration-300">
                    <svg className="w-5 h-5 text-gray-600 group-hover:text-white transition" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/>
                    </svg>
                  </div>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="group">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-red-600 transition-colors duration-300">
                    <svg className="w-5 h-5 text-gray-600 group-hover:text-white transition" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z"/>
                    </svg>
                  </div>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="group">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-red-600 transition-colors duration-300">
                    <svg className="w-5 h-5 text-gray-600 group-hover:text-white transition" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.937 4.937 0 004.604 3.417 9.868 9.868 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0021.683-11.735c0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                  </div>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="group">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-red-600 transition-colors duration-300">
                    <svg className="w-5 h-5 text-gray-600 group-hover:text-white transition" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </div>
                </a>
              </div>
            </div>

            {/* Jam Operasional */}
            <div>
              <div className="text-center md:text-left">
                <span className="text-red-600 font-semibold tracking-wide uppercase text-sm">Jam Layanan</span>
                <h3 className="text-2xl font-bold text-gray-800 mt-2">Operasional</h3>
                <div className="w-12 h-0.5 bg-red-500 mt-3 rounded-full md:mx-0 mx-auto"></div>
              </div>
              <div className="mt-6 space-y-3">
                <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <span className="text-gray-600">Senin - Jumat</span>
                  <span className="font-semibold text-gray-800">09:00 - 18:00</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <span className="text-gray-600">Sabtu</span>
                  <span className="font-semibold text-gray-800">09:00 - 15:00</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <span className="text-gray-600">Minggu & Hari Libur</span>
                  <span className="font-semibold text-gray-800">Tutup</span>
                </div>
                <div className="mt-4 p-4 bg-red-50 rounded-xl">
                  <p className="text-sm text-red-700 text-center">
                    📞 Untuk layanan darurat di luar jam operasional, hubungi via WhatsApp.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== CTA BOTTOM ========== */}
      <section className="bg-red-700 text-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Butuh bantuan lebih cepat?</h2>
          <p className="text-red-100 mb-6">Hubungi tim customer service kami langsung via WhatsApp</p>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-red-700 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-red-50 transition transform hover:scale-105"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.967-.94 1.165-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.15-.173.2-.298.3-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.075 4.487.708.306 1.261.489 1.692.624.712.227 1.359.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            </svg>
            Chat via WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}