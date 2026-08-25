import { useEffect, useState, useRef } from 'react';
import { Plus, Pencil, Trash2, X, Upload, Loader2, Image as ImageIcon, ArrowUp, ArrowDown } from 'lucide-react';
import AdminLayout from '@/components/admin/AdminLayout';
import { fetchCategories, createCategory, updateCategory, deleteCategory, type CategoryRow } from '@/lib/catalog';
import { supabase } from '@/lib/supabase';

const empty: CategoryRow = { id: '', name_en: '', name_ar: '', image_url: '', subtitle_en: '', subtitle_ar: '', sort_order: 0 };

export default function AdminCategories() {
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<CategoryRow | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<CategoryRow>(empty);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = async () => {
    setLoading(true);
    try {
      setCategories(await fetchCategories());
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const openNew = () => { setForm({ ...empty, sort_order: categories.length + 1 }); setEditing(null); setShowForm(true); };
  const openEdit = (c: CategoryRow) => { setForm(c); setEditing(c); setShowForm(true); };

  const uploadImage = async (file: File) => {
    setUploading(true);
    const ext = file.name.split('.').pop();
    const path = `categories/cat-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from('site').upload(path, file, { upsert: true });
    if (!error) {
      const { data } = supabase.storage.from('site').getPublicUrl(path);
      setForm((f) => ({ ...f, image_url: data.publicUrl }));
    }
    setUploading(false);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing) {
        await updateCategory(editing.id, { name_en: form.name_en, name_ar: form.name_ar, image_url: form.image_url, subtitle_en: form.subtitle_en, subtitle_ar: form.subtitle_ar, sort_order: form.sort_order });
      } else {
        await createCategory(form);
      }
      setShowForm(false);
      await load();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const remove = async (id: string, name: string) => {
    if (!confirm(`Delete category "${name}"? Products in this category must be reassigned first.`)) return;
    try {
      await deleteCategory(id);
      await load();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const move = async (c: CategoryRow, dir: -1 | 1) => {
    const idx = categories.findIndex((x) => x.id === c.id);
    const swap = categories[idx + dir];
    if (!swap) return;
    await updateCategory(c.id, { sort_order: swap.sort_order });
    await updateCategory(swap.id, { sort_order: c.sort_order });
    await load();
  };

  const inputCls = 'w-full bg-obsidian border border-egyptian-gold/20 rounded-md px-3 py-2 text-sm text-warm-ivory focus:border-egyptian-gold focus:outline-none';

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-serif text-warm-ivory">Categories</h1>
          <p className="text-sm text-warm-ivory/50 mt-1">{categories.length} categories</p>
        </div>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2.5 bg-egyptian-gold text-obsidian font-medium rounded-md hover:bg-royal-gold transition-colors">
          <Plus size={18} /> Add category
        </button>
      </div>

      {loading && <p className="text-warm-ivory/50">Loading…</p>}
      {error && <div className="bg-red-900/30 border border-red-500/40 text-red-200 text-sm rounded-md px-4 py-3">{error}</div>}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-obsidian/70 backdrop-blur-sm" onClick={() => setShowForm(false)} />
          <form onSubmit={submit} className="relative bg-charcoal border border-egyptian-gold/20 rounded-lg p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-serif">{editing ? 'Edit category' : 'New category'}</h2>
              <button type="button" onClick={() => setShowForm(false)} className="text-warm-ivory/50 hover:text-egyptian-gold"><X size={20} /></button>
            </div>

            {/* Image uploader */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-warm-ivory/50 mb-1.5">Category Image</label>
              <div className="flex items-start gap-4">
                <div className="relative w-32 h-24 shrink-0 overflow-hidden border border-warm-ivory/10 bg-obsidian rounded">
                  {form.image_url ? (
                    <img src={form.image_url} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-warm-ivory/20"><ImageIcon size={22} /></div>
                  )}
                </div>
                <div className="flex-1 space-y-2">
                  <input type="file" accept="image/*" ref={fileRef} onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0])} className="hidden" />
                  <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading} className="inline-flex items-center gap-2 px-3 py-2 text-xs uppercase tracking-wider border border-egyptian-gold/30 text-egyptian-gold hover:bg-egyptian-gold/10 transition-colors disabled:opacity-50 rounded">
                    {uploading ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
                    {uploading ? 'Uploading...' : 'Upload'}
                  </button>
                  <input className={inputCls} value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://... or upload above" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-warm-ivory/50 mb-1.5">ID (slug)</label>
              <input className={inputCls} value={form.id} onChange={(e) => setForm({ ...form, id: e.target.value })} required disabled={!!editing} placeholder="tshirts" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs uppercase tracking-wider text-warm-ivory/50 mb-1.5">Name (EN)</label>
                <input className={inputCls} value={form.name_en} onChange={(e) => setForm({ ...form, name_en: e.target.value })} required />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-warm-ivory/50 mb-1.5">Name (AR)</label>
                <input className={inputCls} value={form.name_ar} onChange={(e) => setForm({ ...form, name_ar: e.target.value })} required dir="rtl" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs uppercase tracking-wider text-warm-ivory/50 mb-1.5">Subtitle (EN)</label>
                <input className={inputCls} value={form.subtitle_en} onChange={(e) => setForm({ ...form, subtitle_en: e.target.value })} placeholder="Heritage streetwear" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-warm-ivory/50 mb-1.5">Subtitle (AR)</label>
                <input className={inputCls} value={form.subtitle_ar} onChange={(e) => setForm({ ...form, subtitle_ar: e.target.value })} placeholder="ستريت وير تراثي" dir="rtl" />
              </div>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-warm-ivory/50 mb-1.5">Sort Order</label>
              <input type="number" className={inputCls} value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })} />
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="px-5 py-2 bg-egyptian-gold text-obsidian font-medium rounded-md hover:bg-royal-gold">{editing ? 'Save' : 'Create'}</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-5 py-2 text-warm-ivory/70 border border-egyptian-gold/20 rounded-md">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {!loading && !error && (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((c, i) => (
            <div key={c.id} className="bg-charcoal/40 border border-egyptian-gold/15 rounded-lg overflow-hidden">
              <div className="relative h-28 bg-obsidian">
                {c.image_url ? (
                  <img src={c.image_url} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-warm-ivory/20"><ImageIcon size={24} /></div>
                )}
                <div className="absolute top-2 end-2 flex gap-1">
                  <button onClick={() => move(c, -1)} disabled={i === 0} className="p-1.5 bg-obsidian/60 text-warm-ivory/70 hover:text-egyptian-gold rounded disabled:opacity-30"><ArrowUp size={14} /></button>
                  <button onClick={() => move(c, 1)} disabled={i === categories.length - 1} className="p-1.5 bg-obsidian/60 text-warm-ivory/70 hover:text-egyptian-gold rounded disabled:opacity-30"><ArrowDown size={14} /></button>
                </div>
              </div>
              <div className="p-4 flex items-start justify-between">
                <div className="min-w-0">
                  <div className="text-warm-ivory font-medium truncate">{c.name_en}</div>
                  <div className="text-sm text-warm-ivory/50" dir="rtl">{c.name_ar}</div>
                  {(c.subtitle_en || c.subtitle_ar) && (
                    <div className="text-xs text-egyptian-gold/50 mt-1 truncate">{c.subtitle_en || c.subtitle_ar}</div>
                  )}
                  <div className="text-[10px] text-warm-ivory/30 mt-1">/{c.id} · #{c.sort_order}</div>
                </div>
                <div className="flex gap-1 shrink-0">
                  <button onClick={() => openEdit(c)} className="p-2 text-warm-ivory/60 hover:text-egyptian-gold transition-colors"><Pencil size={16} /></button>
                  <button onClick={() => remove(c.id, c.name_en)} className="p-2 text-warm-ivory/60 hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
