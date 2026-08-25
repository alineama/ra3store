import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Package, Clock, Truck, CheckCircle, Circle, XCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/lib/supabase';
import Reveal from '@/components/Reveal';

type Order = {
  id: string;
  order_number: string;
  customer_name: string;
  total: number;
  status: string;
  created_at: string;
  items: any[];
};

export default function OrderTrackingPage() {
  const { lang, t } = useLanguage();
  const [orderId, setOrderId] = useState('');
  const [order, setOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const statusOrder = ['placed', 'processing', 'shipped', 'delivered'];
  const statusConfig: Record<string, { icon: any; label_en: string; label_ar: string }> = {
    placed: { icon: Package, label_en: 'Order Placed', label_ar: 'تم الطلب' },
    processing: { icon: Clock, label_en: 'Processing', label_ar: 'قيد المعالجة' },
    shipped: { icon: Truck, label_en: 'Shipped', label_ar: 'تم الشحن' },
    delivered: { icon: CheckCircle, label_en: 'Delivered', label_ar: 'تم التوصيل' },
    cancelled: { icon: XCircle, label_en: 'Cancelled', label_ar: 'ملغي' },
  };

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId) return;
    setLoading(true);
    setSearched(true);
    const { data } = await supabase.from('orders').select('*').eq('order_number', orderId.toUpperCase()).maybeSingle();
    setOrder((data as unknown as Order) || null);
    setLoading(false);
  };

  const currentStep = order && order.status !== 'cancelled' ? statusOrder.indexOf(order.status) : -1;

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

  return (
    <div className="min-h-screen bg-sand pt-20 md:pt-24">
      <div className="container-luxury py-10 border-b border-obsidian/5">
        <Reveal>
          <nav className="text-xs text-obsidian/40 mb-3 flex items-center gap-2">
            <Link to="/" className="hover:text-egyptian-gold transition-colors">{t('nav.home')}</Link>
            <span>/</span>
            <span className="text-obsidian/60">{t('tracking.title')}</span>
          </nav>
          <h1 className="section-title text-obsidian">{t('tracking.title')}</h1>
        </Reveal>
      </div>

      <div className="container-luxury py-12">
        <div className="max-w-2xl mx-auto">
          <Reveal>
            <form onSubmit={handleTrack} className="flex gap-3 mb-10">
              <div className="flex-1 relative">
                <Search size={18} className="absolute start-3 top-1/2 -translate-y-1/2 text-obsidian/30" />
                <input
                  type="text"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  placeholder={t('tracking.orderId')}
                  className="w-full bg-transparent border border-obsidian/10 ps-10 pe-4 py-3 text-obsidian placeholder-warm-ivory/30 focus:border-egyptian-gold focus:outline-none transition-colors"
                />
              </div>
              <button type="submit" className="btn-primary text-sm">{t('tracking.track')}</button>
            </form>
          </Reveal>

          {loading && (
            <div className="text-center py-20">
              <p className="text-obsidian/50">{lang === 'ar' ? 'جاري البحث...' : 'Searching...'}</p>
            </div>
          )}

          {!loading && searched && !order && (
            <div className="text-center py-20">
              <Package size={48} className="text-obsidian/20 mx-auto mb-4" />
              <p className="text-obsidian/50">{lang === 'ar' ? 'لم يتم العثور على طلب بهذا الرقم' : 'No order found with this number'}</p>
            </div>
          )}

          {!loading && order && (
            <Reveal delay={200}>
              <div className="p-6 bg-cream border border-egyptian-gold/15">
                {order.status === 'cancelled' ? (
                  <div className="text-center py-8">
                    <XCircle size={48} className="text-red-400 mx-auto mb-4" />
                    <p className="text-red-400 text-lg font-medium">{statusConfig.cancelled.label_en}</p>
                    <p className="text-obsidian/50 text-sm mt-2">{lang === 'ar' ? 'تم إلغاء هذا الطلب' : 'This order has been cancelled'}</p>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <p className="text-obsidian font-medium">{order.order_number}</p>
                        <p className="text-xs text-obsidian/40 mt-1">
                          {lang === 'ar' ? `${order.items?.length || 0} منتجات` : `${order.items?.length || 0} items`}
                        </p>
                      </div>
                      <span className="text-egyptian-gold text-sm">{order.total} {t('common.egp')}</span>
                    </div>

                    <div className="space-y-6">
                      {statusOrder.map((statusKey, i) => {
                        const completed = i <= currentStep;
                        const current = i === currentStep;
                        const cfg = statusConfig[statusKey];
                        return (
                          <div key={statusKey} className="flex gap-4">
                            <div className="flex flex-col items-center">
                              <div className={`w-10 h-10 flex items-center justify-center border-2 transition-all ${completed ? 'border-egyptian-gold bg-egyptian-gold/10' : 'border-obsidian/10'} ${current ? 'scale-110' : ''}`}>
                                {completed ? <cfg.icon size={18} className="text-egyptian-gold" /> : <Circle size={16} className="text-obsidian/20" />}
                              </div>
                              {i < statusOrder.length - 1 && (
                                <div className={`w-px h-12 mt-2 ${i < currentStep ? 'bg-egyptian-gold/30' : 'bg-warm-ivory/10'}`} />
                              )}
                            </div>
                            <div className="pt-2">
                              <p className={`text-sm font-medium ${completed ? 'text-obsidian' : 'text-obsidian/40'}`}>
                                {lang === 'ar' ? cfg.label_ar : cfg.label_en}
                              </p>
                              {i === 0 && <p className="text-xs text-obsidian/40 mt-1">{formatDate(order.created_at)}</p>}
                              {i === currentStep && i === statusOrder.length - 1 && (
                                <p className="text-xs text-green-400 mt-1">{lang === 'ar' ? 'تم التوصيل' : 'Delivered'}</p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            </Reveal>
          )}

          {!loading && !searched && (
            <div className="text-center py-20">
              <Package size={48} className="text-obsidian/20 mx-auto mb-4" />
              <p className="text-obsidian/50">{lang === 'ar' ? 'أدخل رقم الطلب لتتبعه' : 'Enter your order ID to track it'}</p>
              <p className="text-obsidian/30 text-xs mt-2">{lang === 'ar' ? 'مثال: RA3-2401' : 'Example: RA3-2401'}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
