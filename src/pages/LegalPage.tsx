import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import Reveal from '@/components/Reveal';

export default function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const { lang, t } = useLanguage();
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? t('footer.privacy') : t('footer.terms');

  const sections = isPrivacy
    ? [
        { h: lang === 'ar' ? 'المعلومات التي نجمعها' : 'Information We Collect', p: lang === 'ar' ? 'نجمع معلومات تقدمها طوعًا عند إنشاء حساب أو إتمام طلب، مثل الاسم والبريد الإلكتروني ورقم الهاتف وعنوان الشحن.' : 'We collect information you voluntarily provide when creating an account or completing a purchase, such as your name, email, phone number, and shipping address.' },
        { h: lang === 'ar' ? 'كيف نستخدم معلوماتك' : 'How We Use Your Information', p: lang === 'ar' ? 'نستخدم معلوماتك لمعالجة الطلبات والتوصيل والرد على استفساراتك وتحسين خدماتنا. لا نبيع معلوماتك لأي طرف ثالث.' : 'We use your information to process orders, deliver products, respond to inquiries, and improve our services. We never sell your information to third parties.' },
        { h: lang === 'ar' ? 'حماية البيانات' : 'Data Protection', p: lang === 'ar' ? 'نستخدم إجراءات أمنية متقدمة لحماية بياناتك، بما في ذلك التشفير والوصول المقيد. معاملاتك المالية محمية ببروتوكول SSL.' : 'We use advanced security measures to protect your data, including encryption and restricted access. Your financial transactions are protected by SSL protocol.' },
        { h: lang === 'ar' ? 'ملفات تعريف الارتباط' : 'Cookies', p: lang === 'ar' ? 'نستخدم ملفات تعريف الارتباط لتحسين تجربتك على الموقع. يمكنك تعطيلها من إعدادات المتصفح.' : 'We use cookies to enhance your browsing experience. You can disable them in your browser settings.' },
        { h: lang === 'ar' ? 'حقوقك' : 'Your Rights', p: lang === 'ar' ? 'لديك حق الوصول لبياناتك وتصحيحها أو حذفها في أي وقت. تواصل معنا لممارسة هذه الحقوق.' : 'You have the right to access, correct, or delete your data at any time. Contact us to exercise these rights.' },
      ]
    : [
        { h: lang === 'ar' ? 'قبول الشروط' : 'Acceptance of Terms', p: lang === 'ar' ? 'باستخدام موقع RA3 أو إتمام أي طلب، فإنك توافق على هذه الشروط والأحكام.' : 'By using the RA3 website or completing any purchase, you agree to these terms and conditions.' },
        { h: lang === 'ar' ? 'المنتجات والتسعير' : 'Products & Pricing', p: lang === 'ar' ? 'نبذل قصارى جهدنا لعرض المنتجات والأسعار بدقة. نحتفظ بالحق في تعديل الأسعار وتوفر المنتجات دون إشعار مسبق.' : 'We make every effort to display products and prices accurately. We reserve the right to modify prices and product availability without prior notice.' },
        { h: lang === 'ar' ? 'الطلبات والدفع' : 'Orders & Payment', p: lang === 'ar' ? 'جميع الطلبات تخضع للتأكيد. نحتفظ بالحق في رفض أو إلغاء أي طلب. يجب أن تكون جميع معلومات الدفع صحيحة ومصرح بها.' : 'All orders are subject to confirmation. We reserve the right to refuse or cancel any order. All payment information must be valid and authorized.' },
        { h: lang === 'ar' ? 'الشحن والإرجاع' : 'Shipping & Returns', p: lang === 'ar' ? 'الشحن داخل مصر فقط. الإرجاع متاح خلال 14 يوم من الاستلام بشرط أن يكون المنتج في حالته الأصلية.' : 'Shipping within Egypt only. Returns are accepted within 14 days of delivery, provided the product is in its original condition.' },
        { h: lang === 'ar' ? 'الملكية الفكرية' : 'Intellectual Property', p: lang === 'ar' ? 'جميع التصاميم والشعارات والمحتوى على موقع RA3 ملكية فكرية محمية. لا يجوز نسخها أو استخدامها دون إذن.' : 'All designs, logos, and content on the RA3 website are protected intellectual property. They may not be copied or used without permission.' },
        { h: lang === 'ar' ? 'حدود المسؤولية' : 'Limitation of Liability', p: lang === 'ar' ? 'لا نتحمل مسؤولية أي أضرار غير مباشرة أو عرضية ناتجة عن استخدام منتجاتنا أو موقعنا.' : 'We are not liable for any indirect or incidental damages arising from the use of our products or website.' },
      ];

  return (
    <div className="min-h-screen bg-sand pt-20 md:pt-24">
      <div className="container-luxury py-10 border-b border-obsidian/5">
        <Reveal>
          <nav className="text-xs text-obsidian/40 mb-3 flex items-center gap-2">
            <Link to="/" className="hover:text-egyptian-gold transition-colors">{t('nav.home')}</Link>
            <span>/</span>
            <span className="text-obsidian/60">{title}</span>
          </nav>
          <h1 className="section-title text-obsidian">{title}</h1>
          <p className="text-obsidian/40 text-sm mt-2">{lang === 'ar' ? 'آخر تحديث: يوليو 2026' : 'Last updated: July 2026'}</p>
        </Reveal>
      </div>

      <div className="container-luxury py-12">
        <div className="max-w-3xl space-y-8">
          {sections.map((section, i) => (
            <Reveal key={i} delay={i * 50}>
              <div>
                <h2 className="text-lg font-medium text-egyptian-gold mb-2">{section.h}</h2>
                <p className="text-obsidian/60 leading-relaxed">{section.p}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 pt-8 border-t border-obsidian/5">
          <p className="text-sm text-obsidian/50">
            {lang === 'ar' ? 'لأي أسئلة بخصوص ' : 'For any questions regarding '}
            {title}
            {lang === 'ar' ? '، تواصل معنا على ' : ', contact us at '}
            <Link to="/contact" className="text-egyptian-gold hover:text-royal-gold transition-colors">support@ra3wear.com</Link>
          </p>
        </Reveal>
      </div>
    </div>
  );
}
