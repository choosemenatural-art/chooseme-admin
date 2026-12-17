'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';

const navItems = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    exact: true,
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="14" y="3" rx="1" /><rect width="7" height="7" x="14" y="14" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" /></svg>
  },
  {
    name: 'Products',
    href: '/dashboard/products',
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
  },
  {
    name: 'Categories',
    href: '/dashboard/categories',
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></svg>
  },
  {
    name: 'Orders',
    href: '/dashboard/orders',
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7.5 4.27 9 5.15" /><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></svg>
  },
  {
    name: 'Banners',
    href: '/dashboard/banners',
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></svg>
  },
  {
    name: 'Customers',
    href: '/dashboard/customers',
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
  },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

function BrandHeader() {
  return (
    <Link href="/dashboard" className="flex items-center gap-3 min-w-0" aria-label="Choose me natural soap dashboard">
      <span className="w-11 h-11 rounded-xl bg-cream flex items-center justify-center shrink-0 shadow-sm">
        <Image src="/logo-mark.png" alt="" width={34} height={34} priority />
      </span>
      <span className="flex flex-col min-w-0 leading-tight">
        <span className="font-serif text-[17px] text-white truncate">Choose me natural soap</span>
        <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-brand-300">Admin</span>
      </span>
    </Link>
  );
}

function SidebarNav({ onNavClick, onLogout }: { onNavClick: () => void; onLogout: () => void }) {
  const pathname = usePathname();

  return (
    <>
      <div className="flex-1 overflow-y-auto py-2">
        <nav className="px-4 space-y-1">
          {navItems.map((item) => {
            const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onNavClick}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center justify-between px-4 min-h-12 rounded-xl transition-colors ${isActive
                    ? 'bg-brand-800 text-white font-semibold ring-1 ring-inset ring-brand-600/40'
                    : 'text-ink-300 hover:text-white hover:bg-white/5 font-medium'
                  }`}
              >
                <div className="flex items-center gap-4">
                  <span className={isActive ? "text-brand-200" : "text-ink-400"}>{item.icon}</span>
                  <span className="text-[15px]">{item.name}</span>
                </div>
                {isActive && (
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-5 border-t border-white/10">
        <button
          onClick={onLogout}
          className="flex items-center gap-4 w-full min-h-11 px-4 rounded-xl text-red-300 hover:text-red-200 hover:bg-white/5 transition-colors font-semibold text-[15px]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" x2="9" y1="12" y2="12" /></svg>
          Sign Out
        </button>
      </div>
    </>
  );
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    router.push('/admin-login');
  };

  return (
    <>
      {/* ===== DESKTOP SIDEBAR (always visible, in-flow) ===== */}
      <aside className="hidden lg:flex w-[260px] bg-brand-950 text-ink-300 flex-col shrink-0">
        <div className="flex items-center h-[100px] px-6 shrink-0 border-b border-white/10">
          <BrandHeader />
        </div>
        <SidebarNav onNavClick={() => { }} onLogout={handleLogout} />
      </aside>

      {/* ===== MOBILE SIDEBAR (fixed overlay drawer) ===== */}
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-brand-950/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[280px] max-w-[85vw] bg-brand-950 text-ink-300 flex flex-col transition-transform duration-300 ease-in-out lg:hidden ${isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="flex items-center justify-between gap-2 h-[72px] px-5 shrink-0 border-b border-white/10">
          <BrandHeader />
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="shrink-0 w-10 h-10 flex items-center justify-center rounded-lg text-ink-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        <SidebarNav onNavClick={onClose} onLogout={handleLogout} />
      </aside>
    </>
  );
}
