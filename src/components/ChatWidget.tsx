import { useState, useEffect, useRef } from 'react';
import { X, Send, Loader2, Smile } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useLanguage } from '@/contexts/LanguageContext';

type Message = {
  id: string;
  sender: 'customer' | 'admin';
  content: string;
  created_at: string;
};

const SESSION_KEY = 'ra3_chat_session';

// Play a soft notification beep using Web Audio API
function playNotificationSound() {
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(660, ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.35);
  } catch {}
}

const QUICK_REPLIES = [
  { ar: '📦 أين طلبي؟', en: '📦 Where is my order?' },
  { ar: '↩️ كيف أرجع منتج؟', en: '↩️ How to return?' },
  { ar: '🏷️ هل يوجد خصومات؟', en: '🏷️ Any discounts?' },
];

const EMOJI_LIST = ['😊', '👍', '❤️', '🙏', '😂', '🎉', '🔥', '✅', '❓', '💬'];

export default function ChatWidget() {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [registered, setRegistered] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(false);
  const [adminTyping, setAdminTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showEmoji, setShowEmoji] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  // Track IDs already added to avoid duplicates from realtime + initial load
  const seenIds = useRef<Set<string>>(new Set());

  // Restore session from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(SESSION_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSessionId(parsed.sessionId);
        setName(parsed.name);
        setPhone(parsed.phone || '');
        setRegistered(true);
      } catch {}
    }
  }, []);

  // Load messages when session is known
  useEffect(() => {
    if (!sessionId) return;
    setLoading(true);
    seenIds.current.clear();
    supabase
      .from('chat_messages')
      .select('*')
      .eq('session_id', sessionId)
      .order('created_at', { ascending: true })
      .then(({ data }) => {
        const msgs = (data || []) as Message[];
        msgs.forEach((m) => seenIds.current.add(m.id));
        setMessages(msgs);
        setLoading(false);
      });
  }, [sessionId]);

  // Subscribe to real-time messages (deduped via seenIds)
  useEffect(() => {
    if (!sessionId) return;

    const channel = supabase
      .channel(`chat-widget-${sessionId}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'chat_messages', filter: `session_id=eq.${sessionId}` },
        (payload: any) => {
          const msg = payload.new as Message;
          if (seenIds.current.has(msg.id)) return;
          seenIds.current.add(msg.id);
          setMessages((prev) => [...prev, msg]);

          if (msg.sender === 'admin') {
            setAdminTyping(false);
            playNotificationSound();
            if (!open) setUnreadCount((n) => n + 1);
            // Show typing bubble briefly before message appears
          }
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'chat_sessions', filter: `id=eq.${sessionId}` },
        (payload: any) => {
          if (payload.new.status === 'closed') {
            const closedMsg: Message = {
              id: 'system-closed',
              sender: 'admin',
              content:
                lang === 'ar'
                  ? '🔒 تم إنهاء هذه المحادثة. يمكنك بدء محادثة جديدة.'
                  : '🔒 This chat was closed. You can start a new one.',
              created_at: new Date().toISOString(),
            };
            setMessages((prev) =>
              prev.some((m) => m.id === 'system-closed') ? prev : [...prev, closedMsg]
            );
          }
        }
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [sessionId, lang, open]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, adminTyping]);

  // Clear unread when panel opens
  useEffect(() => {
    if (open) {
      setUnreadCount(0);
      setShowEmoji(false);
      if (sessionId) {
        supabase.from('chat_sessions').update({ unread_by_customer: 0 }).eq('id', sessionId).then(() => {});
      }
      setTimeout(() => inputRef.current?.focus(), 350);
    }
  }, [open, sessionId]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSending(true);

    const { data } = await supabase
      .from('chat_sessions')
      .insert({ customer_name: name.trim(), customer_phone: phone.trim(), status: 'open' })
      .select()
      .single();

    if (data) {
      const sid = data.id;
      localStorage.setItem(SESSION_KEY, JSON.stringify({ sessionId: sid, name: name.trim(), phone: phone.trim() }));
      setSessionId(sid);
      setRegistered(true);

      const welcome: Message = {
        id: `welcome-${sid}`,
        sender: 'admin',
        content:
          lang === 'ar'
            ? `👋 أهلاً بك يا ${name.trim()}! كيف يمكننا مساعدتك اليوم؟`
            : `👋 Welcome ${name.trim()}! How can we help you today?`,
        created_at: new Date().toISOString(),
      };
      seenIds.current.add(welcome.id);
      await supabase.from('chat_messages').insert({ session_id: sid, sender: 'admin', content: welcome.content });
      await supabase.from('chat_sessions').update({ unread_by_customer: 0 }).eq('id', sid);
    }
    setSending(false);
  };

  const sendMessage = async (text: string) => {
    if (!text.trim() || !sessionId) return;
    const content = text.trim();
    setInput('');
    setShowEmoji(false);
    setSending(true);

    const optimisticId = `opt-${Date.now()}`;
    const optimistic: Message = { id: optimisticId, sender: 'customer', content, created_at: new Date().toISOString() };
    seenIds.current.add(optimisticId);
    setMessages((prev) => [...prev, optimistic]);

    const { data } = await supabase
      .from('chat_messages')
      .insert({ session_id: sessionId, sender: 'customer', content })
      .select()
      .single();

    if (data) {
      seenIds.current.add(data.id);
      setMessages((prev) => prev.map((m) => (m.id === optimisticId ? (data as Message) : m)));
      await supabase
        .from('chat_sessions')
        .update({ last_message_at: new Date().toISOString(), unread_by_admin: 99 })
        .eq('id', sessionId);
    }
    setSending(false);
    inputRef.current?.focus();
  };

  const handleSend = (e: React.FormEvent) => { e.preventDefault(); sendMessage(input); };

  const startNewChat = () => {
    localStorage.removeItem(SESSION_KEY);
    setSessionId(null);
    setRegistered(false);
    setName('');
    setPhone('');
    setMessages([]);
    seenIds.current.clear();
  };

  const formatTime = (d: string) => {
    try { return new Date(d).toLocaleTimeString(lang === 'ar' ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit' }); }
    catch { return ''; }
  };

  const isClosed = messages.some((m) => m.id === 'system-closed');

  return (
    <>
      {/* ── Floating button (left, higher on mobile to avoid bottom nav) ── */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label={lang === 'ar' ? 'فتح المحادثة' : 'Open chat'}
          className="fixed bottom-24 sm:bottom-6 left-4 sm:left-6 z-50 w-14 h-14 rounded-full bg-egyptian-gold text-obsidian flex items-center justify-center shadow-xl hover:scale-110 transition-all duration-300 animate-pulse-ring"
        >
          {/* Chat icon SVG for crisp render */}
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[20px] h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 shadow-md animate-bounce">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </button>
      )}

      {/* ── Chat panel ── */}
      {open && (
        <div
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
          className="fixed bottom-24 sm:bottom-6 left-4 sm:left-6 z-50 w-[calc(100vw-2rem)] max-w-[360px] h-[min(580px,calc(100vh-8rem))] flex flex-col overflow-hidden shadow-2xl animate-slide-up"
          style={{ borderRadius: '16px', background: '#F2EDE4', border: '1px solid rgba(200,154,69,0.25)' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 flex-shrink-0" style={{ background: '#E8DDC8' }}>
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-egyptian-gold/15 border border-egyptian-gold/25 flex items-center justify-center text-lg">
                  🛍️
                </div>
                <span className="absolute bottom-0 end-0 w-3 h-3 bg-green-400 rounded-full border-2 border-[#E8DDC8]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-obsidian tracking-wide">RA3 Support</p>
                <p className="text-[10px] text-green-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block" />
                  {lang === 'ar' ? 'متصل الآن' : 'Online now'}
                </p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-obsidian/5 text-obsidian/50 hover:text-obsidian transition-all">
              <X size={18} />
            </button>
          </div>

          {/* ── Body ── */}
          {!registered ? (
            /* Registration */
            <div className="flex-1 flex flex-col justify-center p-5 overflow-y-auto">
              <div className="text-center mb-6">
                <div className="text-4xl mb-3">💬</div>
                <h3 className="text-base font-semibold text-obsidian mb-1">
                  {lang === 'ar' ? 'تواصل معنا فورًا' : 'Chat with us instantly'}
                </h3>
                <p className="text-xs text-obsidian/45 leading-relaxed">
                  {lang === 'ar' ? 'أدخل اسمك وابدأ المحادثة مباشرة' : 'Enter your name and start chatting right away'}
                </p>
              </div>
              <form onSubmit={handleRegister} className="space-y-3">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-egyptian-gold/60 mb-1 block">
                    {lang === 'ar' ? 'الاسم *' : 'Name *'}
                  </label>
                  <input
                    type="text" value={name} onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'ar' ? 'اسمك الكريم' : 'Your name'}
                    required autoFocus
                    className="w-full bg-sand-light border border-obsidian/10 rounded-lg px-3 py-2.5 text-sm text-obsidian placeholder-obsidian/25 focus:border-egyptian-gold focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-egyptian-gold/60 mb-1 block">
                    {lang === 'ar' ? 'الهاتف (اختياري)' : 'Phone (optional)'}
                  </label>
                  <input
                    type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                    placeholder="+20 100 000 0000"
                    className="w-full bg-sand-light border border-obsidian/10 rounded-lg px-3 py-2.5 text-sm text-obsidian placeholder-obsidian/25 focus:border-egyptian-gold focus:outline-none transition-colors"
                  />
                </div>
                {/* Quick-start buttons */}
                <div>
                  <p className="text-[10px] text-obsidian/30 mb-2">{lang === 'ar' ? 'أو اختر سؤالاً سريعاً:' : 'Or pick a quick question:'}</p>
                  <div className="flex flex-col gap-1.5">
                    {QUICK_REPLIES.map((q) => (
                      <button
                        key={q.en} type="button"
                        onClick={() => { if (!name.trim()) return; }}
                        className="text-xs text-start text-obsidian/60 hover:text-egyptian-gold border border-obsidian/8 hover:border-egyptian-gold/30 rounded-lg px-3 py-2 transition-colors"
                      >
                        {lang === 'ar' ? q.ar : q.en}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="submit" disabled={sending || !name.trim()}
                  className="w-full py-2.5 rounded-lg bg-egyptian-gold text-obsidian text-sm font-semibold flex items-center justify-center gap-2 hover:brightness-110 transition-all disabled:opacity-40"
                >
                  {sending && <Loader2 size={14} className="animate-spin" />}
                  {lang === 'ar' ? '🚀 ابدأ المحادثة' : '🚀 Start Chat'}
                </button>
              </form>
            </div>
          ) : (
            /* Messages */
            <>
              <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2 min-h-0" style={{ background: 'rgba(221,208,184,0.3)' }}>
                {loading ? (
                  <div className="flex justify-center py-10">
                    <Loader2 size={20} className="animate-spin text-egyptian-gold/40" />
                  </div>
                ) : (
                  <>
                    {messages.map((msg) => (
                      <div key={msg.id} className={`flex items-end gap-2 ${msg.sender === 'customer' ? 'flex-row-reverse' : 'flex-row'}`}>
                        {msg.sender === 'admin' && (
                          <div className="w-7 h-7 rounded-full bg-egyptian-gold/15 border border-egyptian-gold/20 flex items-center justify-center text-xs flex-shrink-0 mb-1">
                            🛍️
                          </div>
                        )}
                        <div
                          className={`max-w-[78%] px-3 py-2 text-sm leading-relaxed ${
                            msg.id === 'system-closed'
                              ? 'bg-red-100 border border-red-500/20 text-obsidian/60 rounded-xl text-center text-xs'
                              : msg.sender === 'customer'
                              ? 'bg-egyptian-gold text-obsidian rounded-2xl rounded-br-sm'
                              : 'bg-cream border border-obsidian/10 text-obsidian rounded-2xl rounded-bl-sm'
                          }`}
                        >
                          <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                          {msg.id !== 'system-closed' && (
                            <p className={`text-[10px] mt-1 ${msg.sender === 'customer' ? 'text-obsidian/45 text-end' : 'text-obsidian/25'}`}>
                              {formatTime(msg.created_at)}
                              {msg.sender === 'customer' && <span className="ms-1">✓✓</span>}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}

                    {/* Typing indicator */}
                    {adminTyping && (
                      <div className="flex items-end gap-2">
                        <div className="w-7 h-7 rounded-full bg-egyptian-gold/15 border border-egyptian-gold/20 flex items-center justify-center text-xs flex-shrink-0">🛍️</div>
                        <div className="bg-cream border border-obsidian/10 px-4 py-3 rounded-2xl rounded-bl-sm">
                          <div className="flex gap-1 items-center">
                            <span className="w-2 h-2 bg-obsidian/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                            <span className="w-2 h-2 bg-obsidian/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                            <span className="w-2 h-2 bg-obsidian/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </>
                )}
              </div>

              {/* Quick replies (show only if no messages from customer yet) */}
              {!isClosed && messages.filter((m) => m.sender === 'customer').length === 0 && (
                <div className="px-3 py-2 flex gap-2 overflow-x-auto scrollbar-none flex-shrink-0 border-t border-obsidian/5">
                  {QUICK_REPLIES.map((q) => (
                    <button
                      key={q.en}
                      onClick={() => sendMessage(lang === 'ar' ? q.ar : q.en)}
                      className="flex-shrink-0 text-[11px] text-obsidian/60 hover:text-egyptian-gold border border-obsidian/8 hover:border-egyptian-gold/30 rounded-full px-3 py-1.5 transition-colors whitespace-nowrap"
                    >
                      {lang === 'ar' ? q.ar : q.en}
                    </button>
                  ))}
                </div>
              )}

              {/* Emoji picker */}
              {showEmoji && !isClosed && (
                <div className="px-3 py-2 flex gap-2 flex-wrap border-t border-obsidian/5 flex-shrink-0 bg-sand-light/50">
                  {EMOJI_LIST.map((em) => (
                    <button key={em} onClick={() => { setInput((v) => v + em); inputRef.current?.focus(); }} className="text-lg hover:scale-125 transition-transform">
                      {em}
                    </button>
                  ))}
                </div>
              )}

              {/* Input bar */}
              {isClosed ? (
                <div className="p-3 border-t border-obsidian/5 flex-shrink-0">
                  <button onClick={startNewChat} className="w-full py-2.5 rounded-lg bg-egyptian-gold text-obsidian text-sm font-semibold hover:brightness-110 transition-all">
                    {lang === 'ar' ? '🔄 بدء محادثة جديدة' : '🔄 Start New Chat'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSend} className="p-2.5 border-t border-obsidian/5 flex items-center gap-2 flex-shrink-0" style={{ background: '#E8DDC8' }}>
                  <button
                    type="button" onClick={() => setShowEmoji((v) => !v)}
                    className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-obsidian/5 text-obsidian/40 hover:text-egyptian-gold transition-all flex-shrink-0"
                  >
                    <Smile size={18} />
                  </button>
                  <input
                    ref={inputRef}
                    type="text" value={input} onChange={(e) => setInput(e.target.value)}
                    placeholder={lang === 'ar' ? 'اكتب رسالتك...' : 'Type your message...'}
                    className="flex-1 bg-sand-light border border-obsidian/10 rounded-full px-4 py-2 text-sm text-obsidian placeholder-obsidian/25 focus:border-egyptian-gold/50 focus:outline-none transition-colors"
                  />
                  <button
                    type="submit" disabled={sending || !input.trim()}
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-egyptian-gold text-obsidian hover:brightness-110 transition-all disabled:opacity-40 flex-shrink-0"
                  >
                    {sending ? <Loader2 size={14} className="animate-spin" /> : <Send size={15} />}
                  </button>
                </form>
              )}
            </>
          )}

          {/* Footer */}
          <div className="py-1.5 text-center border-t border-obsidian/5 flex-shrink-0" style={{ background: '#E8DDC8' }}>
            <span className="text-[10px] text-obsidian/30 uppercase tracking-widest">Powered by RA3</span>
          </div>
        </div>
      )}
    </>
  );
}
