import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingCart, Package, TrendingUp, AlertTriangle, ArrowRight, ArrowLeft, Clock,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useLanguage } from '@/contexts/LanguageContext';
import AdminLayout from '@/components/admin/AdminLayout';

type Order = {
  id: string;
  order_number: string;
  customer_name: string;
  total: number;
  status: string;
  created_at: string;
};

export default function AdminDashboard() {
  const { lang } = useLanguage();
  const Arrow = lang === 'ar' ? ArrowLeft : ArrowRight;
  const [stats, setStats] = useState({ products: 0, orders: 0, revenue: 0, lowStock: 0 });
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [{ count: productCount }, { count: orderCount }, { data: ordersData }] = await Promise.all([
          supabase.from('products').select('*', { count: 'exact', head: true }),
          supabase.from('orders').select('*', { count: 'exact', head: true }),
          supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(5),
        ]);

        const { data: lowStockData } = await supabase.from('products').select('*', { count: 'exact', head: true }).lt('stock', 5);
        const revenue = (ordersData || []).reduce((sum, o: any) => {
          if (o.status !== 'cancelled') return sum + Number(o.total);
          return sum;
        }, 0);

        setStats({
          products: productCount || 0,
          orders: orderCount || 0,
          revenue,
          lowStock: (lowStockData as any)?.length || 0,
        });
        setRecentOrders((ordersData || []) as unknown as Order[]);
      } catch (e) {
        // tables may be empty
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const statusColors: Record<string, string> = {
    placed: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
    processing: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
    shipped: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
    delivered: 'text-green-400 bg-green-400/10 border-green-400/20',
    cancelled: 'text-red-400 bg-red-400/10 border-red-400/20',
  };

  const statCards = [
    { label: lang === 'ar' ? 'إجمالي الطلبات' : 'Total Orders', value: stats.orders, icon: ShoppingCart, color: 'text-blue-400' },
    { label: lang === 'ar' ? 'إجمالي المنتجات' : 'Total Products', value: stats.products, icon: Package, color: 'text-egyptian-gold' },
    { label: lang === 'ar' ? 'الإيرادات' : 'Revenue', value: `${stats.revenue.toLocaleString()} EGP`, icon: TrendingUp, color: 'text-green-400' },
    { label: lang === 'ar' ? 'مخزون منخفض' : 'Low Stock', value: stats.lowStock, icon: AlertTriangle, color: 'text-red-400' },
  ];

  return (
    <AdminLayout>
      <div className="p-6 lg:p-10">
        <div className="mb-8">
          <h1 className="section-title text-warm-ivory text-3xl">
            {lang === 'ar' ? 'لوحة التحكم' : 'Dashboard'}
          </h1>
          <p className="text-warm-ivory/40 text-sm mt-2">
            {lang === 'ar' ? 'نظرة عامة على متجرك' : 'Overview of your store'}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {statCards.map((card, i) => (
            <div key={i} className="p-5 bg-charcoal border border-warm-ivory/5 hover:border-egyptian-gold/20 transition-all">
              <div className="flex items-center justify-between mb-3">
                <card.icon size={22} className={card.color} />
              </div>
              <p className="text-2xl font-medium text-warm-ivory">{loading ? '—' : card.value}</p>
              <p className="text-xs text-warm-ivory/40 mt-1 uppercase tracking-wider">{card.label}</p>
            </div>
          ))}
        </div>

        {/* Recent Orders */}
        <div className="p-6 bg-charcoal border border-warm-ivory/5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-medium text-warm-ivory flex items-center gap-2">
              <Clock size={18} className="text-egyptian-gold" />
              {lang === 'ar' ? 'أحدث الطلبات' : 'Recent Orders'}
            </h2>
            <Link to="/admin/orders" className="flex items-center gap-1 text-sm text-egyptian-gold hover:text-royal-gold transition-colors">
              {lang === 'ar' ? 'عرض الكل' : 'View All'}
              <Arrow size={14} />
            </Link>
          </div>

          {loading ? (
            <p className="text-warm-ivory/30 text-sm py-8 text-center">{lang === 'ar' ? 'جاري التحميل...' : 'Loading...'}</p>
          ) : recentOrders.length === 0 ? (
            <p className="text-warm-ivory/30 text-sm py-8 text-center">
              {lang === 'ar' ? 'لا توجد طلبات بعد' : 'No orders yet'}
            </p>
          ) : (
            <div className="space-y-2">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-3 bg-obsidian border border-warm-ivory/5 hover:border-egyptian-gold/15 transition-all">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-warm-ivory">{order.order_number}</span>
                    <span className="text-xs text-warm-ivory/40">{order.customer_name}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-egyptian-gold">{Number(order.total).toLocaleString()} EGP</span>
                    <span className={`text-xs px-2 py-1 border ${statusColors[order.status] || statusColors.placed}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick links */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {[
            { to: '/admin/products', label: lang === 'ar' ? 'إدارة المنتجات' : 'Manage Products', icon: Package },
            { to: '/admin/payment-methods', label: lang === 'ar' ? 'وسائل الدفع' : 'Payment Methods', icon: TrendingUp },
            { to: '/admin/content', label: lang === 'ar' ? 'تعديل المحتوى' : 'Edit Content', icon: AlertTriangle },
          ].map((link, i) => (
            <Link key={i} to={link.to} className="p-5 bg-charcoal border border-warm-ivory/5 hover:border-egyptian-gold/30 transition-all group">
              <link.icon size={22} className="text-egyptian-gold mb-3" />
              <p className="text-sm text-warm-ivory group-hover:text-egyptian-gold transition-colors">{link.label}</p>
            </Link>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
