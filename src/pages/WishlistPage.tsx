import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCart } from '@/contexts/CartContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useProductBySlug } from '@/lib/useProducts';
import Reveal from '@/components/Reveal';

export default function WishlistPage() {
  const { items, removeItem } = useWishlist();
  const { addItem } = useCart();
  const { lang, t } = useLanguage();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-sand pt-20 md:pt-24 flex items-center justify-center">
        <div className="text-center px-6">
          <Heart size={56} className="text-obsidian/20 mx-auto mb-6" />
          <p className="text-obsidian/50 mb-6 text-lg">{t('wishlist.empty')}</p>
          <Link to="/shop" className="btn-primary">{t('cart.continue')}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sand pt-20 md:pt-24">
      <div className="container-luxury py-10 border-b border-obsidian/5">
        <Reveal>
          <h1 className="section-title text-obsidian">{t('wishlist.title')}</h1>
          <p className="text-obsidian/50 mt-2">{items.length} {t('shop.results')}</p>
        </Reveal>
      </div>

      <div className="container-luxury py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map((item, i) => {
            return (
              <Reveal key={item.productId} delay={(i % 4) * 100}>
                <WishlistItem key={item.productId} item={item} />
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function WishlistItem({ item }: { item: { productId: string; slug: string; name: { ar: string; en: string }; price: number; image: string } }) {
  const { product } = useProductBySlug(item.slug);
  const { removeItem } = useWishlist();
  const { addItem } = useCart();
  const { lang, t } = useLanguage();

  return (
    <div className="group">
      <Link to={`/product/${item.slug}`} className="block relative aspect-[3/4] overflow-hidden bg-cream">
        <img src={item.image} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <button
          onClick={(e) => { e.preventDefault(); removeItem(item.productId); }}
          className="absolute top-3 end-3 w-9 h-9 flex items-center justify-center bg-sand-light/60 backdrop-blur-sm text-antique-gold hover:bg-sand-light transition-all"
        >
          <Heart size={16} fill="currentColor" />
        </button>
      </Link>
      <div className="mt-3 px-1">
        <Link to={`/product/${item.slug}`} className="text-sm font-medium text-obsidian/90 hover:text-antique-gold transition-colors line-clamp-1">
          {lang === 'ar' ? item.name.ar : item.name.en}
        </Link>
        <div className="flex items-center justify-between mt-2">
          <span className="text-antique-gold font-medium text-sm">{item.price} {t('common.egp')}</span>
          {product && (
            <button
              onClick={() => addItem(product, product.sizes[0] || 'M', lang === 'ar' ? product.colors[0].name.ar : product.colors[0].name.en, 1)}
              className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-obsidian/60 hover:text-antique-gold transition-colors"
            >
              <ShoppingBag size={14} />
              {t('wishlist.moveToCart')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
