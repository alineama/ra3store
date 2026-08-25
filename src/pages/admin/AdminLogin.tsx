import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAdmin } from '@/contexts/AdminContext';
import { useLanguage } from '@/contexts/LanguageContext';
import Logo from '@/components/Logo';

export default function AdminLogin() {
  const { login } = useAdmin();
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const Arrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      navigate('/admin');
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center px-6">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-egyptian-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="relative w-full max-w-md">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-6">
            <Logo size="lg" />
          </div>
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-px w-10 bg-egyptian-gold" />
            <span className="eyebrow">{lang === 'ar' ? 'لوحة التحكم' : 'ADMIN PANEL'}</span>
            <div className="h-px w-10 bg-egyptian-gold" />
          </div>
          <p className="text-warm-ivory/40 text-sm">
            {lang === 'ar' ? 'أدخل كلمة المرور للوصول إلى لوحة التحكم' : 'Enter your password to access the dashboard'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <Lock size={18} className="absolute start-3 top-1/2 -translate-y-1/2 text-warm-ivory/30" />
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false); }}
              placeholder={lang === 'ar' ? 'كلمة المرور' : 'Password'}
              autoFocus
              className="w-full bg-transparent border border-warm-ivory/15 ps-10 pe-4 py-3.5 text-warm-ivory placeholder-warm-ivory/30 focus:border-egyptian-gold focus:outline-none transition-colors"
            />
          </div>

          {error && (
            <p className="text-red-400 text-sm animate-fade-in">
              {lang === 'ar' ? 'كلمة المرور غير صحيحة' : 'Incorrect password'}
            </p>
          )}

          <button type="submit" className="btn-primary w-full justify-center">
            {lang === 'ar' ? 'دخول' : 'Sign In'}
            <Arrow size={16} />
          </button>
        </form>

        <button
          onClick={() => navigate('/')}
          className="mt-6 w-full text-center text-xs uppercase tracking-[0.2em] text-warm-ivory/30 hover:text-egyptian-gold transition-colors"
        >
          {lang === 'ar' ? 'العودة للمتجر' : 'Back to Store'}
        </button>
      </div>
    </div>
  );
}
