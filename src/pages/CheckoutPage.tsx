import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CreditCard, Banknote, Wallet, CalendarClock, Check, ChevronRight, ChevronLeft, Loader2, Landmark } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { governorates } from '@/data/products';
import { supabase } from '@/lib/supabase';
import Reveal from '@/components/Reveal';

type Step = 'shipping' | 'payment' | 'review';
type PaymentMethod = 'card' | 'cod' | 'wallet' | 'installment';

const icons: Record<string, any> = {
  card: CreditCard,
  cod: Banknote,
  wallet: Wallet,
  installment: CalendarClock,
  paymob: Landmark,
};

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { lang, t } = useLanguage();
  const { profile, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('shipping');
  const [payment, setPayment] = useState<PaymentMethod>('card');
  const [placed, setPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');

  const [paymentMethods, setPaymentMethods] = useState<any[]>([]);
  const [form, setForm] = useState({
    fullName: '', phone: '', governorate: '', city: '', street: '', building: '', notes: '',
  });

  useEffect(() => {
    if (profile) {
      setForm((prev) => ({
        ...prev,
        fullName: prev.fullName || profile.full_name || '',
        phone: prev.phone || profile.phone || '',
        governorate: prev.governorate || profile.governorate || '',
        city: prev.city || profile.city || '',
        street: prev.street || profile.street || '',
        building: prev.building || profile.building || '',
      }));
    }
  }, [profile]);

  const shipping = 50;
  const total = subtotal + shipping;
  const Chevron = lang === 'ar' ? ChevronLeft : ChevronRight;

  useEffect(() => {
    supabase.from('payment_methods').select('*').eq('enabled', true).order('sort_order', { ascending: true })
      .then(({ data }) => {
        if (data && data.length > 0) {
          setPaymentMethods(data);
          setPayment(data[0].id as PaymentMethod);
        }
      });
  }, []);

  const steps = [
    { key: 'shipping' as const, label: t('checkout.shipping') },
    { key: 'payment' as const, label: t('checkout.payment') },
    { key: 'review' as const, label: t('checkout.review') },
  ];

  const handlePlaceOrder = async () => {
    setPlacing(true);
    setError('');
    try {
      const oNum = `RA3-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`;

      const orderItems = items.map((item) => ({
        productId: item.productId,
        name: lang === 'ar' ? item.name.ar : item.name.en,
        size: item.size,
        color: item.color,
        quantity: item.quantity,
        price: item.price,
        image: item.image,
      }));

      const { error: insertError } = await supabase.from('orders').insert({
        order_number: oNum,
        customer_name: form.fullName,
        customer_phone: form.phone,
        governorate: form.governorate,
        city: form.city,
        street: form.street,
        building: form.building,
        notes: form.notes,
        items: orderItems,
        subtotal,
        shipping,
        total,
        payment_method: payment,
        status: payment === 'paymob' ? 'pending_payment' : 'placed',
      });

      if (insertError) throw insertError;

      await updateProfile({
        full_name: form.fullName,
        phone: form.phone,
        governorate: form.governorate,
        city: form.city,
        street: form.street,
        building: form.building,
      });

      if (payment === 'paymob') {
        const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/paymob-checkout`;
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({
            amountCents: Math.round(total * 100),
            currency: 'EGP',
            orderNumber: oNum,
            customer: {
              fullName: form.fullName,
              phone: form.phone,
              email: `${form.phone}@ra3wear.com`,
              city: form.city,
              street: form.street,
              building: form.building,
              governorate: form.governorate,
            },
            items: orderItems.map((it) => ({
              name: it.name,
              price: it.price,
              quantity: it.quantity,
            })),
          }),
        });

        if (!res.ok) {
          const errBody = await res.json().catch(() => ({}));
          throw new Error(errBody.error || `Paymob request failed (${res.status})`);
        }

        const data = await res.json();
        if (!data.redirectUrl) {
          throw new Error('Paymob did not return a redirect URL');
        }

        clearCart();
        window.location.href = data.redirectUrl;
        return;
      }

      setOrderNumber(oNum);
      setPlaced(true);
      clearCart();
      setTimeout(() => navigate('/'), 4000);
    } catch {
      setError(lang === 'ar' ? 'تعذر إتمام الطلب، حاول مرة أخرى' : 'Could not place the order. Please try again.');
    } finally {
      setPlacing(false);
    }
  };

  if (placed) {
    return (
      <div className="min-h-screen bg-sand flex items-center justify-center pt-20">
        <Reveal className="text-center max-w-md px-6">
          <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center border-2 border-egyptian-gold rounded-full">
            <Check size={36} className="text-egyptian-gold" />
          </div>
          <h1 className="section-title text-obsidian mb-4">{t('checkout.success')}</h1>
          <p className="text-egyptian-gold text-lg font-medium mb-2">{orderNumber}</p>
          <p className="text-obsidian/50">{lang === 'ar' ? 'سيتم تحويلك للرئيسية...' : 'Redirecting to home...'}</p>
        </Reveal>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-sand flex items-center justify-center pt-20">
        <div className="text-center">
          <p className="text-obsidian/50 mb-6">{t('cart.empty')}</p>
          <Link to="/shop" className="btn-primary">{t('cart.continue')}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sand pt-20 md:pt-24">
      <div className="container-luxury py-10 border-b border-obsidian/5">
        <Reveal>
          <h1 className="section-title text-obsidian">{t('checkout.title')}</h1>
        </Reveal>
      </div>

      <div className="container-luxury py-12">
        {/* Steps */}
        <div className="flex items-center gap-2 mb-10">
          {steps.map((s, i) => (
            <div key={s.key} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 px-3 py-2 text-sm transition-colors ${step === s.key ? 'text-egyptian-gold' : steps.findIndex((x) => x.key === step) > i ? 'text-egyptian-gold/50' : 'text-obsidian/30'}`}>
                <span className={`w-6 h-6 flex items-center justify-center border text-xs ${step === s.key ? 'border-egyptian-gold bg-egyptian-gold/10' : steps.findIndex((x) => x.key === step) > i ? 'border-egyptian-gold/30' : 'border-obsidian/10'}`}>
                  {steps.findIndex((x) => x.key === step) > i ? <Check size={12} /> : i + 1}
                </span>
                <span className="hidden sm:inline">{s.label}</span>
              </div>
              {i < steps.length - 1 && <Chevron size={14} className="text-obsidian/20" />}
            </div>
          ))}
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-400/10 border border-red-400/20 text-red-400 text-sm">
            {error}
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-10">
          {/* Form */}
          <div className="lg:col-span-2">
            {step === 'shipping' && (
              <Reveal>
                <div className="space-y-5">
                  <h2 className="text-xl font-serif font-light text-obsidian mb-4">{t('checkout.shipping')}</h2>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="label-luxury">{t('checkout.fullName')}</label>
                      <input type="text" required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="input-luxury" />
                    </div>
                    <div>
                      <label className="label-luxury">{t('checkout.phone')}</label>
                      <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-luxury" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="label-luxury">{t('checkout.governorate')}</label>
                      <select value={form.governorate} onChange={(e) => setForm({ ...form, governorate: e.target.value })} className="input-luxury cursor-pointer">
                        <option value="" className="bg-cream">{lang === 'ar' ? 'اختر المحافظة' : 'Select governorate'}</option>
                        {governorates.map((g) => (
                          <option key={g} value={g} className="bg-cream">{g}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="label-luxury">{t('checkout.city')}</label>
                      <input type="text" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="input-luxury" />
                    </div>
                  </div>
                  <div>
                    <label className="label-luxury">{t('checkout.street')}</label>
                    <input type="text" required value={form.street} onChange={(e) => setForm({ ...form, street: e.target.value })} className="input-luxury" />
                  </div>
                  <div>
                    <label className="label-luxury">{t('checkout.building')}</label>
                    <input type="text" value={form.building} onChange={(e) => setForm({ ...form, building: e.target.value })} className="input-luxury" />
                  </div>
                  <div>
                    <label className="label-luxury">{t('checkout.notes')}</label>
                    <textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="input-luxury resize-none" />
                  </div>
                  <button
                    onClick={() => setStep('payment')}
                    disabled={!form.fullName || !form.phone || !form.governorate || !form.city || !form.street}
                    className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {t('checkout.payment')}
                    <Chevron size={16} />
                  </button>
                </div>
              </Reveal>
            )}

            {step === 'payment' && (
              <Reveal>
                <div className="space-y-5">
                  <h2 className="text-xl font-serif font-light text-obsidian mb-4">{t('checkout.payment')}</h2>
                  {paymentMethods.length === 0 ? (
                    <p className="text-obsidian/50">{lang === 'ar' ? 'لا توجد وسائل دفع متاحة' : 'No payment methods available'}</p>
                  ) : (
                    paymentMethods.map((method) => {
                      const Icon = icons[method.id] || CreditCard;
                      const isSelected = payment === method.id;
                      const desc = lang === 'ar' ? method.description_ar : method.description_en;
                      const name = lang === 'ar' ? method.name_ar : method.name_en;
                      return (
                        <div key={method.id}>
                          <button
                            onClick={() => setPayment(method.id as PaymentMethod)}
                            className={`w-full flex items-center gap-4 p-4 border transition-all ${isSelected ? 'border-egyptian-gold bg-egyptian-gold/5' : 'border-obsidian/10 hover:border-obsidian/30'}`}
                          >
                            <Icon size={22} className={isSelected ? 'text-egyptian-gold' : 'text-obsidian/50'} />
                            <span className={`text-sm font-medium ${isSelected ? 'text-egyptian-gold' : 'text-obsidian/70'}`}>{name}</span>
                            <span className={`ms-auto w-5 h-5 rounded-full border-2 ${isSelected ? 'border-egyptian-gold' : 'border-obsidian/20'}`}>
                              {isSelected && <span className="block w-full h-full rounded-full bg-egyptian-gold scale-50" />}
                            </span>
                          </button>
                          {isSelected && desc && (
                            <p className="text-xs text-obsidian/50 mt-1.5 ps-12 leading-relaxed animate-fade-in">{desc}</p>
                          )}
                        </div>
                      );
                    })
                  )}
                  <div className="flex gap-3 pt-4">
                    <button onClick={() => setStep('shipping')} className="btn-ghost">{t('common.back')}</button>
                    <button onClick={() => setStep('review')} className="btn-primary flex-1">
                      {t('checkout.review')}
                      <Chevron size={16} />
                    </button>
                  </div>
                </div>
              </Reveal>
            )}

            {step === 'review' && (
              <Reveal>
                <div className="space-y-6">
                  <h2 className="text-xl font-serif font-light text-obsidian mb-4">{t('checkout.review')}</h2>
                  {/* Shipping summary */}
                  <div className="p-4 bg-cream border border-obsidian/5 space-y-1 text-sm">
                    <p className="text-obsidian font-medium">{form.fullName}</p>
                    <p className="text-obsidian/50">{form.phone}</p>
                    <p className="text-obsidian/50">{form.governorate}, {form.city}, {form.street} {form.building}</p>
                  </div>
                  {/* Items */}
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-4 items-center p-3 bg-cream border border-obsidian/5">
                        <img src={item.image} alt="" className="w-16 h-20 object-cover" />
                        <div className="flex-1">
                          <p className="text-sm text-obsidian font-medium">{lang === 'ar' ? item.name.ar : item.name.en}</p>
                          <p className="text-xs text-obsidian/50">{t('common.size')}: {item.size} · {t('common.color')}: {item.color} · {t('cart.qty')}: {item.quantity}</p>
                        </div>
                        <span className="text-egyptian-gold text-sm font-medium shrink-0">{item.price * item.quantity} {t('common.egp')}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-3 pt-4">
                    <button onClick={() => setStep('payment')} className="btn-ghost">{t('common.back')}</button>
                    <button onClick={handlePlaceOrder} disabled={placing} className="btn-primary flex-1 justify-center">
                      {placing ? <Loader2 size={16} className="animate-spin" /> : null}
                      {placing ? (lang === 'ar' ? 'جاري الطلب...' : 'Placing order...') : t('checkout.placeOrder')}
                    </button>
                  </div>
                </div>
              </Reveal>
            )}
          </div>

          {/* Summary */}
          <div>
            <div className="sticky top-28 p-6 bg-cream border border-egyptian-gold/15 space-y-4">
              <h3 className="text-lg font-medium text-obsidian">{t('checkout.orderSummary')}</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-obsidian/60">{t('cart.subtotal')}</span>
                  <span className="text-obsidian">{subtotal} {t('common.egp')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-obsidian/60">{t('cart.shipping')}</span>
                  <span className="text-obsidian">{shipping} {t('common.egp')}</span>
                </div>
              </div>
              <div className="h-px bg-warm-ivory/5" />
              <div className="flex justify-between items-baseline">
                <span className="text-obsidian/80 font-medium">{t('cart.total')}</span>
                <span className="text-2xl text-egyptian-gold font-medium">{total} {t('common.egp')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
