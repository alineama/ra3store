import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, Minus, Plus, ChevronDown, ChevronLeft, ChevronRight, Truck, RotateCcw, Star, Check } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useProductBySlug, useProducts } from '@/lib/useProducts';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();
  const { addItem } = useCart();
  const { toggleItem, hasItem } = useWishlist();
  const navigate = useNavigate();

  const { product, loading } = useProductBySlug(slug);
  const { products: allProducts } = useProducts();
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [expandedSection, setExpandedSection] = useState<string | null>('story');
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);

  const nextImage = () => {
    if (!product?.images.length) return;
    setActiveImage((i) => (i + 1) % product.images.length);
  };
  const prevImage = () => {
    if (!product?.images.length) return;
    setActiveImage((i) => (i - 1 + product.images.length) % product.images.length);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!product || product.images.length <= 1) return;
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product]);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes.length > 1 ? product.sizes[1] : product.sizes[0]);
      setSelectedColor(lang === 'ar' ? product.colors[0].name.ar : product.colors[0].name.en);
      setActiveImage(0);
      setQuantity(1);
      const viewed = JSON.parse(localStorage.getItem('ra3-recently-viewed') || '[]') as string[];
      if (!viewed.includes(product.slug)) {
        const updated = [product.slug, ...viewed].slice(0, 6);
        localStorage.setItem('ra3-recently-viewed', JSON.stringify(updated));
        setRecentlyViewed(updated);
      } else {
        setRecentlyViewed(viewed);
      }
    }
  }, [product, lang]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-obsidian/50">
        {t('common.loading')}
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-obsidian/50">
        {t('common.error')}
      </div>
    );
  }

  const name = lang === 'ar' ? product.name.ar : product.name.en;
  const inWishlist = hasItem(product.id);
  const related = allProducts.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addItem(product, selectedSize, selectedColor, quantity);
  };

  const handleBuyNow = () => {
    addItem(product, selectedSize, selectedColor, quantity);
    navigate('/checkout');
  };

  const stockStatus = product.stock === 0 ? 'outOfStock' : product.stock < 10 ? 'lowStock' : 'inStock';

  const expandableSections = [
    { key: 'story', label: t('product.story'), content: product.story[lang] },
    { key: 'material', label: t('product.material'), content: product.material[lang] },
    { key: 'shipping', label: t('product.shipping'), content: lang === 'ar' ? 'الشحن خلال 2-5 أيام عمل. إرجاع مجاني خلال 14 يوم.' : 'Shipping within 2-5 business days. Free returns within 14 days.' },
  ];

  return (
    <div className="min-h-screen bg-sand pt-20 md:pt-24">
      <div className="container-luxury py-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-obsidian/40 mb-8 flex items-center gap-2">
          <Link to="/" className="hover:text-egyptian-gold transition-colors">{t('nav.home')}</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-egyptian-gold transition-colors">{t('nav.shop')}</Link>
          <span>/</span>
          <span className="text-obsidian/60 line-clamp-1">{name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-16 items-start">
          {/* Gallery */}
          <div className="min-w-0">
            <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] overflow-hidden bg-cream group">
              <img
                src={product.images[activeImage]}
                alt={name}
                className="w-full h-full object-contain p-2 sm:p-4 transition-all duration-500"
              />
              <div className="absolute inset-0 ring-1 ring-egyptian-gold/15" />
              {product.badge && (
                <span className={`absolute top-4 start-4 text-[10px] uppercase tracking-wider px-3 py-1 ${product.badge === 'new' ? 'bg-egyptian-gold text-obsidian' : 'bg-warm-ivory/10 text-royal-gold backdrop-blur-sm'}`}>
                  {product.badge === 'new' ? t('product.new') : t('product.bestSeller')}
                </span>
              )}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    aria-label={lang === 'ar' ? 'السابق' : 'Previous'}
                    className="absolute top-1/2 -translate-y-1/2 start-3 w-10 h-10 flex items-center justify-center rounded-full bg-warm-ivory/10 backdrop-blur-md text-warm-ivory border border-warm-ivory/20 opacity-0 group-hover:opacity-100 hover:bg-warm-ivory/20 hover:scale-110 transition-all duration-300"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={nextImage}
                    aria-label={lang === 'ar' ? 'التالي' : 'Next'}
                    className="absolute top-1/2 -translate-y-1/2 end-3 w-10 h-10 flex items-center justify-center rounded-full bg-warm-ivory/10 backdrop-blur-md text-warm-ivory border border-warm-ivory/20 opacity-0 group-hover:opacity-100 hover:bg-warm-ivory/20 hover:scale-110 transition-all duration-300"
                  >
                    <ChevronRight size={20} />
                  </button>
                  <div className="absolute bottom-3 end-3 px-2.5 py-1 rounded-full bg-obsidian/50 backdrop-blur-md text-warm-ivory text-[11px] tracking-wider">
                    {activeImage + 1} / {product.images.length}
                  </div>
                </>
              )}
            </div>
            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-3 max-h-56 overflow-y-auto pe-1 [scrollbar-width:thin] [scrollbar-color:#C89A45_transparent]">
                {product.images.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    onClick={() => setActiveImage(i)}
                    className={`relative aspect-[4/5] min-w-0 overflow-hidden border transition-all ${activeImage === i ? 'border-egyptian-gold ring-1 ring-egyptian-gold/30' : 'border-obsidian/10 hover:border-obsidian/30'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-contain bg-cream p-1" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="lg:py-4">
            {/* Rating */}
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className={i < Math.round(product.rating) ? 'fill-egyptian-gold text-egyptian-gold' : 'text-obsidian/20'} />
                ))}
              </div>
              <span className="text-xs text-obsidian/50">{product.rating} ({product.reviewsCount})</span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-light text-obsidian mb-3">{name}</h1>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-2xl text-egyptian-gold font-medium">{product.price} {t('common.egp')}</span>
              {product.oldPrice && <span className="text-lg text-obsidian/30 line-through">{product.oldPrice} {t('common.egp')}</span>}
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-6">
              <span className={`w-2 h-2 rounded-full ${stockStatus === 'inStock' ? 'bg-green-500' : stockStatus === 'lowStock' ? 'bg-egyptian-gold' : 'bg-red-500'}`} />
              <span className="text-sm text-obsidian/60">{t(`product.${stockStatus}` as const)}</span>
            </div>

            {/* Description */}
            <p className="text-obsidian/60 leading-relaxed mb-8">{product.description[lang]}</p>

            {/* Color selector */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="label-luxury mb-0">{t('product.colors')}</span>
                <span className="text-sm text-obsidian/60">{selectedColor}</span>
              </div>
              <div className="flex gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.hex}
                    onClick={() => setSelectedColor(lang === 'ar' ? c.name.ar : c.name.en)}
                    className={`w-10 h-10 rounded-full border-2 transition-all ${selectedColor === (lang === 'ar' ? c.name.ar : c.name.en) ? 'border-egyptian-gold scale-110' : 'border-obsidian/20 hover:border-obsidian/40'}`}
                    style={{ backgroundColor: c.hex }}
                    title={lang === 'ar' ? c.name.ar : c.name.en}
                  />
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="label-luxury mb-0">{t('product.sizes')}</span>
                <Link to="/size-guide" className="text-xs text-egyptian-gold/60 hover:text-egyptian-gold transition-colors">
                  {t('footer.sizeGuide')}
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[3rem] px-4 py-2.5 text-sm border transition-all rounded-lg ${selectedSize === size ? 'border-egyptian-gold bg-egyptian-gold/10 text-egyptian-gold' : 'border-obsidian/10 text-obsidian/60 hover:border-obsidian/30'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <span className="label-luxury">{t('product.quantity')}</span>
              <div className="flex items-center border border-obsidian/10 w-fit rounded-lg">
                <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="w-11 h-11 flex items-center justify-center text-obsidian/60 hover:text-egyptian-gold transition-colors">
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center text-obsidian">{quantity}</span>
                <button onClick={() => setQuantity((q) => q + 1)} className="w-11 h-11 flex items-center justify-center text-obsidian/60 hover:text-egyptian-gold transition-colors">
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 mb-6">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag size={18} />
                {t('product.addToCart')}
              </button>
              <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="btn-outline flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {t('product.buyNow')}
              </button>
              <button
                onClick={() => toggleItem({ productId: product.id, slug: product.slug, name: product.name, price: product.price, image: product.images[0] })}
                className={`w-12 h-12 flex items-center justify-center border transition-all rounded-lg ${inWishlist ? 'border-egyptian-gold text-egyptian-gold' : 'border-obsidian/10 text-obsidian/60 hover:border-egyptian-gold/40'}`}
              >
                <Heart size={20} fill={inWishlist ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Delivery info */}
            <div className="grid grid-cols-2 gap-4 mb-8 p-4 border border-obsidian/5">
              <div className="flex items-center gap-2">
                <Truck size={18} className="text-egyptian-gold" />
                <span className="text-xs text-obsidian/60">{lang === 'ar' ? 'توصيل 2-5 أيام' : '2-5 days delivery'}</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw size={18} className="text-egyptian-gold" />
                <span className="text-xs text-obsidian/60">{lang === 'ar' ? 'إرجاع خلال 14 يوم' : '14-day returns'}</span>
              </div>
            </div>

            {/* Expandable sections */}
            <div className="border-t border-obsidian/5">
              {expandableSections.map((section) => (
                <div key={section.key} className="border-b border-obsidian/5">
                  <button
                    onClick={() => setExpandedSection(expandedSection === section.key ? null : section.key)}
                    className="w-full flex items-center justify-between py-4 text-start"
                  >
                    <span className="text-sm font-medium text-obsidian/80">{section.label}</span>
                    <ChevronDown size={18} className={`text-obsidian/40 transition-transform ${expandedSection === section.key ? 'rotate-180' : ''}`} />
                  </button>
                  {expandedSection === section.key && (
                    <div className="pb-4 text-sm text-obsidian/60 leading-relaxed animate-fade-in">
                      {section.content}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section className="mt-20">
            <Reveal className="mb-8">
              <h2 className="text-2xl font-serif font-light text-obsidian">{t('product.related')}</h2>
              <div className="gold-line w-16 mt-3" />
            </Reveal>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {related.map((p, i) => (
                <Reveal key={p.id} delay={i * 100}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
