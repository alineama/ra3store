import { useEffect, useState } from 'react';
import { Search, Eye, X, Package, Clock, Truck, CheckCircle, XCircle, Phone, MapPin, CreditCard } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useLanguage } from '@/contexts/LanguageContext';
import AdminLayout from '@/components/admin/AdminLayout';

type Order = {
  id: string;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  governorate: string;
  city: string;
  street: string;
  building: string;
  notes: string;
  items: any[];
  subtotal: number;
  shipping: number;
  total: number;
  payment_method: string;
  status: string;
  created_at: string;
};

const STATUSES = ['placed', 'pending_payment', 'processing', 'shipped', 'delivered', 'cancelled'];

const statusConfig: Record<string, { icon: any; color: string; label_en: string; label_ar: string }> = {
  placed: { icon: Package, color: 'text-blue-400 border-blue-400/20 bg-blue-400/10', label_en: 'Placed', label_ar: 'تم الطلب' },
  pending_payment: { icon: CreditCard, color: 'text-orange-400 border-orange-400/20 bg-orange-400/10', label_en: 'Pending Payment', label_ar: 'بانتظار الدفع' },
  processing: { icon: Clock, color: 'text-amber-400 border-amber-400/20 bg-amber-400/10', label_en: 'Processing', label_ar: 'قيد المعالجة' },
  shipped: { icon: Truck, color: 'text-purple-400 border-purple-400/20 bg-purple-400/10', label_en: 'Shipped', label_ar: 'تم الشحن' },
  delivered: { icon: CheckCircle, color: 'text-green-400 border-green-400/20 bg-green-400/10', label_en: 'Delivered', label_ar: 'تم التوصيل' },
  cancelled: { icon: XCircle, color: 'text-red-400 border-red-400/20 bg-red-400/10', label_en: 'Cancelled', label_ar: 'ملغي' },
};

