import { useState, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, FolderTree, Layers, CreditCard,
  FileText, ShoppingCart, LogOut, Menu, X, Store, TrendingUp, MessageCircle, Instagram,
} from 'lucide-react';
import { useAdmin } from '@/contexts/AdminContext';
import { useLanguage } from '@/contexts/LanguageContext';
import Logo from '@/components/Logo';

const navItems = [
  { to: '/admin', label: { en: 'Dashboard', ar: 'الرئيسية' }, icon: LayoutDashboard },
  { to: '/admin/orders', label: { en: 'Orders', ar: 'الطلبات' }, icon: ShoppingCart },
  { to: '/admin/products', label: { en: 'Products', ar: 'المنتجات' }, icon: Package },
  { to: '/admin/categories', label: { en: 'Categories', ar: 'الفئات' }, icon: FolderTree },
  { to: '/admin/collections', label: { en: 'Collections', ar: 'المجموعات' }, icon: Layers },
  { to: '/admin/payment-methods', label: { en: 'Payment Methods', ar: 'وسائل الدفع' }, icon: CreditCard },
  { to: '/admin/chat', label: { en: 'Live Chat', ar: 'المحادثات' }, icon: MessageCircle },
  { to: '/admin/instagram', label: { en: 'Instagram Feed', ar: 'انستجرام' }, icon: Instagram },
  { to: '/admin/content', label: { en: 'Site Content', ar: 'محتوى الموقع' }, icon: FileText },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { logout } = useAdmin();
  const { lang } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path: string) =>
    path === '/admin' ? location.pathname === '/admin' : location.pathname.startsWith(path);

  return (
    <div className="min-h-screen bg-obsidian flex" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 z-50 h-screen w-64 bg-charcoal border-e border-egyptian-gold/15 flex flex-col transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : (lang === 'ar' ? 'translate-x-full' : '-translate-x-full')
        } lg:translate-x-0`}
      >
        <div className="p-6 border-b border-warm-ivory/5">
          <Link to="/admin" className="flex justify-center">
            <Logo size="md" />
          </Link>
          <p className="text-center text-[10px] uppercase tracking-[0.3em] text-egyptian-gold/60 mt-3">
            {lang === 'ar' ? 'لوحة التحكم' : 'Admin Panel'}
          </p>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          {navItems.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-6 py-3 text-sm transition-all border-e-2 ${
                  active
                    ? 'border-egyptian-gold text-egyptian-gold bg-egyptian-gold/5'
                    : 'border-transparent text-warm-ivory/50 hover:text-warm-ivory hover:bg-warm-ivory/5'
                }`}
              >
                <item.icon size={18} />
                {lang === 'ar' ? item.label.ar : item.label.en}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-warm-ivory/5 space-y-1">
          <Link
            to="/"
            className="flex items-center gap-3 px-2 py-2.5 text-sm text-warm-ivory/50 hover:text-egyptian-gold transition-colors"
          >
            <Store size={18} />
            {lang === 'ar' ? 'عرض المتجر' : 'View Store'}
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-2 py-2.5 text-sm text-warm-ivory/50 hover:text-red-400 transition-colors"
          >
            <LogOut size={18} />
            {lang === 'ar' ? 'تسجيل الخروج' : 'Sign Out'}
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-obsidian/70 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile header */}
        <header className="lg:hidden sticky top-0 z-30 bg-charcoal border-b border-egyptian-gold/15 px-4 py-3 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)} className="text-warm-ivory">
            <Menu size={22} />
          </button>
          <Link to="/admin" className="flex items-center">
            <Logo size="sm" />
          </Link>
          <div className="w-10" />
        </header>

        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Close button for mobile sidebar */}
      {sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(false)}
          className="fixed top-4 end-4 z-[60] lg:hidden text-warm-ivory"
        >
          <X size={24} />
        </button>
      )}
    </div>
  );
}

export { navItems };
