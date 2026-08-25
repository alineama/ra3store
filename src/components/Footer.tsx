import { Link } from 'react-router-dom';
import Logo from '@/components/Logo';
import { Instagram, Facebook, Twitter, Youtube, Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useSiteSettings } from '@/lib/useSiteSettings';

export default function Footer() {
  const { lang, t, toggleLang } = useLanguage();
  const s = useSiteSettings();
  const footerStatement = s ? (lang === 'ar' ? s.footer_statement_ar : s.footer_statement_en) : t('footer.statement');

  const shopLinks = [
    { to: '/shop', label: t('shop.allProducts') },
    { to: '/new-arrivals', label: t('nav.newArrivals') },
    { to: '/best-sellers', label: t('mega.bestSellers') },
    { to: '/collections', label: t('nav.collections') },
  ];

  const serviceLinks = [
    { to: '/contact', label: t('nav.contact') },
    { to: '/faq', label: t('footer.faq') },
    { to: '/shipping-returns', label: t('footer.shipping') },
    { to: '/size-guide', label: t('footer.sizeGuide') },
  ];

  const aboutLinks = [
    { to: '/about', label: t('nav.about') },
    { to: '/lookbook', label: t('nav.lookbook') },
    { to: '/privacy', label: t('footer.privacy') },
    { to: '/terms', label: t('footer.terms') },
  ];

  return (
    <footer className="relative bg-obsidian border-t border-egyptian-gold/20 hieroglyph-pattern-dark overflow-hidden">
      <div className="container-luxury pt-12 pb-28 md:pt-16 md:pb-16">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block">
              <Logo size="lg" />
            </Link>
            <p className="mt-4 text-sm text-warm-ivory/50 leading-relaxed max-w-xs">
              {footerStatement}
            </p>
            <div className="mt-6 flex gap-3">
              {[{ Icon: Instagram, url: s?.instagram_url || '#' }, { Icon: Facebook, url: s?.facebook_url || '#' }, { Icon: Twitter, url: s?.twitter_url || '#' }, { Icon: Youtube, url: s?.youtube_url || '#' }].map(({ Icon, url }, i) => (
                <a
                  key={i}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="social link"
                  className="w-9 h-9 flex items-center justify-center border border-warm-ivory/10 text-warm-ivory/60 hover:border-egyptian-gold/40 hover:text-egyptian-gold transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-egyptian-gold mb-4">{t('footer.shop')}</h4>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-warm-ivory/60 hover:text-egyptian-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-egyptian-gold mb-4">{t('footer.customerService')}</h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-warm-ivory/60 hover:text-egyptian-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-egyptian-gold mb-4">{t('footer.about')}</h4>
            <ul className="space-y-3">
              {aboutLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-warm-ivory/60 hover:text-egyptian-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-warm-ivory/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-xs text-warm-ivory/40">
            <span>&copy; {new Date().getFullYear()} RA3. {t('footer.rights')}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-warm-ivory/50">
              <Globe size={14} />
              <span>{t('footer.country')}</span>
              <span className="text-warm-ivory/20">|</span>
              <button onClick={toggleLang} className="hover:text-egyptian-gold transition-colors">
                {lang === 'ar' ? 'English' : 'العربية'}
              </button>
            </div>
            <div className="flex gap-1.5">
              {['VISA', 'MC', 'COD'].map((p) => (
                <span key={p} className="text-[10px] font-bold px-2 py-1 border border-warm-ivory/10 text-warm-ivory/40 tracking-wider">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
