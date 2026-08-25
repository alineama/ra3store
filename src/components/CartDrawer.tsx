import { Link } from 'react-router-dom';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useLanguage } from '@/contexts/LanguageContext';

export default function CartDrawer() {
  const { items, isCartOpen, closeCart, removeItem, updateQuantity, subtotal, totalItems } = useCart();
  const { lang, t } = useLanguage();

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[80] bg-obsidian/50 backdrop-blur-sm transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeCart}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 bottom-0 end-0 z-[90] w-full max-w-md bg-cream border-s border-antique-gold/20 flex flex-col transition-transform duration-300 ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full rtl:-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-antique-gold/10">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-antique-gold" />
            <span className="text-lg font-medium text-obsidian">
              {t('cart.title')} ({totalItems})
            </span>
          </div>
          <button onClick={closeCart} className="text-obsidian/60 hover:text-antique-gold transition-colors">
            <X size={22} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full px-6 text-center">
              <ShoppingBag size={48} className="text-obsidian/20 mb-4" />
              <p className="text-obsidian/50 mb-6">{t('cart.empty')}</p>
              <Link to="/shop" onClick={closeCart} className="btn-outline text-sm">
                {t('cart.continue')}
              </Link>
            </div>
          ) : (
            <div className="p-5 space-y-4">
              {items.map((item) => (
                <div key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-4 pb-4 border-b border-obsidian/5">
                  <Link to={`/product/${item.slug}`} onClick={closeCart} className="shrink-0">
                    <img src={item.image} alt="" className="w-20 h-24 object-cover bg-sand-light" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to={`/product/${item.slug}`} onClick={closeCart} className="text-sm font-medium text-obsidian hover:text-antique-gold transition-colors line-clamp-1">
                      {lang === 'ar' ? item.name.ar : item.name.en}
                    </Link>
                    <p className="text-xs text-obsidian/50 mt-1">
                      {t('common.size')}: {item.size} · {t('common.color')}: {item.color}
                    </p>
                    <p className="text-antique-gold font-medium mt-2">
                      {item.price} {t('common.egp')}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-obsidian/10">
                        <button
                          onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-obsidian/60 hover:text-antique-gold transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm text-obsidian">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-obsidian/60 hover:text-antique-gold transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.productId, item.size, item.color)}
                        className="text-xs text-obsidian/40 hover:text-red-500 transition-colors"
                      >
                        {t('cart.remove')}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-antique-gold/10 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-obsidian/60">{t('cart.subtotal')}</span>
              <span className="text-lg font-medium text-antique-gold">
                {subtotal} {t('common.egp')}
              </span>
            </div>
            <Link to="/checkout" onClick={closeCart} className="btn-primary w-full text-sm">
              {t('cart.checkout')}
            </Link>
            <Link to="/cart" onClick={closeCart} className="btn-ghost w-full text-sm justify-center">
              {t('cart.title')}
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
