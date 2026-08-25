import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Reveal from '@/components/Reveal';

export default function FAQPage() {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState<number | null>(0);

  const faqs = [
    {
      q: lang === 'ar' ? 'كم تستغرق مدة التوصيل؟' : 'How long does delivery take?',
      a: lang === 'ar' ? 'التوصيل داخل القاهرة والجيزة يستغرق 2-3 أيام عمل. باقي المحافظات 3-5 أيام عمل. يمكنك تتبع طلبك من صفحة تتبع الطلب.' : 'Delivery within Cairo and Giza takes 2-3 business days. Other governorates take 3-5 business days. You can track your order from the order tracking page.',
    },
    {
      q: lang === 'ar' ? 'هل يمكنني إرجاع المنتج؟' : 'Can I return a product?',
      a: lang === 'ar' ? 'نعم، يمكنك إرجاع أي منتج خلال 14 يوم من الاستلام بشرط أن يكون في حالته الأصلية مع جميع البطاقات. الإرجاع مجاني.' : 'Yes, you can return any product within 14 days of delivery, provided it is in its original condition with all tags. Returns are free.',
    },
    {
      q: lang === 'ar' ? 'ما هي طرق الدفع المتاحة؟' : 'What payment methods are available?',
      a: lang === 'ar' ? 'نقبل البطاقات الائتمانية، الدفع عند الاستلام، المحافظ الرقمية، وخيار التقسيط. جميع المدفوعات آمنة ومشفرة.' : 'We accept credit/debit cards, cash on delivery, digital wallets, and installment options. All payments are secure and encrypted.',
    },
    {
      q: lang === 'ar' ? 'كيف أختار المقاس المناسب؟' : 'How do I choose the right size?',
      a: lang === 'ar' ? 'يمكنك الاطلاع على دليل المقاسات لدينا لمعرفة المقاس المناسب لك. إذا كنت بين مقاسين، ننصح باختيار الأكبر.' : 'You can check our size guide to find your perfect fit. If you are between sizes, we recommend choosing the larger one.',
    },
    {
      q: lang === 'ar' ? 'هل المنتجات أصلية؟' : 'Are the products authentic?',
      a: lang === 'ar' ? 'جميع منتجات RA3 أصلية 100% ومصنعة بأعلى معايير الجودة. كل قطعة تأتي ببطاقة أصالة.' : 'All RA3 products are 100% authentic and manufactured to the highest quality standards. Each piece comes with an authenticity card.',
    },
    {
      q: lang === 'ar' ? 'هل تتوفر الإصدارات المحدودة؟' : 'Are limited editions restocked?',
      a: lang === 'ar' ? 'الإصدارات المحدودة لا تُعاد تصنيعها عادةً. بمجرد نفاد الكمية، لا تتوفر مرة أخرى. ننصح بالشراء مبكرًا.' : 'Limited editions are usually not restocked. Once sold out, they are gone. We recommend purchasing early.',
    },
  ];

  return (
    <div className="min-h-screen bg-sand pt-20 md:pt-24">
      <div className="container-luxury py-10 border-b border-obsidian/5">
        <Reveal>
          <nav className="text-xs text-obsidian/40 mb-3 flex items-center gap-2">
            <Link to="/" className="hover:text-antique-gold transition-colors">{t('nav.home')}</Link>
            <span>/</span>
            <span className="text-obsidian/60">{t('footer.faq')}</span>
          </nav>
          <h1 className="section-title text-obsidian">{t('footer.faq')}</h1>
        </Reveal>
      </div>

      <div className="container-luxury py-12">
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="border border-obsidian/10 hover:border-antique-gold/20 transition-all bg-cream">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-start"
                >
                  <span className="text-obsidian/90 font-medium">{faq.q}</span>
                  <ChevronDown size={18} className={`text-antique-gold shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} />
                </button>
                {open === i && (
                  <div className="px-5 pb-5 text-obsidian/60 leading-relaxed text-sm animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="text-center mt-12">
          <p className="text-obsidian/50 mb-4">{lang === 'ar' ? 'لديك سؤال آخر؟' : 'Still have a question?'}</p>
          <Link to="/contact" className="btn-outline text-sm">
            {t('nav.contact')}
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
