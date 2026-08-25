import { useEffect, useState } from 'react';
import Logo from '@/components/Logo';

export default function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 1600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-sand-light transition-opacity duration-700 ${
        done ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative">
        <div className="w-24 h-24 border-2 border-antique-gold/20 rounded-full" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Logo size="md" />
        </div>
        <div className="absolute inset-0 w-24 h-24 border-t-2 border-antique-gold rounded-full animate-spin" style={{ animationDuration: '1.2s' }} />
      </div>
      <div className="mt-8 h-px w-32 bg-gradient-to-r from-transparent via-antique-gold to-transparent" />
      <p className="mt-4 text-xs uppercase tracking-[0.4em] text-obsidian/40">Wear Your Legacy</p>
    </div>
  );
}
