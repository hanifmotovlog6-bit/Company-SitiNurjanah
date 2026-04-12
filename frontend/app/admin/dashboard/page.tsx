'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState({ pages: 0, portfolios: 0, services: 0, contacts: 0 });
  const [recentPortfolios, setRecentPortfolios] = useState<any[]>([]);
  const [recentContacts, setRecentContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
      return;
    }

    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Selamat pagi');
    else if (hour < 18) setGreeting('Selamat siang');
    else setGreeting('Selamat malam');

    const fetchData = async () => {
      try {
        const [pagesRes, portfoliosRes, servicesRes, contactsRes] = await Promise.all([
          fetch('http://localhost:8000/api/pages'),
          fetch('http://localhost:8000/api/portfolios'),
          fetch('http://localhost:8000/api/services'),
          fetch('http://localhost:8000/api/admin/contacts', {
            headers: { Authorization: `Bearer ${token}` }
          }).catch(() => ({ json: () => [] })),
        ]);

        const pagesData = await pagesRes.json();
        const portfoliosData = await portfoliosRes.json();
        const servicesData = await servicesRes.json();
        const contactsData = await contactsRes.json();

        const portfolios = portfoliosData.data || [];
        const contacts = contactsData.data || contactsData || [];

        setStats({
          pages: pagesData.data?.length || 0,
          portfolios: portfolios.length,
          services: servicesData.data?.length || 0,
          contacts: contacts.length,
        });

        setRecentPortfolios(portfolios.slice(-3).reverse());
        setRecentContacts(contacts.slice(-3).reverse());
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-cyan-50/30 font-sans">
      {/* Navbar */}
      <div className="bg-white/80 backdrop-blur-md border-b border-cyan-100 sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-400 rounded-full blur-md opacity-60"></div>
              <div className="relative w-8 h-8 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-lg flex items-center justify-center shadow-md">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                </svg>
              </div>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-700 to-cyan-500 bg-clip-text text-transparent">
              CyanBites Admin
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-cyan-600 hidden md:block">{greeting}, Admin</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Banner */}
        <div className="mb-8 p-5 bg-gradient-to-r from-cyan-600 to-cyan-500 rounded-2xl text-white shadow-lg">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div>
              <h2 className="text-2xl font-bold">{greeting}, Admin 👋</h2>
              <p className="text-cyan-100 mt-1">Kelola menu, pesanan, dan konten dengan mudah.</p>
            </div>
          </div>
        </div>

        {/* Statistik Cards - 4 card di atas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border-l-4 border-cyan-500 hover:-translate-y-1">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide">Halaman</p>
                <p className="text-3xl font-bold text-cyan-900 mt-1">{stats.pages}</p>
              </div>
              <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition">
                <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h7" />
                </svg>
              </div>
            </div>
          </div>

          <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border-l-4 border-cyan-500 hover:-translate-y-1">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide">Menu</p>
                <p className="text-3xl font-bold text-cyan-900 mt-1">{stats.portfolios}</p>
              </div>
              <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition">
                <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border-l-4 border-cyan-500 hover:-translate-y-1">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide">Layanan</p>
                <p className="text-3xl font-bold text-cyan-900 mt-1">{stats.services}</p>
              </div>
              <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition">
                <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border-l-4 border-cyan-500 hover:-translate-y-1">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide">Pesan</p>
                <p className="text-3xl font-bold text-cyan-900 mt-1">{stats.contacts}</p>
              </div>
              <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition">
                <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Layout baru: Kiri = Pesan Masuk, Kanan = Menu Kelola Vertikal */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {/* Recent Contacts - Pesan Masuk */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-cyan-100 hover:shadow-lg transition">
            <div className="px-6 py-4 bg-gradient-to-r from-cyan-50 to-white border-b border-cyan-100 flex justify-between items-center">
              <h2 className="font-bold text-cyan-900 text-lg flex items-center gap-2">
                <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Pesan Masuk Terbaru
              </h2>
              <Link href="/admin/contacts" className="text-xs text-cyan-600 hover:text-cyan-700 font-medium">Lihat semua →</Link>
            </div>
            <div className="divide-y divide-cyan-50">
              {recentContacts.length === 0 ? (
                <p className="p-6 text-gray-500 text-sm text-center">Belum ada pesan.</p>
              ) : (
                recentContacts.map((contact) => (
                  <div key={contact.id} className="px-6 py-4 hover:bg-cyan-50/30 transition group">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="font-semibold text-cyan-900">{contact.name}</p>
                        <p className="text-sm text-gray-600 truncate">{contact.message}</p>
                        <p className="text-xs text-cyan-600 mt-1">{contact.email}</p>
                      </div>
                      <Link href={`/admin/contacts/${contact.id}`} className="opacity-0 group-hover:opacity-100 transition text-cyan-500 text-sm">Detail</Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Menu Kelola Vertikal - di kanan */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-cyan-100 hover:shadow-lg transition">
            <div className="px-6 py-4 bg-gradient-to-r from-cyan-50 to-white border-b border-cyan-100">
              <h2 className="font-bold text-cyan-900 text-lg flex items-center gap-2">
                <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Kelola Data
              </h2>
            </div>
            <div className="p-4 space-y-3">
              <Link href="/admin/pages" className="flex items-center justify-between p-3 rounded-xl bg-cyan-50/50 hover:bg-cyan-100 transition group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-cyan-100 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                    </svg>
                  </div>
                  <span className="font-medium text-cyan-800">Halaman</span>
                </div>
                <span className="text-cyan-500 group-hover:translate-x-1 transition">→</span>
              </Link>
              <Link href="/admin/portfolios" className="flex items-center justify-between p-3 rounded-xl bg-cyan-50/50 hover:bg-cyan-100 transition group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-cyan-100 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="font-medium text-cyan-800">Menu</span>
                </div>
                <span className="text-cyan-500 group-hover:translate-x-1 transition">→</span>
              </Link>
              <Link href="/admin/services" className="flex items-center justify-between p-3 rounded-xl bg-cyan-50/50 hover:bg-cyan-100 transition group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-cyan-100 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="font-medium text-cyan-800">Layanan</span>
                </div>
                <span className="text-cyan-500 group-hover:translate-x-1 transition">→</span>
              </Link>
              <Link href="/admin/contacts" className="flex items-center justify-between p-3 rounded-xl bg-cyan-50/50 hover:bg-cyan-100 transition group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-cyan-100 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <span className="font-medium text-cyan-800">Pesan Kontak</span>
                </div>
                <span className="text-cyan-500 group-hover:translate-x-1 transition">→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bagian bawah: Menu Terbaru dan Ringkasan Cepat */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Portfolios - Menu Terbaru */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-cyan-100 hover:shadow-lg transition">
            <div className="px-6 py-4 bg-gradient-to-r from-cyan-50 to-white border-b border-cyan-100 flex justify-between items-center">
              <h2 className="font-bold text-cyan-900 text-lg flex items-center gap-2">
                <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Menu Terbaru
              </h2>
              <Link href="/admin/portfolios" className="text-xs text-cyan-600 hover:text-cyan-700 font-medium">Lihat semua →</Link>
            </div>
            <div className="divide-y divide-cyan-50">
              {recentPortfolios.length === 0 ? (
                <p className="p-6 text-gray-500 text-sm text-center">Belum ada menu. Tambahkan sekarang!</p>
              ) : (
                recentPortfolios.map((item) => (
                  <div key={item.id} className="px-6 py-4 hover:bg-cyan-50/30 transition group">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="font-semibold text-cyan-900">{item.title}</p>
                        <p className="text-sm text-gray-500 line-clamp-1 mt-1">{item.description}</p>
                        <p className="text-xs text-cyan-600 mt-2">{item.project_date ? new Date(item.project_date).toLocaleDateString('id-ID') : 'Baru'}</p>
                      </div>
                      <Link href={`/admin/portfolios/edit/${item.id}`} className="opacity-0 group-hover:opacity-100 transition text-cyan-500 text-sm">Edit</Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Ringkasan Cepat */}
          <div className="bg-white rounded-2xl shadow-md p-6 border border-cyan-100">
            <h2 className="font-bold text-cyan-900 text-lg mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Ringkasan Cepat
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-cyan-50/50 rounded-xl p-3 flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Menu</span>
                <span className="font-bold text-cyan-800">{stats.portfolios}</span>
              </div>
              <div className="bg-cyan-50/50 rounded-xl p-3 flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Layanan</span>
                <span className="font-bold text-cyan-800">{stats.services}</span>
              </div>
              <div className="bg-cyan-50/50 rounded-xl p-3 flex items-center justify-between">
                <span className="text-sm text-gray-600">Pesan Masuk</span>
                <span className="font-bold text-cyan-800">{stats.contacts}</span>
              </div>
              <div className="bg-cyan-50/50 rounded-xl p-3 flex items-center justify-between">
                <span className="text-sm text-gray-600">Halaman Aktif</span>
                <span className="font-bold text-cyan-800">{stats.pages}</span>
              </div>
            </div>
            <div className="mt-4 text-xs text-gray-400 text-center">
              Terakhir diperbarui: {new Date().toLocaleTimeString('id-ID')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}