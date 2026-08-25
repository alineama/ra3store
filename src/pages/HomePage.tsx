import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, ChevronDown, Star, Check, Sparkles, Layers, Award, Gem } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { collections as staticCollections, reviews, type Product } from '@/data/products';
import { useProducts } from '@/lib/useProducts';
import ProductCard from '@/components/ProductCard';
import CategoryCard, { type CategoryCardData } from '@/components/CategoryCard';
import Reveal from '@/components/Reveal';
import { useSiteSettings } from '@/lib/useSiteSettings';
import { supabase } from '@/lib/supabase';
import { fetchCategories } from '@/lib/catalog';

type InstagramPost = {
  id: string;
  image_url: string;
  caption: string | null;
  link: string | null;
};

const fallbackInstagramImages = [
  'https://images.pexels.com/photos/35387559/pexels-photo-35387559.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/34939913/pexels-photo-34939913.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/36324209/pexels-photo-36324209.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/32553297/pexels-photo-32553297.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/18991543/pexels-photo-18991543.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/31730175/pexels-photo-31730175.jpeg?auto=compress&cs=tinysrgb&w=400',
];

const heroImage = 'https://f.top4top.io/p_3864laro01.png';
const statementImage = '/assets/images/image copy 3.png';
const collectionImage = 'https://images.pexels.com/photos/36518565/pexels-photo-36518565.jpeg?auto=compress&cs=tinysrgb&w=1600';
const lookImage = 'https://images.pexels.com/photos/15027125/pexels-photo-15027125.jpeg?auto=compress&cs=tinysrgb&w=1200';
const storyImage = 'https://images.pexels.com/photos/13849457/pexels-photo-13849457.jpeg?auto=compress&cs=tinysrgb&w=900';
const lookbookMain = 'https://images.pexels.com/photos/29487501/pexels-photo-29487501.jpeg?auto=compress&cs=tinysrgb&w=1200';
const lookbook1 = 'https://images.pexels.com/photos/32821753/pexels-photo-32821753.jpeg?auto=compress&cs=tinysrgb&w=800';
const lookbook2 = 'https://images.pexels.com/photos/18934607/pexels-photo-18934607.jpeg?auto=compress&cs=tinysrgb&w=800';
export default function HomePage() {
  const { lang, t } = useLanguage();
  const { products } = useProducts();
  const featured = products.filter((p) => p.badge === 'new' || p.badge === 'bestSeller').slice(0, 8);
  const Arrow = lang === 'ar' ? ArrowLeft : ArrowRight;
  const [instagramPosts, setInstagramPosts] = useState<InstagramPost[]>([]);
  const [managedCategories, setManagedCategories] = useState<CategoryCardData[]>([]);

  useEffect(() => {
    supabase
      .from('instagram_posts')
      .select('id, image_url, caption, link')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .then(({ data }) => {
        if (data && data.length > 0) setInstagramPosts(data as InstagramPost[]);
      });
  }, []);

  useEffect(() => {
    fetchCategories().then(setManagedCategories).catch(() => {});
  }, []);
  const s = useSiteSettings();
  const heroHeadline = s ? (lang === 'ar' ? s.hero_headline_ar : s.hero_headline_en) : t('home.hero.headline');
  const heroSubtext = s ? (lang === 'ar' ? s.hero_subtext_ar : s.hero_subtext_en) : t('home.hero.subtext');
  const heroImg = s?.hero_image || heroImage;
  const heroCtaText = s ? (lang === 'ar' ? s.hero_cta_ar : s.hero_cta_en) : t('home.hero.cta1');
  const heroCtaLink = s?.hero_cta_link || '/collections';
  const stmtHeadline = s ? (lang === 'ar' ? s.statement_headline_ar : s.statement_headline_en) : t('home.statement.headline');
  const stmtText = s ? (lang === 'ar' ? s.statement_text_ar : s.statement_text_en) : t('home.statement.text');
  const storyTitle = s ? (lang === 'ar' ? s.story_title_ar : s.story_title_en) : t('home.story.title');
  const storyText = s ? (lang === 'ar' ? s.story_text_ar : s.story_text_en) : t('home.story.text');
  const craftFeatures = s ? [
    lang === 'ar' ? s.craft_f1_ar : s.craft_f1_en,
    lang === 'ar' ? s.craft_f2_ar : s.craft_f2_en,
    lang === 'ar' ? s.craft_f3_ar : s.craft_f3_en,
    lang === 'ar' ? s.craft_f4_ar : s.craft_f4_en,
  ] : [t('home.craft.f1'), t('home.craft.f2'), t('home.craft.f3'), t('home.craft.f4')];
  const newsletterHeadline = s ? (lang === 'ar' ? s.newsletter_headline_ar : s.newsletter_headline_en) : t('home.newsletter.headline');
  const newsletterText = s ? (lang === 'ar' ? s.newsletter_text_ar : s.newsletter_text_en) : t('home.newsletter.text');

  return (
    <div className="bg-sand">
      {/* 1. HERO */}
      <section className="relative min-h-[100svh] flex items-end overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          {/* Left fade so text is readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-obsidian/40 to-transparent" />
          {/* Bottom fade */}
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-obsidian/10 to-transparent" />
        </div>

        {/* Content — bottom-left aligned, RTL friendly */}
        <div className="relative w-full flex items-end pb-24 sm:pb-20 md:pb-24 lg:pb-28 pt-32">
          <div className={`w-full px-5 sm:px-10 lg:px-16 xl:px-24 max-w-3xl ${lang === 'ar' ? 'me-auto text-right' : 'ms-0 text-left'}`}>

            {/* Eyebrow */}
            <div className={`flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4 animate-fade-in ${lang === 'ar' ? 'flex-row-reverse justify-end' : ''}`} style={{ animationDelay: '0.15s' }}>
              <div className="h-px w-6 sm:w-8 bg-antique-gold flex-shrink-0" />
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.25em] text-antique-gold font-medium">
                {lang === 'ar' ? 'ارتدِ إرثك' : 'WEAR YOUR LEGACY'}
              </span>
            </div>

            {/* Main headline — split two lines like reference */}
            {lang === 'ar' ? (
              <h1 className="font-serif text-warm-ivory leading-[1.15] sm:leading-[1.1] tracking-tight mb-3 sm:mb-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
                {heroHeadline ? (
                  <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.15] sm:leading-[1.1]">{heroHeadline}</span>
                ) : (
                  <>
                    <span className="block text-lg sm:text-xl md:text-2xl lg:text-3xl font-light text-warm-ivory/80">إرث لا يُورث…</span>
                    <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold">بل يُرتدى.</span>
                  </>
                )}
              </h1>
            ) : (
              <h1 className="font-serif text-warm-ivory leading-[1.1] sm:leading-[1.05] tracking-tight mb-3 sm:mb-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
                {heroHeadline ? (
                  <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] sm:leading-[1.05]">{heroHeadline}</span>
                ) : (
                  <>
                    <span className="block text-sm sm:text-base md:text-lg lg:text-xl font-light text-warm-ivory/80 tracking-[0.05em]">LEGACY ISN'T INHERITED.</span>
                    <span className="block text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold">IT'S WORN.</span>
                  </>
                )}
              </h1>
            )}

            {/* Decorative divider */}
            <div className={`flex items-center gap-3 mb-3 sm:mb-4 animate-fade-in ${lang === 'ar' ? 'flex-row-reverse' : ''}`} style={{ animationDelay: '0.45s' }}>
              <div className="h-px w-10 sm:w-12 bg-antique-gold/60" />
              <svg width="14" height="9" viewBox="0 0 16 10" fill="none" className="text-antique-gold opacity-70 flex-shrink-0">
                <path d="M8 0L10.5 3.5H14L11 6L12 10L8 7.5L4 10L5 6L2 3.5H5.5L8 0Z" fill="currentColor" />
              </svg>
              <div className="h-px w-10 sm:w-12 bg-antique-gold/60" />
            </div>

            {/* Subtext */}
            <p className="text-xs sm:text-sm md:text-base text-warm-ivory/70 mb-6 sm:mb-7 max-w-xs sm:max-w-sm md:max-w-md leading-relaxed animate-fade-up" style={{ animationDelay: '0.55s' }}>
              {heroSubtext || (lang === 'ar'
                ? 'مستوحى من قوة الإله رع. صُنع للجريئين الذين يريدون أن يتركوا أثرًا.'
                : 'Inspired by the power of Ra, the sun god. Designed for the bold, made to stand out.')}
            </p>

            {/* CTA */}
            <div className="animate-fade-up" style={{ animationDelay: '0.7s' }}>
              <Link
                to={heroCtaLink}
                className="inline-flex items-center gap-2 sm:gap-3 bg-obsidian text-warm-ivory border border-antique-gold/40 hover:border-antique-gold hover:bg-obsidian/90 transition-all duration-300 px-5 sm:px-6 py-2.5 sm:py-3 text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] font-medium"
              >
                {heroCtaText}
                <Arrow size={13} />
              </Link>
            </div>
          </div>
        </div>

        {/* Slide numbers — right side vertical, hidden on small screens */}
        <div className="hidden lg:flex absolute end-8 top-1/2 -translate-y-1/2 flex-col items-center gap-4">
          {['01', '02', '03', '04'].map((n, i) => (
            <span
              key={n}
              className={`text-[11px] tracking-[0.2em] font-light transition-colors ${i === 0 ? 'text-antique-gold' : 'text-warm-ivory/30'}`}
            >
              {n}
            </span>
          ))}
          <div className="mt-2 w-px h-12 bg-warm-ivory/20" />
        </div>

        {/* Scroll indicator — bottom right */}
        <div className="hidden md:flex absolute bottom-8 end-8 flex-col items-center gap-2 text-warm-ivory/50 animate-float">
          <span
            className="text-[9px] uppercase tracking-[0.35em]"
            style={{ writingMode: 'vertical-rl', letterSpacing: '0.3em' }}
          >
            {lang === 'ar' ? 'اسحب' : 'SCROLL'}
          </span>
          <ChevronDown size={14} />
        </div>
      </section>

      {/* 2. CATEGORY GALLERY */}
      <section className="py-20 md:py-28 bg-sand sandstone-texture">
        <div className="container-luxury">
          <Reveal className="text-center mb-12">
            <span className="eyebrow block mb-3">{t('home.categories.title')}</span>
            <div className="gold-line w-24 mx-auto" />
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {managedCategories.map((cat, i) => (
              <Reveal key={cat.id} delay={i * 100}>
                <CategoryCard category={cat} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BRAND STATEMENT */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="container-luxury">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <Reveal>
              <span className="eyebrow block mb-4">RA3</span>
              <h2 className="section-title text-obsidian mb-6">{stmtHeadline}</h2>
              <div className="gold-line w-16 mb-6" />
              <p className="text-lg text-obsidian/60 leading-relaxed">{stmtText}</p>
            </Reveal>
            <Reveal delay={200}>
              <div className="relative aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] overflow-hidden group">
                <img src={statementImage} alt="" className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105" />
                <div className="absolute inset-0 ring-1 ring-antique-gold/20" />
                <div className="absolute -top-4 -end-4 w-16 h-16 sm:w-20 sm:h-20 border border-antique-gold/30" />
                <div className="absolute -bottom-4 -start-4 w-16 h-16 sm:w-20 sm:h-20 border border-antique-gold/20" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS */}
      <section className="py-20 md:py-28 bg-sand">
        <div className="container-luxury">
          <Reveal className="text-center mb-12">
            <span className="text-xs uppercase tracking-[0.3em] text-antique-gold font-medium block mb-3">{t('home.featured.title')}</span>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-obsidian">{t('home.featured.subtitle')}</h2>
            <div className="h-px w-24 mx-auto mt-4 bg-gradient-to-r from-transparent via-antique-gold to-transparent" />
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featured.slice(0, 8).map((product, i) => (
              <Reveal key={product.id} delay={(i % 4) * 100}>
                <ProductCard product={product} variant="light" />
              </Reveal>
            ))}
          </div>
          <Reveal className="text-center mt-12">
            <Link to="/shop" className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-obsidian/70 hover:text-antique-gold transition-colors">
              {t('common.viewAll')}
              <Arrow size={14} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 5. FEATURED COLLECTION */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={collectionImage} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/70 to-transparent" />
        </div>
        <div className="relative container-luxury py-20">
          <Reveal className="max-w-xl">
            <span className="eyebrow-dark block mb-4">{t('home.collection.title')}</span>
            <h2 className="section-title text-warm-ivory mb-6">{t('home.collection.title')}</h2>
            <div className="gold-line w-16 mb-6" />
            <p className="text-lg text-warm-ivory/70 leading-relaxed mb-8">{t('home.collection.text')}</p>
            <Link to="/collection/sun-gods" className="btn-primary">
              {t('home.collection.cta')}
              <Arrow size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 6. SHOP THE LOOK */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="container-luxury">
          <Reveal className="text-center mb-12">
            <span className="eyebrow block mb-3">{t('home.shopLook.title')}</span>
            <div className="gold-line w-24 mx-auto" />
          </Reveal>
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <Reveal>
              <div className="relative aspect-[3/4] overflow-hidden group">
                <img src={lookImage} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 ring-1 ring-antique-gold/20" />
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div className="space-y-4">
                {products.slice(0, 3).map((p) => (
                  <LookItem key={p.id} product={p} />
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. THE STORY OF RA3 */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-sand">
        <div className="absolute inset-0 opacity-25">
          <img src={storyImage} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-sand/80" />
        </div>
        <div className="relative container-luxury">
          <div className="max-w-2xl mx-auto text-center">
            <Reveal>
              <span className="eyebrow block mb-4">{storyTitle}</span>
              <h2 className="section-title text-gradient-gold mb-8">{storyTitle}</h2>
              <div className="gold-line w-16 mx-auto mb-8" />
              <p className="text-lg text-obsidian/70 leading-loose mb-10">{storyText}</p>
              <Link to="/about" className="btn-outline">
                {t('home.story.cta')}
                <Arrow size={16} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. CRAFTSMANSHIP */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="container-luxury">
          <Reveal className="text-center mb-14">
            <span className="text-xs uppercase tracking-[0.3em] text-antique-gold font-medium block mb-3">{t('home.craft.title')}</span>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-obsidian">{t('home.craft.title')}</h2>
            <div className="h-px w-24 mx-auto mt-4 bg-gradient-to-r from-transparent via-antique-gold to-transparent" />
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { icon: Gem, label: craftFeatures[0] },
              { icon: Award, label: craftFeatures[1] },
              { icon: Sparkles, label: craftFeatures[2] },
              { icon: Layers, label: craftFeatures[3] },
            ].map((feature, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="text-center p-6 border border-obsidian/10 hover:border-antique-gold/40 transition-all duration-500 group bg-sand-light/40">
                  <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center border border-obsidian/10 group-hover:border-antique-gold/50 transition-colors">
                    <feature.icon size={24} className="text-antique-gold" strokeWidth={1.5} />
                  </div>
                  <p className="text-sm font-medium text-obsidian/80">{feature.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. LOOKBOOK */}
      <section className="py-20 md:py-28 bg-sand">
        <div className="container-luxury">
          <Reveal className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="eyebrow block mb-3">{t('home.lookbook.title')}</span>
              <h2 className="section-title text-obsidian">SS / 26</h2>
            </div>
            <Link to="/lookbook" className="btn-outline text-sm">
              {t('home.lookbook.cta')}
              <Arrow size={14} />
            </Link>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            <Reveal className="lg:col-span-2 lg:row-span-2">
              <div className="relative aspect-square lg:aspect-[3/4] overflow-hidden group">
                <img src={lookbookMain} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 ring-1 ring-antique-gold/20" />
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="relative aspect-square overflow-hidden group">
                <img src={lookbook1} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 ring-1 ring-antique-gold/20" />
              </div>
            </Reveal>
            <Reveal delay={300}>
              <div className="relative aspect-square overflow-hidden group">
                <img src={lookbook2} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 ring-1 ring-antique-gold/20" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10. REVIEWS */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="container-luxury">
          <Reveal className="text-center mb-12">
            <span className="text-xs uppercase tracking-[0.3em] text-antique-gold font-medium block mb-3">{t('home.reviews.title')}</span>
            <div className="h-px w-24 mx-auto bg-gradient-to-r from-transparent via-antique-gold to-transparent" />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.slice(0, 6).map((review, i) => (
              <Reveal key={i} delay={(i % 3) * 100}>
                <div className="bg-sand-light border border-antique-gold/20 p-6 h-full flex flex-col">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} size={14} className={j < review.rating ? 'fill-egyptian-gold text-egyptian-gold' : 'text-obsidian/20'} />
                    ))}
                  </div>
                  <p className="text-obsidian/70 text-sm leading-relaxed flex-1">"{review.text}"</p>
                  <div className="mt-5 pt-4 border-t border-obsidian/10">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-obsidian">{review.name}</span>
                      {review.verified && (
                        <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-antique-gold">
                          <Check size={12} />
                          Verified
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-obsidian/40 mt-1">{review.product}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. INSTAGRAM */}
      <section className="py-20 md:py-28 bg-sand">
        <div className="container-luxury">
          <Reveal className="text-center mb-12">
            <span className="eyebrow block mb-3">{t('home.instagram.title')}</span>
            <h2 className="section-title text-obsidian mb-2">@ra3wear</h2>
            <div className="gold-line w-24 mx-auto" />
          </Reveal>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 md:gap-3">
            {(instagramPosts.length > 0
              ? instagramPosts.map((p) => ({ src: p.image_url, link: p.link }))
              : fallbackInstagramImages.map((src) => ({ src, link: null }))
            ).map(({ src, link }, i) => (
              <Reveal key={i} delay={(i % 6) * 50}>
                <a href={link ?? '#'} target={link ? '_blank' : undefined} rel={link ? 'noopener noreferrer' : undefined} className="block relative aspect-square overflow-hidden group">
                  <img src={src} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-sand/0 group-hover:bg-sand/40 transition-colors duration-300" />
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal className="text-center mt-10">
            <a href="#" className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-obsidian/60 hover:text-antique-gold transition-colors">
              {t('home.instagram.cta')}
              <Arrow size={14} />
            </a>
          </Reveal>
        </div>
      </section>

      {/* 12. NEWSLETTER */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-obsidian">
        <div className="absolute inset-0 hieroglyph-pattern-dark" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-egyptian-gold/5 rounded-full blur-3xl" />
        <div className="relative container-luxury">
          <Reveal className="max-w-xl mx-auto text-center">
            <h2 className="section-title text-gradient-gold mb-6">{newsletterHeadline}</h2>
            <div className="gold-line w-16 mx-auto mb-6" />
            <p className="text-warm-ivory/60 mb-8">{newsletterText}</p>
            <form
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const btn = form.querySelector('button') as HTMLButtonElement;
                btn.textContent = t('home.newsletter.success');
                form.reset();
              }}
            >
              <input
                type="email"
                required
                placeholder={t('home.newsletter.placeholder')}
                className="flex-1 bg-transparent border border-warm-ivory/20 px-4 py-3 text-warm-ivory placeholder-warm-ivory/30 focus:border-egyptian-gold focus:outline-none transition-colors"
              />
              <button type="submit" className="btn-primary text-sm">
                {t('home.newsletter.button')}
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function LookItem({ product }: { product: Product }) {
  const { lang, t } = useLanguage();
  const { addItem } = useCart();
  const name = lang === 'ar' ? product.name.ar : product.name.en;
  const Arrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="flex gap-4 items-center bg-sand-light border border-obsidian/10 hover:border-antique-gold/30 transition-all duration-500 p-4 group">
      <Link to={`/product/${product.slug}`} className="shrink-0">
        <img src={product.images[0]} alt={name} className="w-20 h-24 object-cover bg-cream" />
      </Link>
      <div className="flex-1">
        <Link to={`/product/${product.slug}`} className="text-sm font-medium text-obsidian hover:text-antique-gold transition-colors">
          {name}
        </Link>
        <p className="text-antique-gold font-medium mt-1">{product.price} {t('common.egp')}</p>
      </div>
      <button
        onClick={() => addItem(product, product.sizes[0] || 'M', lang === 'ar' ? product.colors[0].name.ar : product.colors[0].name.en, 1)}
        className="w-10 h-10 flex items-center justify-center border border-obsidian/10 text-obsidian/60 hover:border-antique-gold/40 hover:text-antique-gold transition-all"
        aria-label="Add"
      >
        <Arrow size={16} />
      </button>
    </div>
  );
}
