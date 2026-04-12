// app/admin/login/page.tsx
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('http://localhost:8000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login gagal');
      localStorage.setItem('token', data.token);
      document.cookie = `token=${data.token}; path=/`;
      window.dispatchEvent(new Event('storage'));
      router.push('/admin/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8F3E8] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Alert Peringatan dengan tema beige/cream */}
        <div className="mb-6 bg-[#D6C7B0]/10 border-l-4 border-[#D6C7B0] p-4 rounded-md shadow-sm">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-[#D6C7B0]" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-[#111111]/70">
                <span className="font-semibold text-[#111111]">Perhatian!</span> Form ini hanya untuk admin yang memiliki kewenangan. Akses terbatas.
              </p>
            </div>
          </div>
        </div>

        {/* Card Login */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-[#D6C7B0]/20">
          <div className="h-1 bg-[#111111]"></div>
          <div className="p-8">
            <div className="text-center mb-6">
              <div className="flex justify-center mb-3">
                <div className="w-10 h-10 bg-[#111111] rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-[#D6C7B0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <h1 className="text-3xl font-extrabold text-[#111111]">Admin Login</h1>
              <p className="text-gray-500 text-sm mt-1">Masukkan kredensial Anda</p>
            </div>
            {error && (
              <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-xl text-sm">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-[#111111] mb-1">Email</label>
                <input
                  type="email"
                  placeholder="admin@example.com"
                  className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D6C7B0] focus:border-transparent transition"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#111111] mb-1">Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D6C7B0] focus:border-transparent transition"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#111111] hover:bg-[#2a2a2a] text-white font-semibold py-3 rounded-xl transition transform hover:scale-[1.01] disabled:bg-gray-400 disabled:hover:scale-100 shadow-sm"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Memproses...
                  </span>
                ) : (
                  'Login'
                )}
              </button>
            </form>
            <div className="mt-6 text-center text-xs text-gray-400">
              <Link href="/" className="hover:text-[#D6C7B0] transition">← Kembali ke Beranda</Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}