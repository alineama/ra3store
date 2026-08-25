import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, X, ShoppingBag, Tag } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useProducts } from '@/lib/useProducts';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal } = useCart();
  const { lang, t } = useLanguage();
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');

  const applyCoupon = () => {
    if (coupon.toUpperCase() === 'RA310') {
      setDiscount(Math.round(subtotal * 0.1));
      setCouponMsg(lang === 'ar' ? 'تم تطبيق خصم 10%' : '10% discount applied');
    } else {
      setCouponMsg(lang === 'ar' ? 'كود غير صالح' : 'Invalid code');
    }
  };

  const shipping = subtotal > 0 ? 50 : 0;
  const total = subtotal - discount + shipping;
  const { products } = useProducts();
  const recommended = products.filter((p) => !items.some((i) => i.productId === p.id)).slice(0, 4);

  return (
    <div className="min-h-screen bg-sand pt-20 md:pt-24">
      <div className="container-luxury py-10 border-b border-obsidian/5">
        <Reveal>
          <h1 className="section-title text-obsidian">{t('cart.title')}</h1>
        </Reveal>
      </div>

      {items.length === 0 ? (
        <div className="container-luxury py-20 flex flex-col items-center justify-center text-center">
          <ShoppingBag size={56} className="text-obsidian/20 mb-6" />
          <p className="text-obsidian/50 mb-6 text-lg">{t('cart.empty')}</p>
          <Link to="/shop" className="btn-primary">{t('cart.continue')}</Link>
        </div>
      ) : (
        <div className="container-luxury py-12">
          <div className="grid lg:grid-cols-3 gap-6 lg:gap-10">
            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-4 p-4 bg-cream border border-obsidian/5">
                  <Link to={`/product/${item.slug}`} className="shrink-0">
                    <img src={item.image} alt="" className="w-24 h-32 object-cover bg-sand-light" />
                  </Link>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link to={`/product/${item.slug}`} className="text-obsidian font-medium hover:text-egyptian-gold transition-colors">
                          {lang === 'ar' ? item.name.ar : item.name.en}
                        </Link>
                        <button onClick={() => removeItem(item.productId, item.size, item.color)} className="text-obsidian/40 hover:text-red-400 transition-colors">
                          <X size={18} />
                        </button>
                      </div>
                      <p className="text-sm text-obsidian/50 mt-1">
                        {t('common.size')}: {item.size} · {t('common.color')}: {item.color}
                      </p>
                      <p className="text-egyptian-gold font-medium mt-2">{item.price} {t('common.egp')}</p>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-obsidian/10">
                        <button onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)} className="w-9 h-9 flex items-center justify-center text-obsidian/60 hover:text-egyptian-gold transition-colors">
                          <Minus size={14} />
                        </button>
                        <span className="w-10 text-center text-sm">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)} className="w-9 h-9 flex items-center justify-center text-obsidian/60 hover:text-egyptian-gold transition-colors">
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="text-sm text-obsidian/40">{item.price * item.quantity} {t('common.egp')}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 p-6 bg-cream border border-egyptian-gold/15 space-y-5">
                <h2 className="text-lg font-medium text-obsidian">{t('checkout.orderSummary')}</h2>

                {/* Coupon */}
                <div>
                  <label className="label-luxury flex items-center gap-1.5"><Tag size={12} />{t('cart.coupon')}</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder={t('cart.couponPlaceholder')}
                      className="flex-1 bg-transparent border border-obsidian/10 px-3 py-2 text-sm text-obsidian placeholder-warm-ivory/30 focus:border-egyptian-gold focus:outline-none"
                    />
                    <button onClick={applyCoupon} className="px-4 py-2 text-xs uppercase tracking-wider border border-egyptian-gold/30 text-egyptian-gold hover:bg-egyptian-gold/10 transition-colors">
                      {t('cart.apply')}
                    </button>
                  </div>
                  {couponMsg && <p className={`text-xs mt-2 ${discount > 0 ? 'text-egyptian-gold' : 'text-red-400'}`}>{couponMsg}</p>}
                </div>

                <div className="h-px bg-warm-ivory/5" />

                {/* Totals */}
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-obsidian/60">{t('cart.subtotal')}</span>
                    <span className="text-obsidian">{subtotal} {t('common.egp')}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-egyptian-gold">{lang === 'ar' ? 'خصم' : 'Discount'}</span>
                      <span className="text-egyptian-gold">-{discount} {t('common.egp')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-obsidian/60">{t('cart.shipping')}</span>
                    <span className="text-obsidian">{shipping} {t('common.egp')}</span>
                  </div>
                </div>

                <div className="h-px bg-warm-ivory/5" />

                <div className="flex justify-between items-baseline">
                  <span className="text-obsidian/80 font-medium">{t('cart.total')}</span>
                  <span className="text-2xl text-egyptian-gold font-medium">{total} {t('common.egp')}</span>
                </div>

                <Link to="/checkout" className="btn-primary w-full text-sm">{t('cart.checkout')}</Link>
                <Link to="/shop" className="btn-ghost w-full text-sm justify-center">{t('cart.continue')}</Link>
              </div>
            </div>
          </div>

          {/* Recommended */}
          {recommended.length > 0 && (
            <section className="mt-20">
              <Reveal className="mb-8">
                <h2 className="text-2xl font-serif font-light text-obsidian">{t('cart.recommended')}</h2>
                <div className="gold-line w-16 mt-3" />
              </Reveal>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {recommended.map((p, i) => (
                  <Reveal key={p.id} delay={i * 100}>
                    <ProductCard product={p} />
                  </Reveal>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
