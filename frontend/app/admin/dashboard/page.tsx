// app/admin/dashboard/page.tsx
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
  const [adminName, setAdminName] = useState('Admin');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
      return;
    }

    const name = localStorage.getItem('admin_name');
    if (name) setAdminName(name);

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
          }).catch(() => ({ json: () => ({ data: [] }) })),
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
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-600"></div>
      </div>
    );
  }

  // Data menu tanpa sidebar
  const menuItems = [
    { href: '/admin/pages', label: 'Halaman', icon: 'M4 6h16M4 12h16M4 18h7', color: 'gold' },
    { href: '/admin/portfolios', label: 'Portfolio', icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z', color: 'gold' },
    { href: '/admin/services', label: 'Layanan', icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', color: 'gold' },
    { href: '/admin/contacts', label: 'Pesan Kontak', icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z', color: 'gold' },
    { href: '/admin/about', label: 'Tentang Kami', icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z', color: 'gold' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header sederhana tanpa sidebar */}
      <header className="bg-white border-b border-gold-100 sticky top-0 z-20 shadow-sm">
        <div className="px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gold-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <span className="font-bold text-gray-800">Panel Admin</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" target="_blank" className="text-sm text-gold-600 hover:text-gold-700 flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Lihat Website
            </Link>
            <div className="flex items-center gap-2">
              <div className="text-right hidden sm:block">
                <p className="text-xs text-gray-500">{greeting}</p>
                <p className="text-sm font-semibold text-gray-800">{adminName}</p>
              </div>
              <div className="w-9 h-9 bg-gold-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold text-gold-700">{adminName.charAt(0)}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Selamat datang banner */}
        <div className="mb-8 bg-white rounded-2xl shadow-sm p-6 border-l-4 border-gold-500">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Halo, {adminName}! 👋</h1>
              <p className="text-gray-500 text-sm mt-1">Semoga harimu menyenangkan. Berikut ringkasan aktivitasmu.</p>
            </div>
            <div className="bg-gold-50 px-4 py-2 rounded-full">
              <span className="text-gold-700 text-sm font-medium">{greeting}</span>
            </div>
          </div>
        </div>

        {/* Stat Cards - 4 kolom */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100 hover:shadow-md transition">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-400 font-medium">Total Halaman</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.pages}</p>
              </div>
              <div className="w-10 h-10 bg-gold-50 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h7" />
                </svg>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100 hover:shadow-md transition">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-400 font-medium">Portfolio</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.portfolios}</p>
              </div>
              <div className="w-10 h-10 bg-gold-50 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100 hover:shadow-md transition">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-400 font-medium">Layanan</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.services}</p>
              </div>
              <div className="w-10 h-10 bg-gold-50 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100 hover:shadow-md transition">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-400 font-medium">Pesan Masuk</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.contacts}</p>
              </div>
              <div className="w-10 h-10 bg-gold-50 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Dua kolom besar: Portfolio terbaru dan Pesan terbaru */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {/* Portfolio terbaru */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
            <div className="bg-gold-50 px-6 py-4 border-b border-gold-100">
              <div className="flex justify-between items-center">
                <h2 className="font-bold text-gray-800 flex items-center gap-2">
                  <svg className="w-5 h-5 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  Portfolio Terbaru
                </h2>
                <Link href="/admin/portfolios" className="text-xs text-gold-600 hover:text-gold-700">Lihat semua →</Link>
              </div>
            </div>
            <div className="divide-y divide-gray-100">
              {recentPortfolios.length === 0 ? (
                <p className="p-6 text-gray-400 text-sm text-center">Belum ada portfolio. Tambahkan sekarang!</p>
              ) : (
                recentPortfolios.map((item) => (
                  <div key={item.id} className="px-6 py-4 hover:bg-gray-50 transition">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-gray-800">{item.title}</p>
                        <p className="text-sm text-gray-500 line-clamp-1 mt-1">{item.description}</p>
                        {item.project_date && (
                          <p className="text-xs text-gold-500 mt-2">{new Date(item.project_date).toLocaleDateString('id-ID')}</p>
                        )}
                      </div>
                      <Link href={`/admin/portfolios/edit/${item.id}`} className="text-gold-500 text-sm hover:underline">Edit</Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Pesan terbaru */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
            <div className="bg-gold-50 px-6 py-4 border-b border-gold-100">
              <div className="flex justify-between items-center">
                <h2 className="font-bold text-gray-800 flex items-center gap-2">
                  <svg className="w-5 h-5 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Pesan Masuk Terbaru
                </h2>
                <Link href="/admin/contacts" className="text-xs text-gold-600 hover:text-gold-700">Lihat semua →</Link>
              </div>
            </div>
            <div className="divide-y divide-gray-100">
              {recentContacts.length === 0 ? (
                <p className="p-6 text-gray-400 text-sm text-center">Belum ada pesan masuk.</p>
              ) : (
                recentContacts.map((contact) => (
                  <div key={contact.id} className="px-6 py-4 hover:bg-gray-50 transition">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800">{contact.name}</p>
                        <p className="text-sm text-gray-500 truncate">{contact.message}</p>
                        <p className="text-xs text-gold-500 mt-1">{contact.email}</p>
                      </div>
                      <Link href={`/admin/contacts/${contact.id}`} className="text-gold-500 text-sm hover:underline">Detail</Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Menu akses cepat - grid 5 tombol (tanpa sidebar) */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gold-50 px-6 py-4 border-b border-gold-100">
            <h2 className="font-bold text-gray-800 flex items-center gap-2">
              <svg className="w-5 h-5 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              </svg>
              Akses Cepat
            </h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-100 hover:border-gold-300 hover:bg-gold-50 transition group"
                >
                  <div className="w-12 h-12 bg-gold-50 rounded-xl flex items-center justify-center group-hover:bg-gold-100">
                    <svg className="w-6 h-6 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-gray-700 group-hover:text-gold-700">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}