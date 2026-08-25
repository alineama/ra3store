import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Reveal from '@/components/Reveal';

const lookbookImages = [
  { src: 'https://images.pexels.com/photos/29487501/pexels-photo-29487501.jpeg?auto=compress&cs=tinysrgb&w=1200', label: 'SS / 26', span: 'lg:col-span-2 lg:row-span-2', aspect: 'aspect-[3/4]' },
  { src: 'https://images.pexels.com/photos/34017629/pexels-photo-34017629.jpeg?auto=compress&cs=tinysrgb&w=800', label: 'Sun Gods', span: '', aspect: 'aspect-square' },
  { src: 'https://images.pexels.com/photos/32821753/pexels-photo-32821753.jpeg?auto=compress&cs=tinysrgb&w=800', label: 'Royal Lines', span: '', aspect: 'aspect-square' },
  { src: 'https://images.pexels.com/photos/15027125/pexels-photo-15027125.jpeg?auto=compress&cs=tinysrgb&w=800', label: 'Desert Nomad', span: '', aspect: 'aspect-square' },
  { src: 'https://images.pexels.com/photos/35387559/pexels-photo-35387559.jpeg?auto=compress&cs=tinysrgb&w=800', label: 'Pharaohs Code', span: '', aspect: 'aspect-square' },
  { src: 'https://images.pexels.com/photos/36518565/pexels-photo-36518565.jpeg?auto=compress&cs=tinysrgb&w=1200', label: 'Editorial', span: 'lg:col-span-2', aspect: 'aspect-[2/1]' },
  { src: 'https://images.pexels.com/photos/34939913/pexels-photo-34939913.jpeg?auto=compress&cs=tinysrgb&w=800', label: 'Street', span: '', aspect: 'aspect-square' },
];

export default function LookbookPage() {
  const { lang, t } = useLanguage();
  const Arrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen bg-sand pt-20 md:pt-24">
      {/* Header */}
      <div className="container-luxury py-10 border-b border-obsidian/5">
        <Reveal>
          <nav className="text-xs text-obsidian/40 mb-3 flex items-center gap-2">
            <Link to="/" className="hover:text-egyptian-gold transition-colors">{t('nav.home')}</Link>
            <span>/</span>
            <span className="text-obsidian/60">{t('nav.lookbook')}</span>
          </nav>
          <div className="flex items-end justify-between">
            <div>
              <span className="eyebrow block mb-2">SS / 26</span>
              <h1 className="section-title text-obsidian">{t('nav.lookbook')}</h1>
            </div>
            <p className="hidden md:block text-obsidian/50 max-w-md text-sm leading-relaxed">
              {lang === 'ar' ? 'مجموعة تصوير لموضة RA3، حيث يلتقي التراث المصري بروح الشارع المعاصر.' : 'A photographic collection of RA3 fashion, where Egyptian heritage meets contemporary street spirit.'}
            </p>
          </div>
        </Reveal>
      </div>

      {/* Gallery */}
      <div className="container-luxury py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5 auto-rows-auto">
          {lookbookImages.map((img, i) => (
            <Reveal key={i} delay={(i % 4) * 80} className={img.span}>
              <div className={`relative ${img.aspect} overflow-hidden group cursor-pointer`}>
                <img src={img.src} alt={img.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/20 transition-colors duration-300" />
                <div className="absolute inset-0 ring-1 ring-egyptian-gold/10" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-xs uppercase tracking-[0.2em] text-obsidian/80">{img.label}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* CTA */}
      <section className="py-16 border-t border-obsidian/5">
        <div className="container-luxury text-center">
          <Reveal>
            <Link to="/shop" className="btn-primary">
              {t('home.hero.cta2')}
              <Arrow size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
