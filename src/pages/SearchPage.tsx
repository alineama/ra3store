import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search as SearchIcon, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useProducts } from '@/lib/useProducts';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';

export default function SearchPage() {
  const { lang, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [input, setInput] = useState(query);

  const { products } = useProducts();

  const results = useMemo(() => {
    if (!query) return [];
    const q = query.toLowerCase();
    return products.filter(
      (p) => p.name.en.toLowerCase().includes(q) || p.name.ar.includes(query) || p.description.en.toLowerCase().includes(q)
    );
  }, [products, query]);

  return (
    <div className="min-h-screen bg-sand pt-20 md:pt-24">
      <div className="container-luxury py-10 border-b border-obsidian/5">
        <Reveal>
          <h1 className="section-title text-obsidian mb-6">{t('search.title')}</h1>
          <form
            onSubmit={(e) => { e.preventDefault(); setSearchParams({ q: input }); }}
            className="flex gap-3 max-w-xl"
          >
            <div className="flex-1 relative">
              <SearchIcon size={18} className="absolute start-3 top-1/2 -translate-y-1/2 text-obsidian/30" />
              <input
                type="text"
                autoFocus
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('search.placeholder')}
                className="w-full bg-transparent border border-obsidian/10 ps-10 pe-4 py-3 text-obsidian placeholder-warm-ivory/30 focus:border-egyptian-gold focus:outline-none transition-colors"
              />
              {input && (
                <button type="button" onClick={() => setInput('')} className="absolute end-3 top-1/2 -translate-y-1/2 text-obsidian/30 hover:text-obsidian">
                  <X size={16} />
                </button>
              )}
            </div>
            <button type="submit" className="btn-primary text-sm">{t('search.title')}</button>
          </form>
        </Reveal>
      </div>

      <div className="container-luxury py-12">
        {query && (
          <p className="text-obsidian/50 mb-8">
            {t('search.results')}: <span className="text-egyptian-gold">"{query}"</span> — {results.length} {t('shop.results')}
          </p>
        )}

        {query && results.length === 0 ? (
          <div className="text-center py-20">
            <SearchIcon size={48} className="text-obsidian/20 mx-auto mb-4" />
            <p className="text-obsidian/50 mb-6">{t('search.noResults')}</p>
            <Link to="/shop" className="btn-outline text-sm">{t('shop.allProducts')}</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {results.map((product, i) => (
              <Reveal key={product.id} delay={(i % 4) * 100}>
                <ProductCard product={product} variant="light" />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
