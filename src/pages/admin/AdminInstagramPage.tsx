import { useEffect, useState } from 'react';
import { Plus, Trash2, GripVertical, Eye, EyeOff, ArrowUp, ArrowDown, ExternalLink } from 'lucide-react';
import AdminLayout from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase';

type InstagramPost = {
  id: string;
  image_url: string;
  caption: string | null;
  link: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
};

export default function AdminInstagramPage() {
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [imageUrl, setImageUrl] = useState('');
  const [caption, setCaption] = useState('');
  const [link, setLink] = useState('');

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error } = await supabase
        .from('instagram_posts')
        .select('*')
        .order('sort_order', { ascending: true });
      if (error) throw error;
      setPosts((data as InstagramPost[]) ?? []);
    } catch (err: any) {
      setError(err.message ?? 'Failed to load Instagram posts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl.trim()) return;
    setSaving(true);
    setError(null);
    try {
      const nextOrder = posts.length > 0 ? Math.max(...posts.map((p) => p.sort_order)) + 1 : 0;
      const { data, error } = await supabase
        .from('instagram_posts')
        .insert({
          image_url: imageUrl.trim(),
          caption: caption.trim() || null,
          link: link.trim() || null,
          sort_order: nextOrder,
          is_active: true,
        })
        .select('*')
        .single();
      if (error) throw error;
      setPosts((prev) => [...prev, data as InstagramPost]);
      setImageUrl('');
      setCaption('');
      setLink('');
    } catch (err: any) {
      setError(err.message ?? 'Failed to add post');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Remove this image from the Instagram section?')) return;
    try {
      const { error } = await supabase.from('instagram_posts').delete().eq('id', id);
      if (error) throw error;
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch (err: any) {
      alert(err.message ?? 'Failed to delete');
    }
  };

  const toggleActive = async (post: InstagramPost) => {
    try {
      const { error } = await supabase
        .from('instagram_posts')
        .update({ is_active: !post.is_active })
        .eq('id', post.id);
      if (error) throw error;
      setPosts((prev) => prev.map((p) => (p.id === post.id ? { ...p, is_active: !p.is_active } : p)));
    } catch (err: any) {
      alert(err.message ?? 'Failed to update');
    }
  };

  const move = async (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= posts.length) return;
    const a = posts[index];
    const b = posts[target];
    const newA = a.sort_order;
    const newB = b.sort_order;
    try {
      const updates = [
        supabase.from('instagram_posts').update({ sort_order: newB }).eq('id', a.id),
        supabase.from('instagram_posts').update({ sort_order: newA }).eq('id', b.id),
      ];
      await Promise.all(updates);
      setPosts((prev) => {
        const next = [...prev];
        [next[index], next[target]] = [next[target], next[index]];
        return next.map((p, i) => ({ ...p, sort_order: i }));
      });
    } catch (err: any) {
      alert(err.message ?? 'Failed to reorder');
    }
  };

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-serif text-warm-ivory">Instagram Feed</h1>
        <p className="text-sm text-warm-ivory/50 mt-1">
          Add image URLs to display in the Instagram section on the homepage. Reorder, show/hide, or remove anytime — no code changes needed.
        </p>
      </div>

      {/* Add form */}
      <form onSubmit={handleAdd} className="bg-charcoal border border-egyptian-gold/15 rounded-lg p-5 mb-8 space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-warm-ivory/50 mb-1.5">Image URL *</label>
            <input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://…/photo.jpg"
              className="w-full bg-obsidian border border-egyptian-gold/20 rounded-md px-3 py-2 text-sm text-warm-ivory focus:border-egyptian-gold focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-warm-ivory/50 mb-1.5">Link (optional)</label>
            <input
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://instagram.com/p/…"
              className="w-full bg-obsidian border border-egyptian-gold/20 rounded-md px-3 py-2 text-sm text-warm-ivory focus:border-egyptian-gold focus:outline-none"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs uppercase tracking-wider text-warm-ivory/50 mb-1.5">Caption (optional)</label>
          <input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Short caption…"
            className="w-full bg-obsidian border border-egyptian-gold/20 rounded-md px-3 py-2 text-sm text-warm-ivory focus:border-egyptian-gold focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={saving || !imageUrl.trim()}
            className="flex items-center gap-2 px-4 py-2.5 bg-egyptian-gold text-obsidian font-medium rounded-md hover:bg-royal-gold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus size={18} /> {saving ? 'Adding…' : 'Add image'}
          </button>
          {imageUrl.trim() && (
            <img src={imageUrl} alt="preview" className="w-12 h-12 object-cover rounded border border-egyptian-gold/15" />
          )}
        </div>
      </form>

      {error && <div className="bg-red-900/30 border border-red-500/40 text-red-200 text-sm rounded-md px-4 py-3 mb-6">{error}</div>}

      {loading && <p className="text-warm-ivory/50">Loading…</p>}

      {!loading && posts.length === 0 && !error && (
        <div className="text-center py-16 border border-dashed border-egyptian-gold/20 rounded-lg">
          <p className="text-warm-ivory/40">No images yet. Add your first Instagram image above.</p>
        </div>
      )}

      {!loading && posts.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {posts.map((post, i) => (
            <div
              key={post.id}
              className={`relative group rounded-lg overflow-hidden border bg-charcoal ${
                post.is_active ? 'border-egyptian-gold/20' : 'border-egyptian-gold/10 opacity-50'
              }`}
            >
              <div className="aspect-square overflow-hidden">
                <img src={post.image_url} alt={post.caption ?? ''} className="w-full h-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/40 transition-colors" />
              <div className="absolute top-1.5 start-1.5 flex flex-col gap-1">
                <button
                  onClick={() => move(i, -1)}
                  disabled={i === 0}
                  className="p-1 rounded bg-obsidian/70 text-warm-ivory hover:text-egyptian-gold disabled:opacity-30 transition-colors"
                  aria-label="Move up"
                >
                  <ArrowUp size={14} />
                </button>
                <button
                  onClick={() => move(i, 1)}
                  disabled={i === posts.length - 1}
                  className="p-1 rounded bg-obsidian/70 text-warm-ivory hover:text-egyptian-gold disabled:opacity-30 transition-colors"
                  aria-label="Move down"
                >
                  <ArrowDown size={14} />
                </button>
              </div>
              <div className="absolute top-1.5 end-1.5 flex gap-1">
                <button
                  onClick={() => toggleActive(post)}
                  className="p-1 rounded bg-obsidian/70 text-warm-ivory hover:text-egyptian-gold transition-colors"
                  aria-label={post.is_active ? 'Hide' : 'Show'}
                >
                  {post.is_active ? <Eye size={14} /> : <EyeOff size={14} />}
                </button>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="p-1 rounded bg-obsidian/70 text-warm-ivory hover:text-red-400 transition-colors"
                  aria-label="Delete"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              {post.link && (
                <a
                  href={post.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-1.5 end-1.5 p-1 rounded bg-obsidian/70 text-warm-ivory hover:text-egyptian-gold transition-colors"
                  aria-label="Open link"
                >
                  <ExternalLink size={12} />
                </a>
              )}
              <div className="absolute bottom-0 inset-x-0 px-2 py-1.5 bg-gradient-to-t from-obsidian to-transparent flex items-center gap-1">
                <GripVertical size={12} className="text-warm-ivory/40 shrink-0" />
                <span className="text-[10px] text-warm-ivory/60 truncate">{post.caption ?? '—'}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
