import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import type { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
  view?: 'grid' | 'list';
  variant?: 'dark' | 'light';
}

export default function ProductCard({ product, view = 'grid', variant = 'light' }: ProductCardProps) {
  const { lang, t } = useLanguage();
  const { addItem } = useCart();
  const { toggleItem, hasItem } = useWishlist();

  const name = lang === 'ar' ? product.name.ar : product.name.en;
  const inWishlist = hasItem(product.id);
  const light = variant === 'light';

  const text = light ? 'text-obsidian' : 'text-warm-ivory';
  const textMuted = light ? 'text-obsidian/60' : 'text-warm-ivory/60';
  const textSubtle = light ? 'text-obsidian/50' : 'text-warm-ivory/50';
  const textFaint = light ? 'text-obsidian/30' : 'text-warm-ivory/30';
  const textMain = light ? 'text-obsidian/90' : 'text-warm-ivory/90';
  const borderFaint = light ? 'border-obsidian/10' : 'border-warm-ivory/10';
  const borderSubtle = light ? 'border-obsidian/20' : 'border-warm-ivory/20';
  const overlayBg = light ? 'bg-warm-ivory/40' : 'bg-obsidian/40';
  const overlayHover = light ? 'hover:bg-warm-ivory/60' : 'hover:bg-obsidian/60';
  const badgeBg = light ? 'bg-obsidian/10 text-antique-gold' : 'bg-warm-ivory/10 text-royal-gold';

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes.length > 1 ? product.sizes[1] : product.sizes[0];
    const defaultColor = lang === 'ar' ? product.colors[0].name.ar : product.colors[0].name.en;
    addItem(product, defaultSize, defaultColor, 1);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
    });
  };

  if (view === 'list') {
    return (
      <Link to={`/product/${product.slug}`} className={`group flex gap-5 ${light ? 'bg-warm-ivory' : 'bg-charcoal'} ${borderFaint} hover:border-egyptian-gold/20 transition-all duration-500 p-4`}>
        <div className={`relative w-28 h-36 sm:w-32 sm:h-40 shrink-0 overflow-hidden ${light ? 'bg-papyrus-beige' : 'bg-obsidian'}`}>
          <img src={product.images[0]} alt={name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </div>
        <div className="flex-1 flex flex-col justify-between py-1 min-w-0">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h3 className={`text-base sm:text-lg font-medium ${textMain} group-hover:text-egyptian-gold transition-colors`}>{name}</h3>
              {product.badge && (
                <span className={`text-[10px] uppercase tracking-wider px-2 py-1 shrink-0 ${product.badge === 'new' ? 'bg-egyptian-gold text-obsidian' : badgeBg}`}>
                  {product.badge === 'new' ? t('product.new') : t('product.bestSeller')}
                </span>
              )}
            </div>
            <p className={`text-sm ${textSubtle} mt-1 line-clamp-2`}>{lang === 'ar' ? product.description.ar : product.description.en}</p>
            <div className="flex gap-1.5 mt-3">
              {product.colors.map((c, i) => (
                <span key={i} className={`w-4 h-4 rounded-full border ${borderSubtle}`} style={{ backgroundColor: c.hex }} />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between mt-3">
            <span className="text-egyptian-gold font-medium">{product.price} {t('common.egp')}</span>
            <button onClick={handleQuickAdd} className={`text-xs uppercase tracking-wider ${textMuted} hover:text-egyptian-gold transition-colors`}>
              {t('product.quickAdd')}
            </button>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/product/${product.slug}`} className="group block">
      <div className={`relative aspect-[3/4] overflow-hidden ${light ? 'bg-papyrus-beige' : 'bg-obsidian'}`}>
        {/* Front image */}
        <img
          src={product.images[0]}
          alt={name}
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:opacity-0 group-hover:scale-105"
        />
        {/* Second image on hover */}
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={name}
            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
          />
        )}

        {/* Badge */}
        {product.badge && (
          <span className={`absolute top-3 start-3 text-[10px] uppercase tracking-wider px-2.5 py-1 z-10 ${product.badge === 'new' ? 'bg-egyptian-gold text-obsidian' : `${badgeBg} backdrop-blur-sm`}`}>
            {product.badge === 'new' ? t('product.new') : t('product.bestSeller')}
          </span>
        )}

        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          className={`absolute top-3 end-3 w-9 h-9 flex items-center justify-center backdrop-blur-sm transition-all duration-300 z-10 ${
            inWishlist ? 'bg-egyptian-gold text-obsidian' : `${overlayBg} ${textMuted} ${overlayHover} hover:text-egyptian-gold`
          }`}
        >
          <Heart size={16} fill={inWishlist ? 'currentColor' : 'none'} />
        </button>

        {/* Hover actions */}
        <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex gap-2">
          <button
            onClick={handleQuickAdd}
            disabled={product.stock === 0}
            className="flex-1 min-w-0 bg-egyptian-gold text-obsidian text-[10px] sm:text-xs uppercase tracking-wider py-2.5 sm:py-3 hover:bg-royal-gold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5"
          >
            <ShoppingBag size={14} className="shrink-0" />
            <span className="truncate">{product.stock === 0 ? t('product.soldOut') : t('product.quickAdd')}</span>
          </button>
          <span className={`w-9 h-9 sm:w-11 sm:h-11 shrink-0 ${overlayBg} backdrop-blur-sm flex items-center justify-center ${textMuted}`}>
            <Eye size={16} />
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="mt-3 px-1">
        <h3 className={`text-sm font-medium ${textMain} group-hover:text-egyptian-gold transition-colors line-clamp-1`}>
          {name}
        </h3>
        <div className="flex items-center justify-between mt-1.5">
          <div className="flex items-baseline gap-2">
            <span className="text-egyptian-gold font-medium">{product.price} {t('common.egp')}</span>
            {product.oldPrice && (
              <span className={`text-xs ${textFaint} line-through`}>{product.oldPrice}</span>
            )}
          </div>
          <div className="flex gap-1">
            {product.colors.slice(0, 4).map((c, i) => (
              <span key={i} className={`w-3 h-3 rounded-full border ${borderSubtle}`} style={{ backgroundColor: c.hex }} />
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
