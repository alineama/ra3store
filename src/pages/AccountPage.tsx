import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Package, MapPin, User, Heart, LogOut, ChevronRight, ChevronLeft, Loader2, Save } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import Reveal from '@/components/Reveal';

interface OrderRow {
  id: string;
  order_number: string;
  status: string;
  total: number;
  items: any[];
  created_at: string;
}

export default function AccountPage() {
  const { lang, t } = useLanguage();
  const { count: wishlistCount } = useWishlist();
  const { user, profile, loading, signOut, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'profile' | 'wishlist'>('orders');
  const Chevron = lang === 'ar' ? ChevronLeft : ChevronRight;

  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState('');
  const [form, setForm] = useState({
    full_name: '', phone: '', governorate: '', city: '', street: '', building: '',
  });

  useEffect(() => {
    if (!user) return;
    setOrdersLoading(true);
    supabase
      .from('orders')
      .select('id, order_number, status, total, items, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setOrders((data as OrderRow[]) ?? []);
        setOrdersLoading(false);
      });
  }, [user]);

  useEffect(() => {
    if (profile) {
      setForm({
        full_name: profile.full_name || '',
        phone: profile.phone || '',
        governorate: profile.governorate || '',
        city: profile.city || '',
        street: profile.street || '',
        building: profile.building || '',
      });
    }
  }, [profile]);

  if (loading) {
    return (
      <div className="min-h-screen bg-sand pt-20 flex items-center justify-center">
        <Loader2 size={28} className="animate-spin text-antique-gold" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-sand pt-20 md:pt-24 flex items-center justify-center">
        <div className="text-center max-w-sm px-6">
          <User size={40} className="mx-auto text-obsidian/30 mb-4" />
          <p className="text-obsidian/60 mb-6">{lang === 'ar' ? 'سجّل الدخول لعرض حسابك' : 'Please sign in to view your account'}</p>
          <Link to="/auth" className="btn-primary">{t('auth.login')}</Link>
        </div>
      </div>
    );
  }

  const statusColors: Record<string, string> = {
    shipped: 'text-antique-gold',
    delivered: 'text-green-600',
    processing: 'text-blue-500',
    placed: 'text-blue-500',
    pending_payment: 'text-orange-500',
    cancelled: 'text-red-500',
  };

  const handleSave = async () => {
    setSaving(true);
    setSaveMsg('');
    const { error } = await updateProfile(form);
    setSaving(false);
    setSaveMsg(error
      ? (lang === 'ar' ? 'حدث خطأ، حاول مرة أخرى' : 'Something went wrong')
      : (lang === 'ar' ? 'تم الحفظ' : 'Saved successfully'));
    setTimeout(() => setSaveMsg(''), 3000);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const tabs = [
    { key: 'orders' as const, icon: Package, label: t('account.orders') },
    { key: 'addresses' as const, icon: MapPin, label: t('account.addresses') },
    { key: 'profile' as const, icon: User, label: t('account.profile') },
    { key: 'wishlist' as const, icon: Heart, label: t('account.wishlist'), badge: wishlistCount },
  ];

  return (
    <div className="min-h-screen bg-sand pt-20 md:pt-24">
      <div className="container-luxury py-10 border-b border-obsidian/5">
        <Reveal>
          <h1 className="section-title text-obsidian">{t('account.title')}</h1>
          <p className="text-obsidian/50 mt-2">
            {lang === 'ar' ? 'مرحبًا بعودتك' : 'Welcome back'}{profile?.full_name ? `, ${profile.full_name}` : ''}
          </p>
        </Reveal>
      </div>

      <div className="container-luxury py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <div className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors ${activeTab === tab.key ? 'bg-egyptian-gold/10 text-antique-gold border-s-2 border-egyptian-gold' : 'text-obsidian/60 hover:text-obsidian hover:bg-obsidian/5'}`}
                >
                  <tab.icon size={18} />
                  <span className="flex-1 text-start">{tab.label}</span>
                  {'badge' in tab && tab.badge ? (
                    <span className="bg-egyptian-gold text-obsidian text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                      {tab.badge}
                    </span>
                  ) : null}
                </button>
              ))}
              <button
                onClick={handleSignOut}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-obsidian/60 hover:text-red-500 transition-colors"
              >
                <LogOut size={18} />
                <span className="flex-1 text-start">{t('account.logout')}</span>
              </button>
            </div>
          </aside>

          <div className="lg:col-span-3">
            {activeTab === 'orders' && (
              <Reveal>
                <h2 className="text-xl font-serif font-light text-obsidian mb-6">{t('account.orders')}</h2>
                {ordersLoading ? (
                  <div className="flex justify-center py-12">
                    <Loader2 size={24} className="animate-spin text-antique-gold" />
                  </div>
                ) : orders.length === 0 ? (
                  <div className="p-8 bg-cream border border-obsidian/10 text-center">
                    <Package size={32} className="mx-auto text-obsidian/30 mb-3" />
                    <p className="text-obsidian/50">{lang === 'ar' ? 'لا توجد طلبات بعد' : 'No orders yet'}</p>
                    <Link to="/shop" className="btn-outline text-sm mt-4 inline-block">{t('cart.continue')}</Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="p-5 bg-cream border border-obsidian/10 hover:border-antique-gold/20 transition-all">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <p className="text-obsidian font-medium">{order.order_number}</p>
                            <p className="text-xs text-obsidian/40 mt-1">{new Date(order.created_at).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB')}</p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-obsidian/60">{order.items?.length ?? 0} {lang === 'ar' ? 'منتج' : 'items'}</p>
                            <p className="text-antique-gold font-medium mt-1">{order.total} {t('common.egp')}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`text-xs uppercase tracking-wider ${statusColors[order.status] || 'text-obsidian/50'}`}>
                              {t(`tracking.${order.status}` as 'tracking.placed') || order.status}
                            </span>
                            <Link to="/track-order" className="text-xs text-antique-gold/60 hover:text-antique-gold transition-colors flex items-center gap-1">
                              {t('tracking.track')}
                              <Chevron size={12} />
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Reveal>
            )}

            {activeTab === 'addresses' && (
              <Reveal>
                <h2 className="text-xl font-serif font-light text-obsidian mb-6">{t('account.addresses')}</h2>
                <div className="p-6 bg-cream border border-obsidian/10">
                  {profile?.governorate || profile?.city || profile?.street ? (
                    <p className="text-obsidian/60 text-sm mb-4 leading-relaxed">
                      {[profile.governorate, profile.city, profile.street, profile.building].filter(Boolean).join(', ')}
                    </p>
                  ) : (
                    <p className="text-obsidian/40 text-sm mb-4">{lang === 'ar' ? 'لم يتم حفظ عنوان بعد' : 'No address saved yet'}</p>
                  )}
                  <button onClick={() => setActiveTab('profile')} className="btn-outline text-sm">
                    {lang === 'ar' ? 'تعديل العنوان' : 'Edit Address'}
                  </button>
                </div>
              </Reveal>
            )}

            {activeTab === 'profile' && (
              <Reveal>
                <h2 className="text-xl font-serif font-light text-obsidian mb-6">{t('account.profile')}</h2>
                <div className="p-6 bg-cream border border-obsidian/10 space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="label-luxury">{t('auth.name')}</label>
                      <input type="text" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} className="input-luxury" />
                    </div>
                    <div>
                      <label className="label-luxury">{t('checkout.phone')}</label>
                      <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-luxury" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="label-luxury">{t('checkout.governorate')}</label>
                      <input type="text" value={form.governorate} onChange={(e) => setForm({ ...form, governorate: e.target.value })} className="input-luxury" />
                    </div>
                    <div>
                      <label className="label-luxury">{t('checkout.city')}</label>
                      <input type="text" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="input-luxury" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="label-luxury">{t('checkout.street')}</label>
                      <input type="text" value={form.street} onChange={(e) => setForm({ ...form, street: e.target.value })} className="input-luxury" />
                    </div>
                    <div>
                      <label className="label-luxury">{t('checkout.building')}</label>
                      <input type="text" value={form.building} onChange={(e) => setForm({ ...form, building: e.target.value })} className="input-luxury" />
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <button onClick={handleSave} disabled={saving} className="btn-primary text-sm justify-center disabled:opacity-50">
                      {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                      {lang === 'ar' ? 'حفظ' : 'Save Changes'}
                    </button>
                    {saveMsg && <span className="text-sm text-green-600">{saveMsg}</span>}
                  </div>
                </div>
              </Reveal>
            )}

            {activeTab === 'wishlist' && (
              <Reveal>
                <h2 className="text-xl font-serif font-light text-obsidian mb-6">{t('account.wishlist')}</h2>
                {wishlistCount > 0 ? (
                  <Link to="/wishlist" className="inline-flex items-center gap-2 text-sm text-antique-gold hover:text-royal-gold transition-colors">
                    {t('wishlist.title')} ({wishlistCount})
                    <Chevron size={14} />
                  </Link>
                ) : (
                  <p className="text-obsidian/50">{t('wishlist.empty')}</p>
                )}
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
