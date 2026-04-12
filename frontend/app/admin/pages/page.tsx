'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface PageItem {
  id: number;
  title: string;
  slug: string;
  status: number;
  content: string;
  featured_image?: string;
}

interface ActivityLog {
  id: string;
  action: 'create' | ' update' | 'delete';
  pageTitle: string;
  timestamp: string;
  user: string;
}

export default function PagesList() {
  const router = useRouter();
  const [pages, setPages] = useState<PageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all');
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [filterAction, setFilterAction] = useState<string>('all');

  const fetchData = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    try {
      const res = await fetch('http://localhost:8000/api/pages');
      const data = await res.json();
      setPages(data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadActivityLogs = () => {
    const stored = localStorage.getItem('pages_activity_logs');
    if (stored) {
      setActivityLogs(JSON.parse(stored));
    } else {
      setActivityLogs([]);
    }
  };

  const addActivityLog = (action: 'create' | 'update' | 'delete', pageTitle: string) => {
    const newLog: ActivityLog = {
      id: Date.now().toString(),
      action,
      pageTitle,
      timestamp: new Date().toISOString(),
      user: 'Admin',
    };
    const current = JSON.parse(localStorage.getItem('pages_activity_logs') || '[]');
    const updated = [newLog, ...current].slice(0, 20);
    localStorage.setItem('pages_activity_logs', JSON.stringify(updated));
    setActivityLogs(updated);
  };

  useEffect(() => {
    fetchData();
    loadActivityLogs();
  }, []);

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`Yakin hapus halaman "${title}"?`)) return;
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`http://localhost:8000/api/admin/pages/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        addActivityLog('delete', title);
        fetchData();
      } else {
        alert('Gagal menghapus');
      }
    } catch (err) {
      alert('Terjadi kesalahan');
    }
  };

  const filteredPages = pages.filter(page => {
    const matchesSearch = page.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          page.slug.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' ? true :
                          filterStatus === 'active' ? page.status === 1 : page.status === 0;
    return matchesSearch && matchesStatus;
  });

  const filteredLogs = activityLogs.filter(log => {
    if (filterAction === 'all') return true;
    return log.action === filterAction;
  });

  const getActionColor = (action: string) => {
    switch (action) {
      case 'create': return 'text-green-600 bg-green-100';
      case 'update': return 'text-blue-600 bg-blue-100';
      case 'delete': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getActionText = (action: string) => {
    switch (action) {
      case 'create': return 'Menambahkan';
      case 'update': return 'Mengupdate';
      case 'delete': return 'Menghapus';
      default: return 'Aktivitas';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 bg-gradient-to-br from-cyan-50/30 to-white min-h-screen">
      {/* Header dengan gradien cyan */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-700 to-cyan-500 bg-clip-text text-transparent">Halaman Statis</h1>
          <p className="text-gray-500 text-sm mt-1">Kelola semua halaman konten website CyanBites</p>
        </div>
        <Link
          href="/admin/pages/create"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-xl hover:shadow-lg transition shadow-md text-sm font-medium"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Tambah Halaman
        </Link>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Cari halaman berdasarkan judul atau slug..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-cyan-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent text-gray-900 bg-white/80 backdrop-blur-sm"
          />
        </div>
        <div className="flex gap-2">
          <button onClick={() => setFilterStatus('all')} className={`px-4 py-2 rounded-full text-sm font-medium transition ${filterStatus === 'all' ? 'bg-cyan-500 text-white' : 'bg-cyan-50 text-cyan-700 hover:bg-cyan-100'}`}>Semua</button>
          <button onClick={() => setFilterStatus('active')} className={`px-4 py-2 rounded-full text-sm font-medium transition ${filterStatus === 'active' ? 'bg-green-500 text-white' : 'bg-green-50 text-green-700 hover:bg-green-100'}`}>Aktif</button>
          <button onClick={() => setFilterStatus('inactive')} className={`px-4 py-2 rounded-full text-sm font-medium transition ${filterStatus === 'inactive' ? 'bg-gray-500 text-white' : 'bg-gray-50 text-gray-700 hover:bg-gray-100'}`}>Nonaktif</button>
        </div>
      </div>

      {/* Tabel Halaman dengan desain modern */}
      {filteredPages.length === 0 ? (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-cyan-100 p-12 text-center shadow-sm">
          <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h7" />
            </svg>
          </div>
          <p className="text-gray-500">Belum ada halaman. Klik tombol "Tambah Halaman" untuk memulai.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-md border border-cyan-100 overflow-hidden mb-12">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-cyan-50 to-white border-b border-cyan-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-700 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-700 uppercase tracking-wider">Judul</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-700 uppercase tracking-wider">Slug</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-700 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-700 uppercase tracking-wider">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cyan-50">
                {filteredPages.map((page) => (
                  <tr key={page.id} className="hover:bg-cyan-50/30 transition">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{page.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-cyan-900">{page.title}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{page.slug}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${page.status ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {page.status ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm space-x-4">
                      <Link href={`/admin/pages/edit/${page.id}`} className="text-cyan-600 hover:text-cyan-800 font-medium transition">
                        Edit
                      </Link>
                      <button onClick={() => handleDelete(page.id, page.title)} className="text-red-500 hover:text-red-700 transition">
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Activity Log - Timeline Style dengan Filter */}
      <div className="bg-white rounded-2xl shadow-md border border-cyan-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-cyan-100 flex flex-wrap justify-between items-center gap-3">
          <h2 className="font-bold text-cyan-900 text-lg flex items-center gap-2">
            <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Timeline Aktivitas Halaman
          </h2>
          <div className="flex gap-2">
            <button onClick={() => setFilterAction('all')} className={`px-3 py-1 rounded-full text-xs font-medium transition ${filterAction === 'all' ? 'bg-cyan-500 text-white' : 'bg-cyan-50 text-cyan-700 hover:bg-cyan-100'}`}>Semua</button>
            <button onClick={() => setFilterAction('create')} className={`px-3 py-1 rounded-full text-xs font-medium transition ${filterAction === 'create' ? 'bg-green-500 text-white' : 'bg-green-50 text-green-700 hover:bg-green-100'}`}>Tambah</button>
            <button onClick={() => setFilterAction('update')} className={`px-3 py-1 rounded-full text-xs font-medium transition ${filterAction === 'update' ? 'bg-blue-500 text-white' : 'bg-blue-50 text-blue-700 hover:bg-blue-100'}`}>Update</button>
            <button onClick={() => setFilterAction('delete')} className={`px-3 py-1 rounded-full text-xs font-medium transition ${filterAction === 'delete' ? 'bg-red-500 text-white' : 'bg-red-50 text-red-700 hover:bg-red-100'}`}>Hapus</button>
          </div>
        </div>
        <div className="divide-y divide-cyan-50 max-h-96 overflow-y-auto">
          {filteredLogs.length === 0 ? (
            <div className="p-8 text-center text-gray-400 text-sm">Belum ada aktivitas yang tercatat</div>
          ) : (
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-cyan-200"></div>
              {filteredLogs.map((log, idx) => (
                <div key={log.id} className={`relative flex items-start gap-4 px-6 py-4 hover:bg-cyan-50/30 transition ${idx !== filteredLogs.length - 1 ? 'border-b border-cyan-50' : ''}`}>
                  <div className="relative z-10 flex-shrink-0">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getActionColor(log.action)}`}>
                      {log.action === 'create' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>}
                      {log.action === 'update' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>}
                      {log.action === 'delete' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>}
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-800">
                      <span className="font-semibold text-cyan-800">{getActionText(log.action)}</span>
                      {' "'}{log.pageTitle}{'"'}
                    </p>
                    <div className="flex flex-wrap gap-3 mt-1 text-xs text-gray-400">
                      <span>{new Date(log.timestamp).toLocaleString('id-ID')}</span>
                      <span>•</span>
                      <span>Oleh {log.user}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        {activityLogs.length > 0 && (
          <div className="px-6 py-3 bg-cyan-50/30 border-t border-cyan-100 text-right">
            <button onClick={loadActivityLogs} className="text-xs text-cyan-600 hover:text-cyan-700 flex items-center gap-1 ml-auto">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
              Refresh
            </button>
          </div>
        )}
      </div>
    </div>
  );
}