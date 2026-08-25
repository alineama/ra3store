import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import Logo from '@/components/Logo';
import Reveal from '@/components/Reveal';

export default function AuthPage() {
  const { lang, t } = useLanguage();
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'register' && password !== confirm) {
      setError(lang === 'ar' ? 'كلمتا المرور غير متطابقتين' : 'Passwords do not match');
      return;
    }

    setLoading(true);
    const result = mode === 'login'
      ? await signIn(email, password)
      : await signUp(email, password, name);

    setLoading(false);

    if (result.error) {
      setError(lang === 'ar' ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة' : 'Invalid email or password');
      return;
    }

    navigate('/account');
  };

  return (
    <div className="min-h-screen bg-sand pt-20 md:pt-24 flex items-center">
      <div className="container-luxury py-12">
        <div className="max-w-md mx-auto">
          <Reveal className="text-center mb-8">
            <Logo size="xl" />
            <div className="gold-line w-16 mx-auto mt-4" />
          </Reveal>

          <div className="bg-cream border border-antique-gold/15 p-8">
            <div className="flex border-b border-obsidian/10 mb-6">
              <button
                onClick={() => { setMode('login'); setError(''); }}
                className={`flex-1 py-3 text-sm font-medium transition-colors ${mode === 'login' ? 'text-antique-gold border-b border-egyptian-gold' : 'text-obsidian/40 hover:text-obsidian/60'}`}
              >
                {t('auth.login')}
              </button>
              <button
                onClick={() => { setMode('register'); setError(''); }}
                className={`flex-1 py-3 text-sm font-medium transition-colors ${mode === 'register' ? 'text-antique-gold border-b border-egyptian-gold' : 'text-obsidian/40 hover:text-obsidian/60'}`}
              >
                {t('auth.register')}
              </button>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-400/10 border border-red-400/20 text-red-500 text-sm text-center">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {mode === 'register' && (
                <div>
                  <label className="label-luxury">{t('auth.name')}</label>
                  <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="input-luxury" />
                </div>
              )}
              <div>
                <label className="label-luxury">{t('auth.email')}</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input-luxury" />
              </div>
              <div>
                <label className="label-luxury">{t('auth.password')}</label>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="input-luxury" />
              </div>
              {mode === 'register' && (
                <div>
                  <label className="label-luxury">{t('auth.confirmPassword')}</label>
                  <input type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} className="input-luxury" />
                </div>
              )}

              {mode === 'login' && (
                <div className="flex justify-end">
                  <button type="button" className="text-xs text-antique-gold/60 hover:text-antique-gold transition-colors">
                    {t('auth.forgot')}
                  </button>
                </div>
              )}

              <button type="submit" disabled={loading} className="btn-primary w-full justify-center disabled:opacity-50">
                {loading ? <Loader2 size={18} className="animate-spin" /> : null}
                {mode === 'login' ? t('auth.loginBtn') : t('auth.registerBtn')}
              </button>
            </form>

            <p className="text-center text-sm text-obsidian/50 mt-6">
              {mode === 'login' ? t('auth.noAccount') : t('auth.haveAccount')}
              <button
                onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}
                className="text-antique-gold hover:text-royal-gold transition-colors ms-1"
              >
                {mode === 'login' ? t('auth.register') : t('auth.login')}
              </button>
            </p>
          </div>

          <p className="text-center text-xs text-obsidian/30 mt-6">
            <Link to="/" className="hover:text-antique-gold transition-colors">{t('nav.home')}</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
