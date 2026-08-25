import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, User, Heart, ShoppingBag, Menu, X, Globe, ChevronDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useAuth } from '@/contexts/AuthContext';
import { fetchCategories, type CategoryRow } from '@/lib/catalog';
import Logo from '@/components/Logo';


export default function Header() {
  const { lang, t, toggleLang } = useLanguage();
  const { totalItems, openCart } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { user, profile } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [megaOpen, setMegaOpen] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [allCats, setAllCats] = useState<CategoryRow[]>([]);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(null);
    setMobileSection(null);
  }, [location.pathname]);

  useEffect(() => {
    fetchCategories().then(setAllCats).catch(() => {});
  }, []);

  const isTransparent = false;

  const navLinks = [
    { to: '/', key: 'nav.home' as const },
    { to: '/shop', key: 'nav.shop' as const, mega: 'shop' },
    { to: '/collections', key: 'nav.collections' as const, mega: 'collections' },
    { to: '/new-arrivals', key: 'nav.newArrivals' as const },
    { to: '/about', key: 'nav.about' as const },
    { to: '/contact', key: 'nav.contact' as const },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isTransparent
            ? 'bg-transparent'
            : 'bg-sand-light/95 backdrop-blur-md border-b border-antique-gold/20'
        }`}
      >
        <div className="container-luxury">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Mobile menu button */}
            <button
              className="lg:hidden text-obsidian p-2 -ms-2"
              onClick={() => setMobileOpen(true)}
              aria-label="Menu"
            >
              <Menu size={22} />
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <Logo size="md" className="transition-transform duration-300 group-hover:scale-105" />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <div
                  key={link.to}
                  className="relative h-full flex items-center"
                  onMouseEnter={() => link.mega && setMegaOpen(link.mega)}
                  onMouseLeave={() => link.mega && setMegaOpen(null)}
                >
                  <Link
                    to={link.to}
                    className={`relative flex items-center gap-1.5 h-full text-[13px] tracking-wide transition-colors duration-300 hover:text-antique-gold ${
                      location.pathname === link.to ? 'text-antique-gold' : 'text-obsidian/80'
                    }`}
                  >
                    {t(link.key)}
                    {link.mega && <ChevronDown size={13} className={`transition-transform duration-300 ${megaOpen === link.mega ? 'rotate-180' : ''}`} />}
                    {location.pathname === link.to && <span className="absolute bottom-0 start-0 end-0 h-0.5 bg-antique-gold" />}
                  </Link>
                  {link.mega === 'shop' && megaOpen === 'shop' && (
                    <MegaMenu>
                      <div className="mb-5 flex items-start justify-between gap-8">
                        <div>
                          <span className="text-[10px] uppercase tracking-[0.25em] text-antique-gold">{lang === 'ar' ? 'اكتشف التشكيلة' : 'Explore the edit'}</span>
                          <h3 className="mt-1 font-serif text-xl text-obsidian">{t('nav.shop')}</h3>
                        </div>
                        <Sparkles size={20} strokeWidth={1.5} className="text-antique-gold/70" />
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 md:gap-x-8 gap-y-1">
                        {allCats.map((cat) => (
                          <Link key={cat.id} to={`/category/${cat.id}`} className="group flex items-center justify-between border-b border-obsidian/5 py-3 text-sm text-obsidian/70 hover:text-antique-gold transition-colors">
                            {lang === 'ar' ? cat.name_ar : cat.name_en}
                            <ArrowUpRight size={13} className="opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                          </Link>
                        ))}
                      </div>
                      <div className="mt-5 pt-4 border-t border-antique-gold/15 flex items-center gap-7">
                        <Link to="/new-arrivals" className="text-[11px] uppercase tracking-[0.18em] text-antique-gold hover:text-royal-gold transition-colors">{t('mega.newArrivals')}</Link>
                        <Link to="/best-sellers" className="text-[11px] uppercase tracking-[0.18em] text-antique-gold hover:text-royal-gold transition-colors">{t('mega.bestSellers')}</Link>
                      </div>
                    </MegaMenu>
                  )}
                  {link.mega === 'collections' && megaOpen === 'collections' && (
                    <MegaMenu wide>
                      <div className="mb-5 flex items-start justify-between gap-8">
                        <div>
                          <span className="text-[10px] uppercase tracking-[0.25em] text-antique-gold">{lang === 'ar' ? 'قصص مصممة للارتداء' : 'Stories made to wear'}</span>
                          <h3 className="mt-1 font-serif text-xl text-obsidian">{t('nav.collections')}</h3>
                        </div>
                        <Link to="/collections" className="text-xs text-obsidian/50 hover:text-antique-gold transition-colors">{t('common.viewAll')}</Link>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {[
                          ['sun-gods', lang === 'ar' ? 'آلهة الشمس' : 'The Sun Gods'],
                          ['royal-lines', lang === 'ar' ? 'الخطوط الملكية' : 'Royal Lines'],
                          ['desert-nomad', lang === 'ar' ? 'بدوي الصحراء' : 'Desert Nomad'],
                          ['pharaohs-code', lang === 'ar' ? 'شفرة الفراعنة' : 'Pharaohs Code'],
                        ].map(([slug, label]) => (
                          <Link key={slug} to={`/collection/${slug}`} className="group rounded-lg border border-obsidian/10 bg-sand-light/40 p-4 hover:border-antique-gold/50 hover:bg-sand-light transition-all">
                            <span className="mb-8 block text-antique-gold/60 transition-transform group-hover:translate-x-1"><ArrowUpRight size={18} /></span>
                            <span className="text-sm text-obsidian/75 group-hover:text-antique-gold transition-colors">{label}</span>
                          </Link>
                        ))}
                      </div>
                    </MegaMenu>
                  )}
                </div>
              ))}
            </nav>

            {/* Right icons */}
            <div className="flex items-center gap-3 md:gap-4">
              <button
                className="text-obsidian/80 hover:text-antique-gold transition-colors p-1"
                onClick={() => setSearchOpen(true)}
                aria-label={t('nav.search')}
              >
                <Search size={18} />
              </button>
              <button
                className="text-obsidian/80 hover:text-antique-gold transition-colors p-1 text-xs font-medium hidden sm:block"
                onClick={toggleLang}
              >
                {lang === 'ar' ? 'EN' : 'ع'}
              </button>
              <Link to={user ? '/account' : '/auth'} className="text-obsidian/80 hover:text-antique-gold transition-colors p-1 hidden sm:block" aria-label={t('nav.account')}>
                <User size={18} />
              </Link>
              <Link to="/wishlist" className="relative text-obsidian/80 hover:text-antique-gold transition-colors p-1" aria-label={t('nav.wishlist')}>
                <Heart size={18} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -end-1 bg-obsidian text-warm-ivory text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <button
                className="relative text-obsidian/80 hover:text-antique-gold transition-colors p-1"
                onClick={openCart}
                aria-label={t('nav.cart')}
              >
                <ShoppingBag size={18} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -end-1 bg-obsidian text-warm-ivory text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-obsidian/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute top-0 bottom-0 start-0 w-[88%] max-w-md bg-cream border-e border-antique-gold/20 overflow-y-auto animate-slide-in-start shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between p-5 bg-cream/95 backdrop-blur-md border-b border-antique-gold/15">
              <div>
                <Logo size="sm" />
                <span className="mt-2 block text-[9px] uppercase tracking-[0.28em] text-antique-gold">{lang === 'ar' ? 'ارتدِ إرثك' : 'Wear your legacy'}</span>
              </div>
              <button onClick={() => setMobileOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full border border-obsidian/10 text-obsidian/70 hover:border-antique-gold hover:text-antique-gold transition-colors" aria-label="Close menu">
                <X size={20} />
              </button>
            </div>
            <nav className="p-5">
              {navLinks.map((link) => link.mega ? (
                <div key={link.to} className="border-b border-obsidian/10">
                  <div className="flex items-center justify-between">
                    <Link to={link.to} className={`flex-1 py-4 text-lg ${location.pathname === link.to ? 'text-antique-gold' : 'text-obsidian/80'}`}>{t(link.key)}</Link>
                    <button onClick={() => setMobileSection(mobileSection === link.mega ? null : link.mega!)} className="p-3 text-obsidian/50 hover:text-antique-gold" aria-label={t(link.key)}>
                      <ChevronDown size={18} className={`transition-transform ${mobileSection === link.mega ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                  {mobileSection === link.mega && <div className="pb-3 ps-3 animate-fade-in">
                    {link.mega === 'shop' ? <>
                      {allCats.map((cat) => <Link key={cat.id} to={`/category/${cat.id}`} className="block border-s-2 border-obsidian/10 py-2.5 ps-4 text-sm text-obsidian/60 hover:border-antique-gold hover:text-antique-gold transition-colors">{lang === 'ar' ? cat.name_ar : cat.name_en}</Link>)}
                      <Link to="/new-arrivals" className="mt-2 block py-2.5 ps-4 text-xs uppercase tracking-wider text-antique-gold">{t('mega.newArrivals')}</Link>
                      <Link to="/best-sellers" className="block py-2.5 ps-4 text-xs uppercase tracking-wider text-antique-gold">{t('mega.bestSellers')}</Link>
                    </> : [
                      ['sun-gods', lang === 'ar' ? 'آلهة الشمس' : 'The Sun Gods'],
                      ['royal-lines', lang === 'ar' ? 'الخطوط الملكية' : 'Royal Lines'],
                      ['desert-nomad', lang === 'ar' ? 'بدوي الصحراء' : 'Desert Nomad'],
                      ['pharaohs-code', lang === 'ar' ? 'شفرة الفراعنة' : 'Pharaohs Code'],
                    ].map(([slug, label]) => <Link key={slug} to={`/collection/${slug}`} className="block border-s-2 border-obsidian/10 py-2.5 ps-4 text-sm text-obsidian/60 hover:border-antique-gold hover:text-antique-gold transition-colors">{label}</Link>)}
                  </div>}
                </div>
              ) : <Link key={link.to} to={link.to} className={`block border-b border-obsidian/10 py-4 text-lg transition-colors ${location.pathname === link.to ? 'text-antique-gold' : 'text-obsidian/80 hover:text-antique-gold'}`}>{t(link.key)}</Link>)}
              <div className="mt-6 grid grid-cols-2 gap-2">
                <Link to={user ? '/account' : '/auth'} className="rounded-lg border border-obsidian/10 p-3 text-sm text-obsidian/70 hover:border-antique-gold hover:text-antique-gold transition-colors">{user ? (profile?.full_name || t('nav.account')) : t('auth.login')}</Link>
                <Link to="/wishlist" className="rounded-lg border border-obsidian/10 p-3 text-sm text-obsidian/70 hover:border-antique-gold hover:text-antique-gold transition-colors">{t('nav.wishlist')}</Link>
                <Link to="/faq" className="rounded-lg border border-obsidian/10 p-3 text-sm text-obsidian/70 hover:border-antique-gold hover:text-antique-gold transition-colors">{t('footer.faq')}</Link>
                <Link to="/size-guide" className="rounded-lg border border-obsidian/10 p-3 text-sm text-obsidian/70 hover:border-antique-gold hover:text-antique-gold transition-colors">{t('footer.sizeGuide')}</Link>
              </div>
              <button onClick={toggleLang} className="mt-6 flex items-center gap-2 text-sm text-obsidian/70 hover:text-antique-gold transition-colors"><Globe size={16} />{lang === 'ar' ? 'English' : 'العربية'}</button>
            </nav>
          </div>
        </div>
      )}

      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[70]">
          <div className="absolute inset-0 bg-obsidian/50 backdrop-blur-md" onClick={() => setSearchOpen(false)} />
          <div className="relative max-w-2xl mx-auto pt-24 px-6">
            <div className="bg-cream border border-antique-gold/20 p-6">
              <div className="flex items-center gap-3 border-b border-antique-gold/20 pb-4">
                <Search size={20} className="text-antique-gold" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchQuery.trim()) {
                      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
                      setSearchOpen(false);
                    }
                  }}
                  placeholder={t('search.placeholder')}
                  className="flex-1 bg-transparent text-obsidian text-lg placeholder-obsidian/30 focus:outline-none"
                />
                <button onClick={() => setSearchOpen(false)} className="text-obsidian/50 hover:text-antique-gold">
                  <X size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function MegaMenu({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="absolute top-full start-0 pt-3 animate-fade-in" style={{ left: '50%', transform: 'translateX(-50%)' }}>
      <div className={`relative rounded-b-xl border border-antique-gold/20 bg-cream p-5 md:p-6 shadow-[0_18px_45px_rgba(26,21,16,0.16)] before:absolute before:-top-3 before:start-0 before:end-0 before:h-3 ${wide ? 'w-[min(640px,calc(100vw-2rem))]' : 'w-[min(500px,calc(100vw-2rem))]'}`}>
        {children}
      </div>
    </div>
  );
}
