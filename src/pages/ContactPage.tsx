import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Clock, MessageCircle, Instagram, Facebook, Twitter, Send } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Reveal from '@/components/Reveal';
import { useSiteSettings } from '@/lib/useSiteSettings';

export default function ContactPage() {
  const { lang, t } = useLanguage();
  const [sent, setSent] = useState(false);
  const s = useSiteSettings();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="min-h-screen bg-sand pt-20 md:pt-24">
      <div className="container-luxury py-10 border-b border-obsidian/5">
        <Reveal>
          <nav className="text-xs text-obsidian/40 mb-3 flex items-center gap-2">
            <Link to="/" className="hover:text-egyptian-gold transition-colors">{t('nav.home')}</Link>
            <span>/</span>
            <span className="text-obsidian/60">{t('nav.contact')}</span>
          </nav>
          <h1 className="section-title text-obsidian">{t('nav.contact')}</h1>
        </Reveal>
      </div>

      <div className="container-luxury py-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-20">
          {/* Form */}
          <Reveal>
            <h2 className="text-2xl font-serif font-light text-obsidian mb-2">
              {lang === 'ar' ? 'راسلنا' : 'Get in Touch'}
            </h2>
            <div className="gold-line w-16 mb-8" />
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="label-luxury">{t('checkout.fullName')}</label>
                <input type="text" required className="input-luxury" />
              </div>
              <div>
                <label className="label-luxury">{t('auth.email')}</label>
                <input type="email" required className="input-luxury" />
              </div>
              <div>
                <label className="label-luxury">{t('checkout.phone')}</label>
                <input type="tel" className="input-luxury" />
              </div>
              <div>
                <label className="label-luxury">{lang === 'ar' ? 'رسالتك' : 'Your Message'}</label>
                <textarea required rows={5} className="input-luxury resize-none" />
              </div>
              <button type="submit" className="btn-primary">
                <Send size={16} />
                {lang === 'ar' ? 'إرسال' : 'Send Message'}
              </button>
              {sent && (
                <p className="text-egyptian-gold text-sm animate-fade-in">
                  {lang === 'ar' ? 'تم إرسال رسالتك. سنرد عليك قريبًا.' : 'Your message has been sent. We will reply soon.'}
                </p>
              )}
            </form>
          </Reveal>

          {/* Info */}
          <Reveal delay={200}>
            <div className="space-y-8">
              {/* WhatsApp */}
              <div className="p-6 bg-cream border border-egyptian-gold/20 hover:border-egyptian-gold/40 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 flex items-center justify-center bg-egyptian-gold/10">
                    <MessageCircle size={20} className="text-egyptian-gold" />
                  </div>
                  <h3 className="text-lg font-medium text-obsidian">WhatsApp</h3>
                </div>
                <p className="text-obsidian/60 text-sm mb-3">{s?.contact_whatsapp || '+20 100 000 0000'}</p>
                <a href="#" className="text-xs uppercase tracking-wider text-egyptian-gold hover:text-royal-gold transition-colors">
                  {lang === 'ar' ? 'محادثة الآن' : 'Chat Now'}
                </a>
              </div>

              {/* Email */}
              <div className="p-6 bg-cream border border-obsidian/10 hover:border-egyptian-gold/40 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 flex items-center justify-center bg-egyptian-gold/10">
                    <Mail size={20} className="text-egyptian-gold" />
                  </div>
                  <h3 className="text-lg font-medium text-obsidian">Email</h3>
                </div>
                <p className="text-obsidian/60 text-sm">{s?.contact_email || 'support@ra3wear.com'}</p>
              </div>

              {/* Hours */}
              <div className="p-6 bg-cream border border-obsidian/10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 flex items-center justify-center bg-egyptian-gold/10">
                    <Clock size={20} className="text-egyptian-gold" />
                  </div>
                  <h3 className="text-lg font-medium text-obsidian">{lang === 'ar' ? 'ساعات العمل' : 'Service Hours'}</h3>
                </div>
                <div className="text-obsidian/60 text-sm space-y-1">
                  <p>{s ? (lang === 'ar' ? s.contact_hours_ar : s.contact_hours_en) : (lang === 'ar' ? 'السبت - الخميس: 10ص - 8م' : 'Sat - Thu: 10AM - 8PM')}</p>
                  <p>{lang === 'ar' ? 'الجمعة: 2م - 8م' : 'Friday: 2PM - 8PM'}</p>
                </div>
              </div>

              {/* Social */}
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-egyptian-gold mb-4">{lang === 'ar' ? 'تابعنا' : 'Follow Us'}</h3>
                <div className="flex gap-3">
                  {[Instagram, Facebook, Twitter].map((Icon, i) => {
                    const urls = [s?.instagram_url || '#', s?.facebook_url || '#', s?.twitter_url || '#'];
                    return (
                      <a key={i} href={urls[i]} className="w-10 h-10 flex items-center justify-center border border-obsidian/10 text-obsidian/60 hover:border-egyptian-gold/40 hover:text-egyptian-gold transition-all">
                        <Icon size={18} />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* FAQ shortcut */}
              <div className="pt-4 border-t border-obsidian/5">
                <Link to="/faq" className="text-sm text-obsidian/60 hover:text-egyptian-gold transition-colors">
                  {t('footer.faq')} →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
