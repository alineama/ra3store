import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { collections } from '@/data/products';
import { useProductsByCollection } from '@/lib/useProducts';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';

export default function CollectionsPage() {
  const { lang, t } = useLanguage();
  const Arrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen bg-sand pt-20 md:pt-24">
      <div className="container-luxury py-10 border-b border-obsidian/5">
        <Reveal>
          <nav className="text-xs text-obsidian/40 mb-3 flex items-center gap-2">
            <Link to="/" className="hover:text-antique-gold transition-colors">{t('nav.home')}</Link>
            <span>/</span>
            <span className="text-obsidian/60">{t('nav.collections')}</span>
          </nav>
          <h1 className="section-title text-obsidian">{t('nav.collections')}</h1>
        </Reveal>
      </div>

      <div className="container-luxury py-12 space-y-16">
        {collections.map((col, i) => (
          <Reveal key={col.slug} delay={i * 100}>
            <Link to={`/collection/${col.slug}`} className="group block relative h-[400px] md:h-[500px] overflow-hidden">
              <img src={col.heroImage} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/60 to-transparent" />
              <div className="relative h-full flex items-center p-8 md:p-16">
                <div className="max-w-lg">
                  <span className="eyebrow block mb-3">{col.tagline[lang]}</span>
                  <h2 className="section-title text-warm-ivory mb-4">{col.name[lang]}</h2>
                  <div className="gold-line w-16 mb-4" />
                  <p className="text-warm-ivory/70 leading-relaxed mb-6 line-clamp-2">{col.description[lang]}</p>
                  <span className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-egyptian-gold group-hover:text-royal-gold transition-colors">
                    {t('home.collection.cta')}
                    <Arrow size={14} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function CollectionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();

  const collection = collections.find((c) => c.slug === slug);
  const { products: collectionProducts, loading } = useProductsByCollection(slug ?? '');

  if (!collection) {
    return (
      <div className="min-h-screen flex items-center justify-center text-obsidian/50">
        {t('common.error')}
      </div>
    );
  }

  const products = loading ? [] : collectionProducts;

  return (
    <div className="min-h-screen bg-sand pt-20 md:pt-24">
      {/* Hero */}
      <section className="relative h-[500px] overflow-hidden">
        <img src={collection.heroImage} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/50 to-obsidian/30" />
        <div className="relative h-full container-luxury flex items-end pb-16">
          <Reveal>
            <span className="eyebrow block mb-3">{collection.tagline[lang]}</span>
            <h1 className="section-title text-warm-ivory mb-4">{collection.name[lang]}</h1>
            <div className="gold-line w-16 mb-4" />
            <p className="text-lg text-warm-ivory/70 max-w-xl leading-relaxed">{collection.description[lang]}</p>
          </Reveal>
        </div>
      </section>

      {/* Inspiration */}
      <section className="py-16 bg-cream">
        <div className="container-luxury">
          <Reveal className="max-w-2xl mx-auto text-center">
            <span className="eyebrow block mb-4">{t('product.story')}</span>
            <p className="text-lg text-obsidian/60 leading-relaxed">{collection.inspiration[lang]}</p>
          </Reveal>
        </div>
      </section>

      {/* Products */}
      <section className="py-16">
        <div className="container-luxury">
          <Reveal className="mb-10">
            <h2 className="text-2xl font-serif font-light text-obsidian">{products.length} {t('shop.results')}</h2>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((product, i) => (
              <Reveal key={product.id} delay={(i % 4) * 100}>
                <ProductCard product={product} variant="light" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
