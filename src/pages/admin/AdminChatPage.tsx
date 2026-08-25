import { useEffect, useState, useRef, useCallback } from 'react';
import { MessageCircle, Send, Loader2, X, Search, User, Phone, Circle, Smile } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useLanguage } from '@/contexts/LanguageContext';
import AdminLayout from '@/components/admin/AdminLayout';

type Session = {
  id: string;
  customer_name: string;
  customer_phone: string;
  status: string;
  last_message_at: string;
  unread_by_admin: number;
  unread_by_customer: number;
  created_at: string;
};

type Message = {
  id: string;
  session_id: string;
  sender: 'customer' | 'admin';
  content: string;
  created_at: string;
};

function playSound() {
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.setValueAtTime(1046, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(784, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.3);
  } catch {}
}

const EMOJI_LIST = ['👍', '✅', '❤️', '🎉', '🔥', '😊', '🙏', '😂', '💬', '❓', '📦', '↩️'];

export default function AdminChatPage() {
  const { lang } = useLanguage();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [loadingSessions, setLoadingSessions] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [search, setSearch] = useState('');
  const [newMsgNotif, setNewMsgNotif] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  // Deduplicate messages
  const seenIds = useRef<Set<string>>(new Set());

  const fetchSessions = useCallback(async () => {
    const { data } = await supabase
      .from('chat_sessions')
      .select('*')
      .order('last_message_at', { ascending: false });
    setSessions((data || []) as unknown as Session[]);
    setLoadingSessions(false);
  }, []);

  useEffect(() => { fetchSessions(); }, [fetchSessions]);

  // Real-time: sessions list
  useEffect(() => {
    const channel = supabase
      .channel('admin-sessions-v2')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_sessions' }, () => {
        playSound();
        fetchSessions();
      })
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'chat_sessions' }, (payload: any) => {
        setSessions((prev) => {
          const idx = prev.findIndex((s) => s.id === payload.new.id);
          const updated = idx === -1 ? [payload.new as Session, ...prev] : prev.map((s, i) => i === idx ? payload.new as Session : s);
          return [...updated].sort((a, b) => new Date(b.last_message_at).getTime() - new Date(a.last_message_at).getTime());
        });
      })
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'chat_sessions' }, () => { fetchSessions(); })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [fetchSessions]);

  // Load messages for selected session
  useEffect(() => {
    if (!selectedId) return;
    setLoadingMessages(true);
    setMessages([]);
    seenIds.current.clear();

    supabase.from('chat_messages').select('*').eq('session_id', selectedId).order('created_at', { ascending: true })
      .then(({ data }) => {
        const msgs = (data || []) as Message[];
        msgs.forEach((m) => seenIds.current.add(m.id));
        setMessages(msgs);
        setLoadingMessages(false);
      });

    supabase.from('chat_sessions').update({ unread_by_admin: 0 }).eq('id', selectedId).then(() => {
      setSessions((prev) => prev.map((s) => s.id === selectedId ? { ...s, unread_by_admin: 0 } : s));
    });
  }, [selectedId]);

  // Real-time: messages for selected session
  useEffect(() => {
    if (!selectedId) return;

    const channel = supabase
      .channel(`admin-msgs-v2-${selectedId}`)
      .on('postgres_changes', {
        event: 'INSERT', schema: 'public', table: 'chat_messages', filter: `session_id=eq.${selectedId}`,
      }, (payload: any) => {
        const msg = payload.new as Message;
        if (seenIds.current.has(msg.id)) return;
        seenIds.current.add(msg.id);
        setMessages((prev) => [...prev, msg]);

        if (msg.sender === 'customer') {
          playSound();
          setNewMsgNotif(true);
          setTimeout(() => setNewMsgNotif(false), 3000);
          supabase.from('chat_sessions').update({ unread_by_admin: 0 }).eq('id', selectedId).then(() => {});
        }
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [selectedId]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !selectedId) return;
    const content = input.trim();
    setInput('');
    setShowEmoji(false);
    setSending(true);

    const optimisticId = `opt-${Date.now()}`;
    seenIds.current.add(optimisticId);
    setMessages((prev) => [...prev, { id: optimisticId, session_id: selectedId, sender: 'admin', content, created_at: new Date().toISOString() }]);

    const { data } = await supabase.from('chat_messages').insert({ session_id: selectedId, sender: 'admin', content }).select().single();

    if (data) {
      seenIds.current.add(data.id);
      setMessages((prev) => prev.map((m) => m.id === optimisticId ? data as Message : m));
      const session = sessions.find((s) => s.id === selectedId);
      await supabase.from('chat_sessions').update({
        last_message_at: new Date().toISOString(),
        unread_by_customer: (session?.unread_by_customer || 0) + 1,
      }).eq('id', selectedId);
    }
    setSending(false);
    inputRef.current?.focus();
  };

  const closeSession = async () => {
    if (!selectedId) return;
    await supabase.from('chat_sessions').update({ status: 'closed' }).eq('id', selectedId);
    setSelectedId(null);
    setMessages([]);
    fetchSessions();
  };

  const formatTime = (d: string) => {
    try { return new Date(d).toLocaleTimeString(lang === 'ar' ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit' }); }
    catch { return ''; }
  };
  const formatRelative = (d: string) => {
    try {
      const diff = Date.now() - new Date(d).getTime();
      const mins = Math.floor(diff / 60000);
      if (mins < 1) return lang === 'ar' ? 'الآن' : 'now';
      if (mins < 60) return lang === 'ar' ? `${mins} د` : `${mins}m`;
      const hours = Math.floor(mins / 60);
      if (hours < 24) return lang === 'ar' ? `${hours} س` : `${hours}h`;
      return new Date(d).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'short' });
    } catch { return ''; }
  };

  const filteredSessions = sessions.filter((s) =>
    s.customer_name.toLowerCase().includes(search.toLowerCase()) ||
    s.customer_phone.includes(search)
  );
  const totalUnread = sessions.reduce((sum, s) => sum + (s.unread_by_admin || 0), 0);
  const selectedSession = sessions.find((s) => s.id === selectedId);

  return (
    <AdminLayout>
      <div className="h-[calc(100vh-56px)] flex flex-col overflow-hidden" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {/* Page header */}
        <div className="flex items-center justify-between px-4 lg:px-6 py-3 border-b border-warm-ivory/5 flex-shrink-0">
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-semibold text-warm-ivory flex items-center gap-2">
              💬 {lang === 'ar' ? 'المحادثات المباشرة' : 'Live Chat'}
              {totalUnread > 0 && (
                <span className="text-xs bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center font-bold animate-bounce">
                  {totalUnread > 9 ? '9+' : totalUnread}
                </span>
              )}
            </h1>
          </div>
          {newMsgNotif && (
            <div className="flex items-center gap-2 text-xs text-egyptian-gold bg-egyptian-gold/10 border border-egyptian-gold/20 px-3 py-1.5 rounded-full animate-fade-in">
              <span className="w-2 h-2 bg-egyptian-gold rounded-full animate-ping" />
              {lang === 'ar' ? 'رسالة جديدة 🔔' : '🔔 New message'}
            </div>
          )}
        </div>

        {/* Two-panel chat layout */}
        <div className="flex flex-1 overflow-hidden min-h-0">

          {/* ─── Sessions sidebar ─── */}
          <div className={`${selectedId ? 'hidden lg:flex' : 'flex'} flex-col w-full lg:w-72 xl:w-80 border-e border-warm-ivory/5 flex-shrink-0 bg-obsidian/50`}>
            <div className="p-3 border-b border-warm-ivory/5">
              <div className="relative">
                <Search size={14} className="absolute start-3 top-1/2 -translate-y-1/2 text-warm-ivory/25" />
                <input
                  type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                  placeholder={lang === 'ar' ? 'بحث...' : 'Search...'}
                  className="w-full bg-black/30 border border-warm-ivory/8 rounded-lg ps-8 pe-3 py-2 text-xs text-warm-ivory placeholder-warm-ivory/25 focus:border-egyptian-gold/50 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {loadingSessions ? (
                <div className="flex justify-center py-10"><Loader2 size={18} className="animate-spin text-egyptian-gold/40" /></div>
              ) : filteredSessions.length === 0 ? (
                <div className="text-center py-12 px-4">
                  <div className="text-3xl mb-3">💬</div>
                  <p className="text-xs text-warm-ivory/30">{lang === 'ar' ? 'لا توجد محادثات بعد' : 'No conversations yet'}</p>
                </div>
              ) : (
                filteredSessions.map((session) => (
                  <button
                    key={session.id}
                    onClick={() => setSelectedId(session.id)}
                    className={`w-full flex items-center gap-3 px-3 py-3 border-b border-warm-ivory/4 transition-all text-start group ${
                      selectedId === session.id ? 'bg-egyptian-gold/8 border-s-2 border-s-egyptian-gold' : 'hover:bg-white/3'
                    }`}
                  >
                    <div className="relative flex-shrink-0">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-egyptian-gold/20 to-egyptian-gold/5 border border-egyptian-gold/20 flex items-center justify-center text-base">
                        👤
                      </div>
                      <span className={`absolute -bottom-0.5 -end-0.5 w-3 h-3 rounded-full border-2 border-obsidian ${session.status === 'open' ? 'bg-green-400' : 'bg-warm-ivory/20'}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <p className="text-sm font-medium text-warm-ivory truncate">{session.customer_name}</p>
                        <span className="text-[10px] text-warm-ivory/25 flex-shrink-0">{formatRelative(session.last_message_at)}</span>
                      </div>
                      {session.customer_phone ? (
                        <p className="text-[11px] text-warm-ivory/35 flex items-center gap-1 mt-0.5">
                          <Phone size={9} /> {session.customer_phone}
                        </p>
                      ) : (
                        <p className="text-[11px] text-warm-ivory/25 mt-0.5">
                          {session.status === 'open' ? (lang === 'ar' ? '🟢 نشط' : '🟢 Active') : (lang === 'ar' ? '⚪ مغلق' : '⚪ Closed')}
                        </p>
                      )}
                    </div>
                    {session.unread_by_admin > 0 && (
                      <span className="flex-shrink-0 min-w-[20px] h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                        {session.unread_by_admin > 9 ? '9+' : session.unread_by_admin}
                      </span>
                    )}
                  </button>
                ))
              )}
            </div>
          </div>

          {/* ─── Messages panel ─── */}
          <div className={`${selectedId ? 'flex' : 'hidden lg:flex'} flex-col flex-1 min-w-0`}>
            {selectedId ? (
              <>
                {/* Chat top bar */}
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-warm-ivory/5 flex-shrink-0 bg-obsidian/30">
                  <div className="flex items-center gap-3">
                    <button onClick={() => setSelectedId(null)} className="lg:hidden text-warm-ivory/40 hover:text-warm-ivory p-1">
                      <X size={18} />
                    </button>
                    <div className="w-9 h-9 rounded-full bg-egyptian-gold/10 border border-egyptian-gold/20 flex items-center justify-center text-base">
                      👤
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-warm-ivory">{selectedSession?.customer_name}</p>
                      <p className="text-[10px] text-warm-ivory/35 flex items-center gap-1.5 flex-wrap">
                        {selectedSession?.customer_phone && (
                          <span className="flex items-center gap-0.5"><Phone size={9} />{selectedSession.customer_phone}</span>
                        )}
                        {selectedSession?.status === 'open' ? (
                          <span className="text-green-400 flex items-center gap-1"><Circle size={5} fill="currentColor" />{lang === 'ar' ? 'نشط' : 'Active'}</span>
                        ) : (
                          <span className="text-warm-ivory/25">{lang === 'ar' ? '⚪ مغلق' : '⚪ Closed'}</span>
                        )}
                      </p>
                    </div>
                  </div>
                  {selectedSession?.status === 'open' && (
                    <button
                      onClick={closeSession}
                      className="text-xs text-red-400/70 hover:text-red-300 bg-red-500/5 hover:bg-red-500/10 border border-red-500/15 hover:border-red-500/30 px-3 py-1.5 rounded-lg transition-all"
                    >
                      {lang === 'ar' ? '🔒 إنهاء' : '🔒 Close'}
                    </button>
                  )}
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2 min-h-0" style={{ background: 'rgba(0,0,0,0.15)' }}>
                  {loadingMessages ? (
                    <div className="flex justify-center py-10"><Loader2 size={18} className="animate-spin text-egyptian-gold/40" /></div>
                  ) : messages.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
                      <div className="text-3xl mb-3">💬</div>
                      <p className="text-xs text-warm-ivory/30">{lang === 'ar' ? 'لا توجد رسائل بعد' : 'No messages yet'}</p>
                    </div>
                  ) : (
                    <>
                      {messages.map((msg) => (
                        <div key={msg.id} className={`flex items-end gap-2 ${msg.sender === 'admin' ? 'flex-row-reverse' : 'flex-row'}`}>
                          {msg.sender === 'customer' && (
                            <div className="w-7 h-7 rounded-full bg-warm-ivory/8 flex items-center justify-center text-xs flex-shrink-0 mb-1">👤</div>
                          )}
                          {msg.sender === 'admin' && (
                            <div className="w-7 h-7 rounded-full bg-egyptian-gold/15 border border-egyptian-gold/20 flex items-center justify-center text-xs flex-shrink-0 mb-1">🛍️</div>
                          )}
                          <div
                            className={`max-w-[72%] px-3.5 py-2.5 text-sm leading-relaxed shadow-sm ${
                              msg.sender === 'admin'
                                ? 'bg-egyptian-gold text-obsidian rounded-2xl rounded-br-sm'
                                : 'bg-[#2a2a2a] border border-white/5 text-warm-ivory rounded-2xl rounded-bl-sm'
                            }`}
                          >
                            <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                            <p className={`text-[10px] mt-1.5 flex items-center gap-1 ${msg.sender === 'admin' ? 'text-obsidian/45 justify-end' : 'text-white/25'}`}>
                              {formatTime(msg.created_at)}
                              {msg.sender === 'admin' && <span>✓✓</span>}
                            </p>
                          </div>
                        </div>
                      ))}
                      <div ref={messagesEndRef} />
                    </>
                  )}
                </div>

                {/* Emoji picker */}
                {showEmoji && selectedSession?.status === 'open' && (
                  <div className="px-4 py-2.5 flex gap-2 flex-wrap border-t border-white/5 flex-shrink-0 bg-black/20">
                    {EMOJI_LIST.map((em) => (
                      <button key={em} onClick={() => { setInput((v) => v + em); inputRef.current?.focus(); }} className="text-xl hover:scale-125 transition-transform">
                        {em}
                      </button>
                    ))}
                  </div>
                )}

                {/* Input */}
                {selectedSession?.status === 'open' ? (
                  <form onSubmit={handleSend} className="p-3 border-t border-white/5 flex items-center gap-2 flex-shrink-0 bg-obsidian/50">
                    <button type="button" onClick={() => setShowEmoji((v) => !v)} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/5 text-warm-ivory/40 hover:text-egyptian-gold transition-all flex-shrink-0">
                      <Smile size={18} />
                    </button>
                    <input
                      ref={inputRef}
                      type="text" value={input} onChange={(e) => setInput(e.target.value)}
                      placeholder={lang === 'ar' ? 'اكتب ردك...' : 'Type your reply...'}
                      className="flex-1 bg-black/30 border border-white/8 rounded-full px-4 py-2 text-sm text-warm-ivory placeholder-warm-ivory/25 focus:border-egyptian-gold/50 focus:outline-none transition-colors"
                    />
                    <button
                      type="submit" disabled={sending || !input.trim()}
                      className="w-9 h-9 flex items-center justify-center rounded-full bg-egyptian-gold text-obsidian hover:brightness-110 transition-all disabled:opacity-40 flex-shrink-0"
                    >
                      {sending ? <Loader2 size={14} className="animate-spin" /> : <Send size={15} />}
                    </button>
                  </form>
                ) : (
                  <div className="p-4 border-t border-white/5 text-center flex-shrink-0">
                    <p className="text-xs text-warm-ivory/30">🔒 {lang === 'ar' ? 'تم إنهاء هذه المحادثة' : 'This chat has been closed'}</p>
                  </div>
                )}
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                <div className="text-5xl mb-4">💬</div>
                <p className="text-warm-ivory/30 text-sm">{lang === 'ar' ? 'اختر محادثة لبدء الرد' : 'Select a conversation to start replying'}</p>
                {totalUnread > 0 && (
                  <p className="text-egyptian-gold text-xs mt-2 animate-pulse">
                    🔔 {lang === 'ar' ? `${totalUnread} رسالة غير مقروءة` : `${totalUnread} unread message${totalUnread > 1 ? 's' : ''}`}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
