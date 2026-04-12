'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';

export default function EditPortfolio() {
  const router = useRouter();
  const { id } = useParams();
  const [form, setForm] = useState({
    title: '',
    full_description: '',
    project_date: '',
    image: null as File | null,
  });
  const [oldImage, setOldImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/portfolios/${id}`);
        const data = await res.json();
        const item = data.data;
        setForm({
          title: item.title || '',
          full_description: item.full_description || '',
          project_date: item.project_date || '',
          image: null,
        });
        setOldImage(item.image || '');
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setForm({ ...form, image: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setForm({ ...form, image: null });
      setImagePreview('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('full_description', form.full_description);
    formData.append('project_date', form.project_date);
    if (form.image) formData.append('image', form.image);
    formData.append('_method', 'PUT');

    try {
      const res = await fetch(`http://localhost:8000/api/admin/portfolios/${id}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      if (res.ok) {
        router.push('/admin/portfolios');
      } else {
        const error = await res.json();
        alert(error.message || 'Gagal update');
      }
    } catch (error) {
      alert('Terjadi kesalahan');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  const currentImageUrl = imagePreview || oldImage;

  return (
    <div className="max-w-6xl mx-auto py-6 px-4 md:px-6">
      {/* Header dengan gradien cyan */}
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-8 bg-gradient-to-b from-cyan-500 to-cyan-600 rounded-full"></div>
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-700 to-cyan-500 bg-clip-text text-transparent">
            Edit Menu
          </h1>
        </div>
        <p className="text-gray-500 text-sm mt-1 ml-3">Perbarui informasi menu andalan CyanBites</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Utama - 2 kolom */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-md border border-cyan-100 overflow-hidden">
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Judul */}
              <div>
                <label className="block text-sm font-semibold text-cyan-900 mb-1.5">
                  Judul Menu <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className="w-full border border-cyan-200 rounded-xl px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition bg-cyan-50/30"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                  placeholder="Contoh: Beef Burger Deluxe"
                />
              </div>

              {/* Deskripsi (hanya satu) */}
              <div>
                <label className="block text-sm font-semibold text-cyan-900 mb-1.5">
                  Deskripsi <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={8}
                  className="w-full border border-cyan-200 rounded-xl px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition bg-cyan-50/30"
                  value={form.full_description}
                  onChange={(e) => setForm({ ...form, full_description: e.target.value })}
                  required
                  placeholder="Detail menu, bahan, rasa, dan informasi lengkap lainnya..."
                />
              </div>

              {/* Tanggal Rilis */}
              <div>
                <label className="block text-sm font-semibold text-cyan-900 mb-1.5">
                  Tanggal Rilis <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  className="w-full border border-cyan-200 rounded-xl px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition bg-cyan-50/30"
                  value={form.project_date}
                  onChange={(e) => setForm({ ...form, project_date: e.target.value })}
                  required
                />
              </div>

              {/* Upload Gambar Baru */}
              <div>
                <label className="block text-sm font-semibold text-cyan-900 mb-1.5">
                  Ganti Gambar
                </label>
                <div className="border-2 border-dashed border-cyan-200 rounded-xl p-4 hover:border-cyan-400 transition bg-cyan-50/20">
                  <input
                    type="file"
                    accept="image/*"
                    className="w-full text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-cyan-100 file:text-cyan-700 hover:file:bg-cyan-200"
                    onChange={handleImageChange}
                  />
                  <p className="text-xs text-gray-400 mt-2">Kosongkan jika tidak ingin mengganti gambar. Format: JPG, PNG, WEBP.</p>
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
                  disabled={saving}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-medium hover:shadow-lg transition shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {saving ? (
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
            <div className="p-5">
              <div className="bg-white rounded-xl shadow-lg border border-cyan-100 overflow-hidden">
                {/* Gambar preview */}
                <div className="h-48 overflow-hidden bg-gradient-to-br from-cyan-100 to-cyan-200">
                  {currentImageUrl ? (
                    <img src={currentImageUrl} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-cyan-400">
                      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                  {imagePreview && (
                    <div className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full shadow">
                      Baru
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h4 className="text-lg font-bold text-cyan-900 line-clamp-1">{form.title || 'Judul Menu'}</h4>
                  <p className="text-sm text-gray-600 mt-1 line-clamp-3">{form.full_description || 'Deskripsi akan muncul di sini...'}</p>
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