'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CreatePortfolio() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: '',
    description: '',
    project_date: '',
    image: null as File | null,
  });
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setForm({ ...form, image: file });
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setForm({ ...form, image: null });
      setPreview(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('description', form.description);
    formData.append('full_description', form.description);
    formData.append('project_date', form.project_date);
    if (form.image) formData.append('image', form.image);

    try {
      const res = await fetch('http://localhost:8000/api/admin/portfolios', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      if (res.ok) {
        const newLog = {
          id: Date.now().toString(),
          action: 'create',
          portfolioTitle: form.title,
          timestamp: new Date().toISOString(),
          user: 'Admin',
        };
        const existing = JSON.parse(localStorage.getItem('portfolio_activity_logs') || '[]');
        const updated = [newLog, ...existing].slice(0, 20);
        localStorage.setItem('portfolio_activity_logs', JSON.stringify(updated));
        router.push('/admin/portfolios');
      } else {
        const errorData = await res.json();
        throw new Error(errorData.message || 'Gagal menyimpan');
      }
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-6 px-4 md:px-6">
      {/* Header dengan gradien cyan */}
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-8 bg-gradient-to-b from-cyan-500 to-cyan-600 rounded-full"></div>
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-700 to-cyan-500 bg-clip-text text-transparent">
            Tambah Menu Baru
          </h1>
        </div>
        <p className="text-gray-500 text-sm mt-1 ml-3">Tambahkan menu makanan andalan CyanBites</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Utama - 2 kolom */}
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

              {/* Judul */}
              <div>
                <label className="block text-sm font-semibold text-cyan-900 mb-1.5">
                  Judul Menu <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                  className="w-full border border-cyan-200 rounded-xl px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition bg-cyan-50/30"
                  placeholder="Contoh: Beef Burger Deluxe"
                />
              </div>

              {/* Deskripsi (satu field) */}
              <div>
                <label className="block text-sm font-semibold text-cyan-900 mb-1.5">
                  Deskripsi <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  required
                  rows={5}
                  className="w-full border border-cyan-200 rounded-xl px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition bg-cyan-50/30 resize-none"
                  placeholder="Ceritakan tentang menu ini, bahan, rasa, dll."
                />
                <p className="text-xs text-gray-400 mt-1">{form.description.length} karakter</p>
              </div>

              {/* Tanggal Rilis */}
              <div>
                <label className="block text-sm font-semibold text-cyan-900 mb-1.5">
                  Tanggal Rilis <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={form.project_date}
                  onChange={(e) => setForm({ ...form, project_date: e.target.value })}
                  required
                  className="w-full border border-cyan-200 rounded-xl px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition bg-cyan-50/30"
                />
              </div>

              {/* Gambar */}
              <div>
                <label className="block text-sm font-semibold text-cyan-900 mb-1.5">
                  Gambar Menu <span className="text-red-500">*</span>
                </label>
                <div className="border-2 border-dashed border-cyan-200 rounded-xl p-4 hover:border-cyan-400 transition bg-cyan-50/20">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    required
                    className="w-full text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-cyan-100 file:text-cyan-700 hover:file:bg-cyan-200"
                  />
                  <p className="text-xs text-gray-400 mt-2">Format: JPG, PNG, WEBP. Maks 2MB</p>
                </div>
              </div>

              {/* Tombol Aksi */}
              <div className="flex justify-end gap-3 pt-4 border-t border-cyan-100">
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="px-5 py-2.5 rounded-xl border border-cyan-300 text-cyan-700 font-medium hover:bg-cyan-50 transition"
                >
                  Batal
                </button>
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
                      Simpan Menu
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
            <div className="p-5">
              <div className="bg-white rounded-xl shadow-lg border border-cyan-100 overflow-hidden">
                {/* Gambar preview */}
                <div className="h-48 overflow-hidden bg-gradient-to-br from-cyan-100 to-cyan-200">
                  {preview ? (
                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-cyan-400">
                      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h4 className="text-lg font-bold text-cyan-900 line-clamp-1">{form.title || 'Judul Menu'}</h4>
                  <p className="text-sm text-gray-600 mt-1 line-clamp-3">{form.description || 'Deskripsi akan muncul di sini...'}</p>
                  {form.project_date && (
                    <p className="text-xs text-cyan-500 mt-2">{new Date(form.project_date).toLocaleDateString('id-ID')}</p>
                  )}
                </div>
              </div>
            </div>
            <div className="px-5 py-3 bg-cyan-50/30 border-t border-cyan-100 text-center">
              <p className="text-xs text-gray-400">Preview akan berubah saat Anda mengetik</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}