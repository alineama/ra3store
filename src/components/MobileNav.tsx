import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, ShoppingBag, Heart, User, Search } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';

export default function MobileNav() {
  const { t } = useLanguage();
  const { totalItems, openCart } = useCart();
  const { count } = useWishlist();
  const location = useLocation();
  const navigate = useNavigate();

  const items = [
    { to: '/', icon: Home, label: t('nav.home') },
    { to: '/shop', icon: ShoppingBag, label: t('nav.shop') },
    { to: '/wishlist', icon: Heart, label: t('nav.wishlist'), badge: count },
    { to: '/account', icon: User, label: t('nav.account') },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-cream/97 backdrop-blur-xl border-t border-antique-gold/25 shadow-[0_-4px_24px_rgba(26,21,16,0.08)]">
      <div className="flex items-center justify-around h-[68px] px-1 max-w-md mx-auto">
        {items.map((item) => {
          const active = location.pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`relative flex flex-col items-center justify-center gap-1 flex-1 min-w-0 h-full transition-colors duration-300 ${
                active ? 'text-antique-gold' : 'text-obsidian/45 hover:text-obsidian/70'
              }`}
            >
              {active && <span className="absolute top-0 h-0.5 w-8 bg-antique-gold rounded-full" />}
              <item.icon size={20} strokeWidth={active ? 2.2 : 1.8} />
              <span className="text-[9px] sm:text-[10px] tracking-wide font-medium truncate max-w-full px-1">{item.label}</span>
              {'badge' in item && item.badge ? (
                <span className="absolute top-1.5 end-3 bg-obsidian text-warm-ivory text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {item.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
        <button
          onClick={() => navigate('/search')}
          className="relative flex flex-col items-center justify-center gap-1 flex-1 min-w-0 h-full text-obsidian/45 hover:text-obsidian/70 transition-colors"
        >
          <Search size={20} strokeWidth={1.8} />
          <span className="text-[9px] sm:text-[10px] tracking-wide font-medium truncate max-w-full px-1">{t('nav.search')}</span>
        </button>
        <button
          onClick={openCart}
          className="relative flex flex-col items-center justify-center gap-1 flex-1 min-w-0 h-full text-obsidian/45 hover:text-obsidian/70 transition-colors"
        >
          <ShoppingBag size={20} strokeWidth={1.8} />
          <span className="text-[9px] sm:text-[10px] tracking-wide font-medium truncate max-w-full px-1">{t('nav.cart')}</span>
          {totalItems > 0 && (
            <span className="absolute top-1.5 end-3 bg-antique-gold text-obsidian text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
