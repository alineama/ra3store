import { useEffect, useState } from 'react';
import { CreditCard, Banknote, Wallet, CalendarClock, Check, Save, Loader2, Landmark } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useLanguage } from '@/contexts/LanguageContext';
import AdminLayout from '@/components/admin/AdminLayout';

type PaymentMethod = {
  id: string;
  name_en: string;
  name_ar: string;
  description_en: string;
  description_ar: string;
  enabled: boolean;
  sort_order: number;
};

const icons: Record<string, any> = {
  card: CreditCard,
  cod: Banknote,
  wallet: Wallet,
  installment: CalendarClock,
  paymob: Landmark,
};

export default function AdminPaymentMethodsPage() {
  const { lang } = useLanguage();
  const [methods, setMethods] = useState<PaymentMethod[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetchMethods();
  }, []);

  const fetchMethods = async () => {
    setLoading(true);
    const { data } = await supabase.from('payment_methods').select('*').order('sort_order', { ascending: true });
    setMethods((data || []) as unknown as PaymentMethod[]);
    setLoading(false);
  };

  const toggleEnabled = (id: string) => {
    setMethods((prev) => prev.map((m) => (m.id === id ? { ...m, enabled: !m.enabled } : m)));
  };

  const updateField = (id: string, field: keyof PaymentMethod, value: string) => {
    setMethods((prev) => prev.map((m) => (m.id === id ? { ...m, [field]: value } : m)));
  };

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    await Promise.all(
      methods.map((m) =>
        supabase.from('payment_methods').update({
          name_en: m.name_en,
          name_ar: m.name_ar,
          description_en: m.description_en,
          description_ar: m.description_ar,
          enabled: m.enabled,
        }).eq('id', m.id)
      )
    );
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="p-10 text-center text-warm-ivory/30">{lang === 'ar' ? 'جاري التحميل...' : 'Loading...'}</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="p-6 lg:p-10 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="section-title text-warm-ivory text-3xl">
              {lang === 'ar' ? 'وسائل الدفع' : 'Payment Methods'}
            </h1>
            <p className="text-warm-ivory/40 text-sm mt-2">
              {lang === 'ar' ? 'تحكم في وسائل الدفع المتاحة واكتب وصف لكل وسيلة' : 'Control available payment methods and write a description for each'}
            </p>
          </div>
          <button onClick={handleSave} disabled={saving} className="btn-primary text-sm">
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {saving ? (lang === 'ar' ? 'جاري الحفظ...' : 'Saving...') : (lang === 'ar' ? 'حفظ' : 'Save')}
          </button>
        </div>

        {saved && (
          <div className="mb-4 p-3 bg-green-400/10 border border-green-400/20 text-green-400 text-sm flex items-center gap-2 animate-fade-in">
            <Check size={16} />
            {lang === 'ar' ? 'تم حفظ التغييرات بنجاح' : 'Changes saved successfully'}
          </div>
        )}

        <div className="space-y-4">
          {methods.map((method) => {
            const Icon = icons[method.id] || CreditCard;
            return (
              <div key={method.id} className={`p-5 bg-charcoal border transition-all ${method.enabled ? 'border-egyptian-gold/20' : 'border-warm-ivory/5'}`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 flex items-center justify-center border ${method.enabled ? 'border-egyptian-gold/30 bg-egyptian-gold/10' : 'border-warm-ivory/10'}`}>
                      <Icon size={20} className={method.enabled ? 'text-egyptian-gold' : 'text-warm-ivory/30'} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-warm-ivory">{lang === 'ar' ? method.name_ar : method.name_en}</p>
                      <p className="text-xs text-warm-ivory/40 uppercase">{method.id}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleEnabled(method.id)}
                    className={`relative w-12 h-6 rounded-full transition-colors ${method.enabled ? 'bg-egyptian-gold' : 'bg-warm-ivory/10'}`}
                  >
                    <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-obsidian transition-transform ${method.enabled ? 'end-0.5' : 'start-0.5'}`} />
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs uppercase tracking-wider text-egyptian-gold/60 mb-1.5 block">{lang === 'ar' ? 'الاسم (إنجليزي)' : 'Name (English)'}</label>
                    <input
                      type="text"
                      value={method.name_en}
                      onChange={(e) => updateField(method.id, 'name_en', e.target.value)}
                      className="w-full bg-obsidian border border-warm-ivory/10 px-3 py-2 text-sm text-warm-ivory focus:border-egyptian-gold focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-wider text-egyptian-gold/60 mb-1.5 block">{lang === 'ar' ? 'الاسم (عربي)' : 'Name (Arabic)'}</label>
                    <input
                      type="text"
                      value={method.name_ar}
                      onChange={(e) => updateField(method.id, 'name_ar', e.target.value)}
                      dir="rtl"
                      className="w-full bg-obsidian border border-warm-ivory/10 px-3 py-2 text-sm text-warm-ivory focus:border-egyptian-gold focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-wider text-egyptian-gold/60 mb-1.5 block">{lang === 'ar' ? 'الوصف (إنجليزي)' : 'Description (English)'}</label>
                    <textarea
                      rows={3}
                      value={method.description_en}
                      onChange={(e) => updateField(method.id, 'description_en', e.target.value)}
                      className="w-full bg-obsidian border border-warm-ivory/10 px-3 py-2 text-sm text-warm-ivory focus:border-egyptian-gold focus:outline-none transition-colors resize-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-wider text-egyptian-gold/60 mb-1.5 block">{lang === 'ar' ? 'الوصف (عربي)' : 'Description (Arabic)'}</label>
                    <textarea
                      rows={3}
                      value={method.description_ar}
                      onChange={(e) => updateField(method.id, 'description_ar', e.target.value)}
                      dir="rtl"
                      className="w-full bg-obsidian border border-warm-ivory/10 px-3 py-2 text-sm text-warm-ivory focus:border-egyptian-gold focus:outline-none transition-colors resize-none"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AdminLayout>
  );
}
