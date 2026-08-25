import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import Reveal from '@/components/Reveal';

export default function SizeGuidePage() {
  const { lang, t } = useLanguage();

  const tshirtSizes = [
    { size: 'S', chest: '96', length: '68', shoulder: '46' },
    { size: 'M', chest: '104', length: '70', shoulder: '48' },
    { size: 'L', chest: '112', length: '72', shoulder: '50' },
    { size: 'XL', chest: '120', length: '74', shoulder: '52' },
    { size: 'XXL', chest: '128', length: '76', shoulder: '54' },
  ];

  const pantsSizes = [
    { size: 'S', waist: '76', length: '98' },
    { size: 'M', waist: '82', length: '100' },
    { size: 'L', waist: '88', length: '102' },
    { size: 'XL', waist: '94', length: '104' },
    { size: 'XXL', waist: '100', length: '106' },
  ];

  return (
    <div className="min-h-screen bg-sand pt-20 md:pt-24">
      <div className="container-luxury py-10 border-b border-obsidian/5">
        <Reveal>
          <nav className="text-xs text-obsidian/40 mb-3 flex items-center gap-2">
            <Link to="/" className="hover:text-egyptian-gold transition-colors">{t('nav.home')}</Link>
            <span>/</span>
            <span className="text-obsidian/60">{t('footer.sizeGuide')}</span>
          </nav>
          <h1 className="section-title text-obsidian">{t('footer.sizeGuide')}</h1>
        </Reveal>
      </div>

      <div className="container-luxury py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* T-Shirts & Hoodies */}
          <Reveal>
            <h2 className="text-xl font-serif font-light text-obsidian mb-2">
              {lang === 'ar' ? 'تيشيرتات وهوديز' : 'T-Shirts & Hoodies'}
            </h2>
            <p className="text-obsidian/50 text-sm mb-6">{lang === 'ar' ? 'القياسات بالسنتيمتر' : 'Measurements in cm'}</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-egyptian-gold/20">
                    <th className="text-start py-3 text-egyptian-gold font-medium">{t('common.size')}</th>
                    <th className="text-start py-3 text-egyptian-gold font-medium">{lang === 'ar' ? 'الصدر' : 'Chest'}</th>
                    <th className="text-start py-3 text-egyptian-gold font-medium">{lang === 'ar' ? 'الطول' : 'Length'}</th>
                    <th className="text-start py-3 text-egyptian-gold font-medium">{lang === 'ar' ? 'الكتف' : 'Shoulder'}</th>
                  </tr>
                </thead>
                <tbody>
                  {tshirtSizes.map((row) => (
                    <tr key={row.size} className="border-b border-obsidian/5">
                      <td className="py-3 text-obsidian font-medium">{row.size}</td>
                      <td className="py-3 text-obsidian/60">{row.chest}</td>
                      <td className="py-3 text-obsidian/60">{row.length}</td>
                      <td className="py-3 text-obsidian/60">{row.shoulder}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          {/* Pants & Shorts */}
          <Reveal delay={200}>
            <h2 className="text-xl font-serif font-light text-obsidian mb-2">
              {lang === 'ar' ? 'بناطيل وشورتات' : 'Pants & Shorts'}
            </h2>
            <p className="text-obsidian/50 text-sm mb-6">{lang === 'ar' ? 'القياسات بالسنتيمتر' : 'Measurements in cm'}</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-egyptian-gold/20">
                    <th className="text-start py-3 text-egyptian-gold font-medium">{t('common.size')}</th>
                    <th className="text-start py-3 text-egyptian-gold font-medium">{lang === 'ar' ? 'الخصر' : 'Waist'}</th>
                    <th className="text-start py-3 text-egyptian-gold font-medium">{lang === 'ar' ? 'الطول' : 'Length'}</th>
                  </tr>
                </thead>
                <tbody>
                  {pantsSizes.map((row) => (
                    <tr key={row.size} className="border-b border-obsidian/5">
                      <td className="py-3 text-obsidian font-medium">{row.size}</td>
                      <td className="py-3 text-obsidian/60">{row.waist}</td>
                      <td className="py-3 text-obsidian/60">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>

        {/* Tips */}
        <Reveal delay={300} className="mt-12 p-6 bg-cream border border-egyptian-gold/15">
          <h3 className="text-egyptian-gold text-sm uppercase tracking-wider mb-3">
            {lang === 'ar' ? 'نصائح القياس' : 'Measuring Tips'}
          </h3>
          <ul className="space-y-2 text-sm text-obsidian/60">
            <li>{lang === 'ar' ? '• قِس الصدر في أوسع نقطة تحت الإبط.' : '• Measure chest at the widest point under the arms.'}</li>
            <li>{lang === 'ar' ? '• قِس الخصر عند مستوى السرة.' : '• Measure waist at the navel level.'}</li>
            <li>{lang === 'ar' ? '• إذا كنت بين مقاسين، اختر الأكبر للراحة.' : '• If between sizes, choose the larger one for comfort.'}</li>
            <li>{lang === 'ar' ? '• جميع منتجاتنا بقصة أوفرسايز ما لم يُذكر عكس ذلك.' : '• All our products have an oversized fit unless otherwise stated.'}</li>
          </ul>
        </Reveal>
      </div>
    </div>
  );
}
