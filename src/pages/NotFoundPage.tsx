import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';

export default function NotFoundPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="min-h-screen bg-sand flex items-center justify-center pt-20">
      <div className="text-center px-6">
        <div className="relative mb-8 inline-block">
          <span className="font-serif text-[120px] md:text-[180px] leading-none text-gradient-gold">404</span>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-egyptian-gold to-transparent" />
        </div>
        <h1 className="section-title text-obsidian mb-4">{t('404.title')}</h1>
        <p className="text-obsidian/50 mb-8 max-w-md mx-auto">{t('404.text')}</p>
        <Link to="/" className="btn-primary">{t('404.cta')}</Link>
      </div>
    </div>
  );
}
