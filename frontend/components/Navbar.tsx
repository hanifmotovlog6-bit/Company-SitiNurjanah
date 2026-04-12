'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const checkToken = () => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  };

  useEffect(() => {
    checkToken();
    window.addEventListener('storage', checkToken);
    
    // Deteksi scroll untuk efek transparan
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('storage', checkToken);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [pathname]);

  const handleLogout = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      await fetch('http://localhost:8000/api/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
    }
    localStorage.removeItem('token');
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;';
    setIsLoggedIn(false);
    router.push('/');
  };

  const navItems = [
    { href: '/', label: 'Beranda' },
    { href: '/about', label: 'Tentang' },
    { href: '/services', label: 'Menu' },
    { href: '/portfolio', label: 'Galeri' },
    { href: '/contact', label: 'Kontak' },
  ];

  if (isLoggedIn) {
    navItems.push({ href: '/admin/dashboard', label: 'Dashboard' });
  }

  const isActive = (href: string) => pathname === href;

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-lg'
          : 'bg-white shadow-sm'
      } border-b border-cyan-100`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo dengan gaya cyan modern */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-400 rounded-full blur-md opacity-60 group-hover:opacity-100 transition"></div>
            </div>
            <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-700 to-cyan-500 bg-clip-text text-transparent">
              CyanBites
            </span>
          </Link>

          {/* Desktop Menu - dengan efek hover cyan */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-base font-medium transition-all duration-200 px-2 py-1 rounded-lg ${
                  isActive(item.href)
                    ? 'text-cyan-700 bg-cyan-50'
                    : 'text-gray-600 hover:text-cyan-600 hover:bg-cyan-50/50'
                }`}
              >
                {item.label}
                {isActive(item.href) && (
                  <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-cyan-500 rounded-full"></span>
                )}
              </Link>
            ))}
          </div>

          {/* Right Side - Auth & Mobile Toggle */}
          <div className="flex items-center gap-4">
            {/* Desktop Auth Button dengan gaya cyan */}
            <div className="hidden md:block">
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  className="px-5 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-cyan-600 text-white text-sm font-semibold shadow-md hover:shadow-lg hover:from-cyan-600 hover:to-cyan-700 transition-all transform hover:scale-105"
                >
                  Logout
                </button>
              ) : (
                <Link
                  href="/admin/login"
                  className="px-5 py-2 rounded-full border-2 border-cyan-500 text-cyan-600 text-sm font-semibold hover:bg-cyan-500 hover:text-white transition-all duration-200 hover:shadow-md"
                >
                  Login Admin
                </Link>
              )}
            </div>

            {/* Mobile menu button dengan gaya cyan */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-cyan-600 hover:bg-cyan-50 focus:outline-none transition"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown - Gaya Cyan */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-cyan-100 bg-white/95 backdrop-blur-sm rounded-b-2xl shadow-xl">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 mx-2 rounded-xl text-base font-medium transition ${
                    isActive(item.href)
                      ? 'bg-cyan-50 text-cyan-700 font-semibold border-l-4 border-cyan-500'
                      : 'text-gray-600 hover:bg-cyan-50/50 hover:text-cyan-600'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              {/* Mobile auth buttons dengan gaya cyan */}
              {isLoggedIn ? (
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="mx-4 mt-3 px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-600 text-white text-center font-semibold shadow-md"
                >
                  Logout
                </button>
              ) : (
                <Link
                  href="/admin/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mx-4 mt-3 px-4 py-3 rounded-xl border-2 border-cyan-500 text-cyan-600 text-center font-semibold hover:bg-cyan-500 hover:text-white transition"
                >
                  Login Admin
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}