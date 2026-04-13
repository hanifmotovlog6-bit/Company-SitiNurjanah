// app/admin/services/page.tsx
'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string | null;
}

interface ActivityLog {
  id: string;
  action: 'create' | 'update' | 'delete';
  serviceTitle: string;
  timestamp: string;
  user: string;
}

export default function ServicesList() {
  const router = useRouter();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAction, setFilterAction] = useState<string>('all');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    fetchServices();
    loadActivityLogs();
  }, [router]);

  const fetchServices = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/services');
      const data = await res.json();
      setServices(data.data || []);
    } catch (err) {
      setError('Gagal memuat data');
    } finally {
      setLoading(false);
    }
  };

  const loadActivityLogs = () => {
    const stored = localStorage.getItem('service_activity_logs');
    if (stored) {
      setActivityLogs(JSON.parse(stored));
    } else {
      setActivityLogs([]);
    }
  };

  const addActivityLog = (action: 'create' | 'update' | 'delete', serviceTitle: string) => {
    const newLog: ActivityLog = {
      id: Date.now().toString(),
      action,
      serviceTitle,
      timestamp: new Date().toISOString(),
      user: 'Admin',
    };
    const current = JSON.parse(localStorage.getItem('service_activity_logs') || '[]');
    const updated = [newLog, ...current].slice(0, 20);
    localStorage.setItem('service_activity_logs', JSON.stringify(updated));
    setActivityLogs(updated);
  };

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`Yakin hapus layanan "${title}"?`)) return;
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:8000/api/admin/services/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        addActivityLog('delete', title);
        fetchServices();
      } else {
        alert('Gagal hapus');
      }
    } catch (err) {
      alert('Error');
    }
  };

  const filteredServices = services.filter(service =>
    service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gold-600"></div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
      {/* Header dengan aksen emas */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Layanan Perusahaan</h1>
          <p className="text-gray-500 text-sm mt-1">Kelola semua layanan yang ditawarkan</p>
        </div>
        <Link
          href="/admin/services/create"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold-600 text-white rounded-lg hover:bg-gold-700 transition shadow-sm text-sm font-medium"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Tambah Layanan
        </Link>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative max-w-md">
          <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Cari layanan berdasarkan nama atau deskripsi..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent text-gray-900 bg-white"
          />
        </div>
      </div>

      {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">{error}</div>}

      {/* Grid Layanan - tema emas */}
      {filteredServices.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center shadow-sm">
          <div className="w-16 h-16 bg-gold-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-gray-500">Belum ada layanan. Klik tombol "Tambah Layanan" untuk memulai.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredServices.map((service) => (
            <div key={service.id} className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 hover:border-gold-300 hover:-translate-y-0.5">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 bg-gold-50 rounded-xl flex items-center justify-center text-3xl">
                    {service.icon ? <span>{service.icon}</span> : <span className="text-gold-500">⭐</span>}
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/admin/services/edit/${service.id}`} className="p-2 text-gray-400 hover:text-gold-600 hover:bg-gold-50 rounded-lg transition" title="Edit">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </Link>
                    <button onClick={() => handleDelete(service.id, service.title)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition" title="Hapus">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
                <h2 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1">{service.title}</h2>
                <p className="text-gray-500 text-sm line-clamp-2">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Activity Log - Timeline dengan aksen emas */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex flex-wrap justify-between items-center gap-3">
          <h2 className="font-bold text-gray-800 text-lg flex items-center gap-2">
            <svg className="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Timeline Aktivitas
          </h2>
          <div className="flex gap-2">
            <button onClick={() => setFilterAction('all')} className={`px-3 py-1 rounded-full text-xs font-medium transition ${filterAction === 'all' ? 'bg-gold-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gold-100'}`}>Semua</button>
            <button onClick={() => setFilterAction('create')} className={`px-3 py-1 rounded-full text-xs font-medium transition ${filterAction === 'create' ? 'bg-green-500 text-white' : 'bg-green-50 text-green-600 hover:bg-green-100'}`}>Tambah</button>
            <button onClick={() => setFilterAction('update')} className={`px-3 py-1 rounded-full text-xs font-medium transition ${filterAction === 'update' ? 'bg-blue-500 text-white' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'}`}>Update</button>
            <button onClick={() => setFilterAction('delete')} className={`px-3 py-1 rounded-full text-xs font-medium transition ${filterAction === 'delete' ? 'bg-red-500 text-white' : 'bg-red-50 text-red-600 hover:bg-red-100'}`}>Hapus</button>
          </div>
        </div>
        <div className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
          {filteredLogs.length === 0 ? (
            <div className="p-8 text-center text-gray-400 text-sm">Belum ada aktivitas yang tercatat</div>
          ) : (
            <div className="relative">
              {/* Timeline vertical line - gold */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gold-200"></div>
              {filteredLogs.map((log, idx) => (
                <div key={log.id} className={`relative flex items-start gap-4 px-6 py-4 hover:bg-gray-50 transition ${idx !== filteredLogs.length - 1 ? 'border-b border-gray-100' : ''}`}>
                  <div className="relative z-10 flex-shrink-0">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getActionColor(log.action)}`}>
                      {log.action === 'create' && (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      )}
                      {log.action === 'update' && (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      )}
                      {log.action === 'delete' && (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      )}
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold text-gray-800">{getActionText(log.action)}</span>
                      {' "'}{log.serviceTitle}{'"'}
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
          <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 text-right">
            <button onClick={loadActivityLogs} className="text-xs text-gold-600 hover:text-gold-700 flex items-center gap-1 ml-auto">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Refresh
            </button>
          </div>
        )}
      </div>
    </div>
  );
}