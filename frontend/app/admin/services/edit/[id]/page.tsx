'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';

export default function EditService() {
  const router = useRouter();
  const { id } = useParams();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
      return;
    }

    const fetchService = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/services/${id}`);
        if (!res.ok) throw new Error('Gagal memuat data');
        const data = await res.json();
        const service = data.data;
        setTitle(service.title || '');
        setDescription(service.description || '');
        setIcon(service.icon || '');
      } catch (err: any) {
        setError(err.message);
      } finally {
        setFetching(false);
      }
    };
    fetchService();
  }, [id, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:8000/api/admin/services/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ title, description, icon: icon || null })
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Gagal update');
      }

      // Tambah log update
      const newLog = {
        id: Date.now().toString(),
        action: 'update',
        serviceTitle: title,
        timestamp: new Date().toISOString(),
        user: 'Admin'
      };
      const existing = JSON.parse(localStorage.getItem('service_activity_logs') || '[]');
      const updated = [newLog, ...existing].slice(0, 20);
      localStorage.setItem('service_activity_logs', JSON.stringify(updated));
      
      router.push('/admin/services');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Ikon rekomendasi untuk tema makanan cepat saji
  const iconSuggestions = ['🍔', '🍟', '🍕', '🌮', '🥗', '🥤', '🍦', '🍩', '☕', '🍜'];

  if (fetching) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-6 px-4 md:px-6">
      {/* Header dengan gradien cyan */}
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-8 bg-gradient-to-b from-cyan-500 to-cyan-600 rounded-full"></div>
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-700 to-cyan-500 bg-clip-text text-transparent">
            Edit Layanan
          </h1>
        </div>
        <p className="text-gray-500 text-sm mt-1 ml-3">Perbarui detail layanan premium CyanBites</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Utama - Lebih besar */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-md border border-cyan-100 overflow-hidden">
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {error && (
                <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm border border-red-200">
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {error}
                </div>
              )}

              {/* Judul Layanan */}
              <div>
                <label className="block text-sm font-semibold text-cyan-900 mb-1.5">
                  Judul Layanan <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full border border-cyan-200 rounded-xl px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition bg-cyan-50/30"
                  placeholder="Contoh: Burger Spesial"
                />
              </div>

              {/* Deskripsi */}
              <div>
                <label className="block text-sm font-semibold text-cyan-900 mb-1.5">
                  Deskripsi <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  rows={5}
                  className="w-full border border-cyan-200 rounded-xl px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition bg-cyan-50/30 resize-none"
                  placeholder="Jelaskan detail layanan, manfaat, dan keunggulannya..."
                />
                <p className="text-xs text-gray-400 mt-1">{description.length} karakter</p>
              </div>

              {/* Ikon dengan rekomendasi */}
              <div>
                <label className="block text-sm font-semibold text-cyan-900 mb-1.5">
                  Ikon (opsional)
                </label>
                <input
                  type="text"
                  value={icon}
                  onChange={(e) => setIcon(e.target.value)}
                  className="w-full border border-cyan-200 rounded-xl px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition bg-cyan-50/30"
                  placeholder="🍔 atau gunakan emoji / teks"
                />
                <div className="mt-3">
                  <p className="text-xs text-gray-500 mb-2">Rekomendasi ikon makanan:</p>
                  <div className="flex flex-wrap gap-2">
                    {iconSuggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => setIcon(suggestion)}
                        className={`w-10 h-10 rounded-xl border transition-all duration-200 flex items-center justify-center text-xl ${
                          icon === suggestion
                            ? 'border-cyan-400 bg-cyan-100 ring-1 ring-cyan-400'
                            : 'border-cyan-200 hover:border-cyan-400 hover:bg-cyan-50'
                        }`}
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tombol Aksi */}
              <div className="flex justify-end gap-3 pt-4 border-t border-cyan-100">
                <Link
                  href="/admin/services"
                  className="px-5 py-2.5 rounded-xl border border-cyan-300 text-cyan-700 font-medium hover:bg-cyan-50 transition"
                >
                  Batal
                </Link>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-medium hover:shadow-lg transition shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Menyimpan...
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Simpan Perubahan
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Live Preview Card - di kanan */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-md border border-cyan-100 overflow-hidden sticky top-24">
            <div className="px-5 py-3 bg-gradient-to-r from-cyan-50 to-white border-b border-cyan-100">
              <h3 className="text-sm font-semibold text-cyan-800 flex items-center gap-2">
                <svg className="w-4 h-4 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Live Preview
              </h3>
            </div>
            <div className="p-5 flex justify-center">
              <div className="w-full bg-white rounded-xl shadow-lg border border-cyan-100 overflow-hidden transition-all hover:shadow-xl">
                <div className="p-5 text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-cyan-100 to-cyan-200 rounded-2xl flex items-center justify-center mx-auto mb-4 text-4xl shadow-inner">
                    {icon || '🍔'}
                  </div>
                  <h4 className="text-lg font-bold text-cyan-900 mb-2 line-clamp-1">{title || 'Judul Layanan'}</h4>
                  <p className="text-sm text-gray-600 line-clamp-4">{description || 'Deskripsi akan muncul di sini...'}</p>
                  <div className="mt-4 pt-3 border-t border-cyan-50">
                    <span className="text-xs text-cyan-500">Preview akan tampil seperti ini</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-5 py-3 bg-cyan-50/30 border-t border-cyan-100 text-center">
              <p className="text-xs text-gray-400">Perubahan akan langsung terlihat di halaman depan</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}