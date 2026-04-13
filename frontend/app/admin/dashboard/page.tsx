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

    // Ambil nama admin dari localStorage (opsional)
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
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
      </div>
    );
  }

  const statCards = [
    { title: 'Halaman', value: stats.pages, icon: 'M4 6h16M4 12h16M4 18h7', color: 'red' },
    { title: 'Portfolio', value: stats.portfolios, icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z', color: 'red' },
    { title: 'Layanan', value: stats.services, icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', color: 'red' },
    { title: 'Pesan', value: stats.contacts, icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z', color: 'red' },
  ];

  const menuItems = [
    { href: '/admin/pages', label: 'Halaman', icon: 'M4 6h16M4 12h16M4 18h7', desc: 'Kelola halaman konten' },
    { href: '/admin/portfolios', label: 'Portfolio', icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z', desc: 'Kelola portfolio perusahaan' },
    { href: '/admin/services', label: 'Layanan', icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', desc: 'Kelola layanan perusahaan' },
    { href: '/admin/contacts', label: 'Pesan Kontak', icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z', desc: 'Lihat pesan dari klien' },
    { href: '/admin/about', label: 'Tentang Kami', icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z', desc: 'Kelola konten tentang perusahaan' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center shadow-md">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">PerusahaanKita Admin</h1>
              <p className="text-xs text-gray-400 -mt-0.5">Panel Administrasi</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600 hidden md:block">{greeting}, {adminName}</span>
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              <span className="text-sm font-semibold text-gray-600">A</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Banner */}
        <div className="mb-8 p-6 bg-gradient-to-r from-red-700 to-red-600 rounded-2xl text-white shadow-lg">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div>
              <h2 className="text-2xl font-bold">{greeting}, {adminName} 👋</h2>
              <p className="text-red-100 mt-1">Kelola semua konten perusahaan dengan mudah dari dashboard ini.</p>
            </div>
            <div className="flex gap-3">
              <Link
                href="/"
                target="_blank"
                className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-semibold transition backdrop-blur-sm"
              >
                Lihat Website
              </Link>
            </div>
          </div>
        </div>

        {/* Statistik Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {statCards.map((stat, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-5 border-l-4 border-red-500 hover:-translate-y-0.5"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">{stat.value}</p>
                </div>
                <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center group-hover:scale-110 transition">
                  <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={stat.icon} />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content - 2 Kolom */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          {/* Recent Contacts - Pesan Masuk (Lebar 2/3) */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h2 className="font-bold text-gray-800 text-lg flex items-center gap-2">
                <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Pesan Masuk Terbaru
              </h2>
              <Link href="/admin/contacts" className="text-xs text-red-600 hover:text-red-700 font-medium">Lihat semua →</Link>
            </div>
            <div className="divide-y divide-gray-50">
              {recentContacts.length === 0 ? (
                <p className="p-6 text-gray-400 text-sm text-center">Belum ada pesan masuk.</p>
              ) : (
                recentContacts.map((contact) => (
                  <div key={contact.id} className="px-6 py-4 hover:bg-gray-50 transition group">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800">{contact.name}</p>
                        <p className="text-sm text-gray-500 truncate">{contact.message}</p>
                        <p className="text-xs text-red-500 mt-1">{contact.email}</p>
                      </div>
                      <Link href={`/admin/contacts/${contact.id}`} className="opacity-0 group-hover:opacity-100 transition text-red-500 text-sm">
                        Detail
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Ringkasan Cepat */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 className="font-bold text-gray-800 text-lg mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Ringkasan
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-sm text-gray-500">Total Portfolio</span>
                <span className="font-semibold text-gray-800">{stats.portfolios}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-sm text-gray-500">Total Layanan</span>
                <span className="font-semibold text-gray-800">{stats.services}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-sm text-gray-500">Pesan Masuk</span>
                <span className="font-semibold text-gray-800">{stats.contacts}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-sm text-gray-500">Halaman Aktif</span>
                <span className="font-semibold text-gray-800">{stats.pages}</span>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100">
              <p className="text-xs text-gray-400 text-center">
                Terakhir diperbarui: {new Date().toLocaleTimeString('id-ID')}
              </p>
            </div>
          </div>
        </div>

        {/* Menu Kelola & Portfolio Terbaru */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Menu Kelola */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="font-bold text-gray-800 text-lg flex items-center gap-2">
                <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                </svg>
                Menu Kelola
              </h2>
            </div>
            <div className="p-4 space-y-2">
              {menuItems.map((item, idx) => (
                <Link
                  key={idx}
                  href={item.href}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-gray-700 text-sm">{item.label}</p>
                      <p className="text-xs text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                  <span className="text-gray-400 group-hover:text-red-500 group-hover:translate-x-1 transition">→</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Portfolio Terbaru */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h2 className="font-bold text-gray-800 text-lg flex items-center gap-2">
                <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Portfolio Terbaru
              </h2>
              <Link href="/admin/portfolios" className="text-xs text-red-600 hover:text-red-700 font-medium">Lihat semua →</Link>
            </div>
            <div className="divide-y divide-gray-50">
              {recentPortfolios.length === 0 ? (
                <p className="p-6 text-gray-400 text-sm text-center">Belum ada portfolio. Tambahkan sekarang!</p>
              ) : (
                recentPortfolios.map((item) => (
                  <div key={item.id} className="px-6 py-4 hover:bg-gray-50 transition group">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800">{item.title}</p>
                        <p className="text-sm text-gray-500 line-clamp-1 mt-1">{item.description}</p>
                        {item.project_date && (
                          <p className="text-xs text-red-500 mt-2">
                            {new Date(item.project_date).toLocaleDateString('id-ID')}
                          </p>
                        )}
                      </div>
                      <Link href={`/admin/portfolios/edit/${item.id}`} className="opacity-0 group-hover:opacity-100 transition text-red-500 text-sm">
                        Edit
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}