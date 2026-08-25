import { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SlidersHorizontal, X, Grid3x3, List, ChevronDown } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { allSizes, allColors } from '@/data/products';
import { useProducts } from '@/lib/useProducts';
import { fetchCategories, type CategoryRow } from '@/lib/catalog';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';

type SortKey = 'newest' | 'priceLow' | 'priceHigh' | 'popular' | 'bestSellers';

interface ShopPageProps {
  category?: string;
  filter?: 'new' | 'bestSeller';
  title?: string;
}

export default function ShopPage({ category, filter, title }: ShopPageProps) {
  const { lang, t } = useLanguage();
  const [sort, setSort] = useState<SortKey>('newest');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [inStockOnly, setInStockOnly] = useState(false);

  const [allCats, setAllCats] = useState<CategoryRow[]>([]);
  useEffect(() => { fetchCategories().then(setAllCats).catch(() => {}); }, []);
  const catRow = allCats.find((c) => c.id === category);
  const pageTitle = title ?? (category ? (lang === 'ar' ? catRow?.name_ar ?? category : catRow?.name_en ?? category) : t('shop.allProducts'));

  const { products } = useProducts();

  const filtered = useMemo(() => {
    let result = [...products];
    if (category) result = result.filter((p) => p.category === category);
    if (filter === 'new') result = result.filter((p) => p.badge === 'new');
    if (filter === 'bestSeller') result = result.filter((p) => p.badge === 'bestSeller');
    if (selectedSizes.length > 0) result = result.filter((p) => p.sizes.some((s) => selectedSizes.includes(s)));
    if (selectedColors.length > 0) result = result.filter((p) => p.colors.some((c) => selectedColors.includes(c.hex)));
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (inStockOnly) result = result.filter((p) => p.stock > 0);

    switch (sort) {
      case 'priceLow': result.sort((a, b) => a.price - b.price); break;
      case 'priceHigh': result.sort((a, b) => b.price - a.price); break;
      case 'popular': result.sort((a, b) => b.reviewsCount - a.reviewsCount); break;
      case 'bestSellers': result.sort((a, b) => (b.badge === 'bestSeller' ? 1 : 0) - (a.badge === 'bestSeller' ? 1 : 0)); break;
      default: result.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }
    return result;
  }, [products, category, filter, selectedSizes, selectedColors, priceRange, inStockOnly, sort]);

  const toggleSize = (size: string) => setSelectedSizes((p) => p.includes(size) ? p.filter((s) => s !== size) : [...p, size]);
  const toggleColor = (hex: string) => setSelectedColors((p) => p.includes(hex) ? p.filter((c) => c !== hex) : [...p, hex]);
  const clearAll = () => { setSelectedSizes([]); setSelectedColors([]); setPriceRange([0, 2000]); setInStockOnly(false); };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Size */}
      <div>
        <h4 className="text-xs uppercase tracking-[0.2em] text-obsidian/50 mb-3">{t('shop.filter.size')}</h4>
        <div className="flex flex-wrap gap-2">
          {allSizes.map((size) => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={`px-3 py-2 text-xs border transition-all ${selectedSizes.includes(size) ? 'border-egyptian-gold bg-egyptian-gold/10 text-egyptian-gold' : 'border-obsidian/10 text-obsidian/60 hover:border-obsidian/30'}`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>
      {/* Color */}
      <div>
        <h4 className="text-xs uppercase tracking-[0.2em] text-obsidian/50 mb-3">{t('shop.filter.color')}</h4>
        <div className="flex flex-wrap gap-2">
          {allColors.map((c) => (
            <button
              key={c.hex}
              onClick={() => toggleColor(c.hex)}
              className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColors.includes(c.hex) ? 'border-egyptian-gold scale-110' : 'border-obsidian/20'}`}
              style={{ backgroundColor: c.hex }}
              title={lang === 'ar' ? c.name.ar : c.name.en}
            />
          ))}
        </div>
      </div>
      {/* Price */}
      <div>
        <h4 className="text-xs uppercase tracking-[0.2em] text-obsidian/50 mb-3">{t('shop.filter.price')}</h4>
        <div className="flex items-center gap-3">
          <input
            type="number"
            value={priceRange[0]}
            onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
            className="w-20 bg-transparent border border-obsidian/10 px-2 py-1.5 text-sm text-obsidian focus:border-egyptian-gold focus:outline-none"
          />
          <span className="text-obsidian/30">—</span>
          <input
            type="number"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
            className="w-20 bg-transparent border border-obsidian/10 px-2 py-1.5 text-sm text-obsidian focus:border-egyptian-gold focus:outline-none"
          />
          <span className="text-xs text-obsidian/40">{t('common.egp')}</span>
        </div>
      </div>
      {/* Availability */}
      <div>
        <h4 className="text-xs uppercase tracking-[0.2em] text-obsidian/50 mb-3">{t('shop.filter.availability')}</h4>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} className="accent-egyptian-gold" />
          <span className="text-sm text-obsidian/60">{t('product.inStock')}</span>
        </label>
      </div>
      <button onClick={clearAll} className="text-xs uppercase tracking-wider text-egyptian-gold/60 hover:text-egyptian-gold transition-colors">
        {t('shop.clear')}
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-sand pt-20 md:pt-24">
      {/* Page header */}
      <div className="container-luxury py-10 border-b border-obsidian/5">
        <Reveal>
          <nav className="text-xs text-obsidian/40 mb-3 flex items-center gap-2">
            <Link to="/" className="hover:text-egyptian-gold transition-colors">{t('nav.home')}</Link>
            <span>/</span>
            <span className="text-obsidian/60">{pageTitle}</span>
          </nav>
          <h1 className="section-title text-obsidian">{pageTitle}</h1>
          <p className="text-obsidian/50 mt-2">{filtered.length} {t('shop.results')}</p>
        </Reveal>
      </div>

      <div className="container-luxury py-8">
        {/* Category nav (if not on a specific category) */}
        {!category && !filter && (
          <div className="flex flex-wrap gap-2 mb-8">
            <Link to="/shop" className="px-4 py-2 text-xs uppercase tracking-wider border border-egyptian-gold/30 text-egyptian-gold rounded-lg">
              {t('shop.allProducts')}
            </Link>
            {allCats.map((cat) => (
              <Link key={cat.id} to={`/category/${cat.id}`} className="px-4 py-2 text-xs uppercase tracking-wider border border-obsidian/10 text-obsidian/60 hover:border-egyptian-gold/30 hover:text-egyptian-gold transition-all rounded-lg">
                {lang === 'ar' ? cat.name_ar : cat.name_en}
              </Link>
            ))}
          </div>
        )}

        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6 gap-4">
          <button
            onClick={() => setShowFilters(true)}
            className="flex items-center gap-2 text-sm text-obsidian/70 hover:text-egyptian-gold transition-colors lg:hidden"
          >
            <SlidersHorizontal size={16} />
            {t('shop.filter')}
          </button>
          <div className="hidden lg:block w-48" />

          <div className="flex items-center gap-3">
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="appearance-none bg-transparent border border-obsidian/10 text-sm text-obsidian/70 px-4 py-2 pe-8 focus:border-egyptian-gold focus:outline-none transition-colors cursor-pointer rounded-lg"
              >
                <option value="newest" className="bg-cream">{t('shop.sort.newest')}</option>
                <option value="priceLow" className="bg-cream">{t('shop.sort.priceLow')}</option>
                <option value="priceHigh" className="bg-cream">{t('shop.sort.priceHigh')}</option>
                <option value="popular" className="bg-cream">{t('shop.sort.popular')}</option>
                <option value="bestSellers" className="bg-cream">{t('shop.sort.bestSellers')}</option>
              </select>
              <ChevronDown size={14} className="absolute end-3 top-1/2 -translate-y-1/2 text-obsidian/40 pointer-events-none" />
            </div>
            <div className="flex border border-obsidian/10 rounded-lg">
              <button onClick={() => setView('grid')} className={`p-2 transition-colors ${view === 'grid' ? 'text-egyptian-gold' : 'text-obsidian/40'}`}>
                <Grid3x3 size={16} />
              </button>
              <button onClick={() => setView('list')} className={`p-2 transition-colors ${view === 'list' ? 'text-egyptian-gold' : 'text-obsidian/40'}`}>
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-28">
              <h3 className="text-sm font-medium text-obsidian/80 mb-6 flex items-center gap-2">
                <SlidersHorizontal size={16} />
                {t('shop.filter')}
              </h3>
              <FilterContent />
            </div>
          </aside>

          {/* Products */}
          <div className="flex-1 min-w-0">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <p className="text-obsidian/50 mb-4">{t('shop.noResults')}</p>
                <button onClick={clearAll} className="btn-outline text-sm">{t('shop.clear')}</button>
              </div>
            ) : (
              <div className={view === 'grid' ? 'grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6' : 'space-y-4'}>
                {filtered.map((product, i) => (
                  <Reveal key={product.id} delay={(i % 4) * 80}>
                    <ProductCard product={product} view={view} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div className="absolute inset-0 bg-obsidian/60 backdrop-blur-sm" onClick={() => setShowFilters(false)} />
          <div className="absolute bottom-0 left-0 right-0 max-h-[80vh] bg-cream border-t border-egyptian-gold/20 overflow-y-auto rounded-t-2xl">
            <div className="sticky top-0 bg-cream flex items-center justify-between p-5 border-b border-obsidian/10">
              <h3 className="text-lg font-medium">{t('shop.filter')}</h3>
              <button onClick={() => setShowFilters(false)} className="text-obsidian/60">
                <X size={22} />
              </button>
            </div>
            <div className="p-5">
              <FilterContent />
              <button onClick={() => setShowFilters(false)} className="btn-primary w-full mt-6 text-sm">
                {t('shop.apply')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