export default function AdminOrdersPage() {
  const { lang } = useLanguage();
  const [orders, setOrders] = useState<Order[]>([]);
  const [filtered, setFiltered] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState<Order | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    const { data } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
    setOrders((data || []) as unknown as Order[]);
    setFiltered((data || []) as unknown as Order[]);
    setLoading(false);
  };

  useEffect(() => {
    let result = orders;
    if (statusFilter !== 'all') result = result.filter((o) => o.status === statusFilter);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((o) =>
        o.order_number.toLowerCase().includes(q) ||
        o.customer_name.toLowerCase().includes(q) ||
        o.customer_phone.includes(q)
      );
    }
    setFiltered(result);
  }, [search, statusFilter, orders]);

  const updateStatus = async (orderId: string, status: string) => {
    await supabase.from('orders').update({ status }).eq('id', orderId);
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    if (selected?.id === orderId) setSelected({ ...selected, status });
  };

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  return (
    <AdminLayout>
      <div className="p-6 lg:p-10">
        <h1 className="section-title text-warm-ivory text-3xl mb-8">
          {lang === 'ar' ? 'الطلبات' : 'Orders'}
        </h1>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={18} className="absolute start-3 top-1/2 -translate-y-1/2 text-warm-ivory/30" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={lang === 'ar' ? 'بحث برقم الطلب أو الاسم أو الهاتف...' : 'Search by order #, name, or phone...'}
              className="w-full bg-charcoal border border-warm-ivory/10 ps-10 pe-4 py-2.5 text-sm text-warm-ivory placeholder-warm-ivory/30 focus:border-egyptian-gold focus:outline-none transition-colors"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-charcoal border border-warm-ivory/10 px-4 py-2.5 text-sm text-warm-ivory focus:border-egyptian-gold focus:outline-none transition-colors cursor-pointer"
          >
            <option value="all">{lang === 'ar' ? 'كل الحالات' : 'All Statuses'}</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{statusConfig[s].label_en}</option>
            ))}
          </select>
        </div>

        {/* Table */}
        {loading ? (
          <p className="text-warm-ivory/30 text-sm py-12 text-center">{lang === 'ar' ? 'جاري التحميل...' : 'Loading...'}</p>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <Package size={48} className="text-warm-ivory/20 mx-auto mb-4" />
            <p className="text-warm-ivory/40">{lang === 'ar' ? 'لا توجد طلبات' : 'No orders found'}</p>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-warm-ivory/10 text-xs uppercase tracking-wider text-warm-ivory/40">
                    <th className="text-start py-3 px-4 font-medium">{lang === 'ar' ? 'رقم الطلب' : 'Order #'}</th>
                    <th className="text-start py-3 px-4 font-medium">{lang === 'ar' ? 'العميل' : 'Customer'}</th>
                    <th className="text-start py-3 px-4 font-medium">{lang === 'ar' ? 'التاريخ' : 'Date'}</th>
                    <th className="text-start py-3 px-4 font-medium">{lang === 'ar' ? 'الإجمالي' : 'Total'}</th>
                    <th className="text-start py-3 px-4 font-medium">{lang === 'ar' ? 'الدفع' : 'Payment'}</th>
                    <th className="text-start py-3 px-4 font-medium">{lang === 'ar' ? 'الحالة' : 'Status'}</th>
                    <th className="text-end py-3 px-4 font-medium"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((order) => {
                    const cfg = statusConfig[order.status];
                    return (
                      <tr key={order.id} className="border-b border-warm-ivory/5 hover:bg-charcoal/50 transition-colors">
                        <td className="py-3 px-4 text-sm text-egyptian-gold font-medium">{order.order_number}</td>
                        <td className="py-3 px-4 text-sm text-warm-ivory">{order.customer_name}</td>
                        <td className="py-3 px-4 text-xs text-warm-ivory/50">{formatDate(order.created_at)}</td>
                        <td className="py-3 px-4 text-sm text-warm-ivory">{Number(order.total).toLocaleString()} EGP</td>
                        <td className="py-3 px-4 text-xs text-warm-ivory/60 uppercase">{order.payment_method}</td>
                        <td className="py-3 px-4">
                          <select
                            value={order.status}
                            onChange={(e) => updateStatus(order.id, e.target.value)}
                            className={`text-xs px-2 py-1 border cursor-pointer bg-transparent ${cfg.color} focus:outline-none`}
                          >
                            {STATUSES.map((s) => (
                              <option key={s} value={s} className="bg-charcoal text-warm-ivory">{statusConfig[s].label_en}</option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 px-4 text-end">
                          <button onClick={() => setSelected(order)} className="text-warm-ivory/40 hover:text-egyptian-gold transition-colors">
                            <Eye size={16} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="lg:hidden space-y-3">
              {filtered.map((order) => {
                const cfg = statusConfig[order.status];
                return (
                  <div key={order.id} className="p-4 bg-charcoal border border-warm-ivory/5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-egyptian-gold font-medium">{order.order_number}</span>
                      <button onClick={() => setSelected(order)} className="text-warm-ivory/40 hover:text-egyptian-gold">
                        <Eye size={16} />
                      </button>
                    </div>
                    <p className="text-sm text-warm-ivory">{order.customer_name}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-warm-ivory/50">{formatDate(order.created_at)}</span>
                      <span className="text-sm text-warm-ivory">{Number(order.total).toLocaleString()} EGP</span>
                    </div>
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order.id, e.target.value)}
                      className={`mt-3 w-full text-xs px-2 py-1.5 border cursor-pointer bg-transparent ${cfg.color} focus:outline-none`}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s} className="bg-charcoal text-warm-ivory">{statusConfig[s].label_en}</option>
                      ))}
                    </select>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Order detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-obsidian/80 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-charcoal border border-egyptian-gold/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-charcoal border-b border-warm-ivory/10 p-5 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium text-egyptian-gold">{selected.order_number}</h3>
                <p className="text-xs text-warm-ivory/40 mt-1">{formatDate(selected.created_at)}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-warm-ivory/40 hover:text-warm-ivory">
                <X size={20} />
              </button>
            </div>

            <div className="p-5 space-y-5">
              {/* Customer info */}
              <div>
                <h4 className="text-xs uppercase tracking-wider text-egyptian-gold mb-3">{lang === 'ar' ? 'بيانات العميل' : 'Customer Info'}</h4>
                <div className="space-y-2 text-sm">
                  <p className="text-warm-ivory">{selected.customer_name}</p>
                  <p className="text-warm-ivory/60 flex items-center gap-2"><Phone size={14} /> {selected.customer_phone}</p>
                  <p className="text-warm-ivory/60 flex items-center gap-2"><MapPin size={14} /> {selected.governorate}, {selected.city}, {selected.street} {selected.building}</p>
                  {selected.notes && <p className="text-warm-ivory/50 text-xs italic">{selected.notes}</p>}
                </div>
              </div>

              {/* Items */}
              <div>
                <h4 className="text-xs uppercase tracking-wider text-egyptian-gold mb-3">{lang === 'ar' ? 'المنتجات' : 'Items'}</h4>
                <div className="space-y-2">
                  {(selected.items || []).map((item: any, i: number) => (
                    <div key={i} className="flex items-center gap-3 p-2 bg-obsidian border border-warm-ivory/5">
                      {item.image && <img src={item.image} alt="" className="w-12 h-14 object-cover" />}
                      <div className="flex-1">
                        <p className="text-sm text-warm-ivory">{item.name || (lang === 'ar' ? item.name?.ar : item.name?.en)}</p>
                        <p className="text-xs text-warm-ivory/40">
                          {item.size && `${item.size} · `}{item.color && `${item.color} · `}Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="text-sm text-egyptian-gold">{(item.price * item.quantity).toLocaleString()} EGP</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div className="space-y-1 text-sm border-t border-warm-ivory/10 pt-4">
                <div className="flex justify-between text-warm-ivory/60"><span>{lang === 'ar' ? 'المجموع الفرعي' : 'Subtotal'}</span><span>{Number(selected.subtotal).toLocaleString()} EGP</span></div>
                <div className="flex justify-between text-warm-ivory/60"><span>{lang === 'ar' ? 'الشحن' : 'Shipping'}</span><span>{Number(selected.shipping).toLocaleString()} EGP</span></div>
                <div className="flex justify-between text-warm-ivory font-medium pt-2 border-t border-warm-ivory/10"><span>{lang === 'ar' ? 'الإجمالي' : 'Total'}</span><span className="text-egyptian-gold">{Number(selected.total).toLocaleString()} EGP</span></div>
                <div className="flex justify-between text-warm-ivory/60 pt-2"><span>{lang === 'ar' ? 'وسيلة الدفع' : 'Payment'}</span><span className="uppercase text-xs">{selected.payment_method}</span></div>
              </div>

              {/* Status changer */}
              <div>
                <h4 className="text-xs uppercase tracking-wider text-egyptian-gold mb-3">{lang === 'ar' ? 'تغيير الحالة' : 'Change Status'}</h4>
                <div className="flex flex-wrap gap-2">
                  {STATUSES.map((s) => {
                    const cfg = statusConfig[s];
                    const active = selected.status === s;
                    return (
                      <button
                        key={s}
                        onClick={() => updateStatus(selected.id, s)}
                        className={`flex items-center gap-1.5 px-3 py-2 text-xs border transition-all ${
                          active ? cfg.color : 'border-warm-ivory/10 text-warm-ivory/40 hover:border-warm-ivory/30'
                        }`}
                      >
                        <cfg.icon size={14} />
                        {lang === 'ar' ? cfg.label_ar : cfg.label_en}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
