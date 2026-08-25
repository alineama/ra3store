import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export interface CategoryCardData {
  id: string;
  name_en: string;
  name_ar: string;
  image_url: string;
  subtitle_en: string;
  subtitle_ar: string;
}

interface CategoryCardProps {
  category: CategoryCardData;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const { lang, t } = useLanguage();
  const label = lang === 'ar' ? category.name_ar : category.name_en;
  const subtitle = lang === 'ar' ? category.subtitle_ar : category.subtitle_en;
  const Arrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <Link to={`/category/${category.id}`} className="group relative block aspect-[3/4] overflow-hidden bg-sand-light">
      {/* Background image — zooms & brightens on hover */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out group-hover:scale-105"
        style={{ backgroundImage: `url(${category.image_url})` }}
      />

      {/* Dark overlay — fades out on hover to reveal true colors */}
      <div className="absolute inset-0 bg-black/35 transition-opacity duration-700 ease-in-out group-hover:opacity-0" />

      {/* Subtle bottom gradient always present for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-700 ease-in-out group-hover:opacity-0" />

      {/* Gold inner border — appears on hover */}
      <div className="absolute inset-3 border border-antique-gold/0 group-hover:border-antique-gold/50 transition-all duration-500" />

      {/* Content — fades out on hover */}
      <div className="absolute inset-0 flex flex-col items-center justify-end text-center p-4 sm:p-6 pb-16 sm:pb-20 transition-opacity duration-500 ease-in-out group-hover:opacity-0">
        <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-warm-ivory mb-2">
          {label}
        </h3>
        {subtitle && (
          <p className="text-[11px] sm:text-xs text-warm-ivory/60 mb-3 max-w-[10rem] leading-relaxed">{subtitle}</p>
        )}
        <div className="h-px w-10 bg-egyptian-gold mb-3" />
        <span className="flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-warm-ivory/80">
          {t('home.categories.viewAll')}
          <Arrow size={14} />
        </span>
      </div>
    </Link>
  );
}
