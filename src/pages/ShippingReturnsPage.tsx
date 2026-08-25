import { Link } from 'react-router-dom';
import { Truck, RotateCcw, Package, Clock } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Reveal from '@/components/Reveal';

export default function ShippingReturnsPage() {
  const { lang, t } = useLanguage();

  const sections = [
    {
      icon: Truck,
      title: lang === 'ar' ? 'الشحن' : 'Shipping',
      content: lang === 'ar'
        ? 'نوفر الشحن لجميع محافظات مصر. التوصيل داخل القاهرة والجيزة يستغرق 2-3 أيام عمل، وباقي المحافظات 3-5 أيام عمل. رسوم الشحن 50 ج.م وتُحتسب عند الدفع.'
        : 'We offer shipping to all governorates in Egypt. Delivery within Cairo and Giza takes 2-3 business days, other governorates 3-5 business days. Shipping fee is 50 EGP, calculated at checkout.',
    },
    {
      icon: RotateCcw,
      title: lang === 'ar' ? 'الإرجاع والاستبدال' : 'Returns & Exchanges',
      content: lang === 'ar'
        ? 'يمكنك إرجاع أو استبدال أي منتج خلال 14 يوم من الاستلام. يجب أن يكون المنتج في حالته الأصلية مع جميع البطاقات. الإرجاع مجاني. لبدء عملية الإرجاع، تواصل معنا عبر الواتساب أو البريد الإلكتروني.'
        : 'You can return or exchange any product within 14 days of delivery. The product must be in its original condition with all tags. Returns are free. To start a return, contact us via WhatsApp or email.',
    },
    {
      icon: Package,
      title: lang === 'ar' ? 'تتبع الطلب' : 'Order Tracking',
      content: lang === 'ar'
        ? 'بمجرد شحن طلبك، ستصلك رسالة ببريدك الإلكتروني تحتوي على رقم التتبع. يمكنك تتبع طلبك من صفحة تتبع الطلب باستخدام رقم الطلب.'
        : 'Once your order is shipped, you will receive an email with your tracking number. You can track your order from the order tracking page using your order ID.',
    },
    {
      icon: Clock,
      title: lang === 'ar' ? 'وقت المعالجة' : 'Processing Time',
      content: lang === 'ar'
        ? 'تُعالج الطلبات خلال 1-2 يوم عمل من تأكيد الطلب. الطلبات المؤكدة بعد الساعة 3 عصرًا تُعالج في اليوم التالي.'
        : 'Orders are processed within 1-2 business days of confirmation. Orders confirmed after 3 PM are processed the next day.',
    },
  ];

  return (
    <div className="min-h-screen bg-sand pt-20 md:pt-24">
      <div className="container-luxury py-10 border-b border-obsidian/5">
        <Reveal>
          <nav className="text-xs text-obsidian/40 mb-3 flex items-center gap-2">
            <Link to="/" className="hover:text-antique-gold transition-colors">{t('nav.home')}</Link>
            <span>/</span>
            <span className="text-obsidian/60">{t('footer.shipping')}</span>
          </nav>
          <h1 className="section-title text-obsidian">{t('footer.shipping')}</h1>
        </Reveal>
      </div>

      <div className="container-luxury py-12">
        <div className="grid md:grid-cols-2 gap-6">
          {sections.map((section, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="p-6 bg-cream border border-obsidian/10 hover:border-antique-gold/20 transition-all h-full">
                <div className="w-12 h-12 flex items-center justify-center bg-egyptian-gold/10 mb-4">
                  <section.icon size={22} className="text-antique-gold" strokeWidth={1.5} />
                </div>
                <h2 className="text-lg font-medium text-obsidian mb-3">{section.title}</h2>
                <p className="text-sm text-obsidian/60 leading-relaxed">{section.content}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 p-6 border border-antique-gold/15">
          <p className="text-sm text-obsidian/60">
            {lang === 'ar' ? 'لأي استفسارات بخصوص الشحن أو الإرجاع، تواصل معنا على ' : 'For any shipping or return inquiries, contact us at '}
            <Link to="/contact" className="text-antique-gold hover:text-royal-gold transition-colors">support@ra3wear.com</Link>
          </p>
        </Reveal>
      </div>
    </div>
  );
}
