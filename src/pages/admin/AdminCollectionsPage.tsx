import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import AdminLayout from '@/components/admin/AdminLayout';
import { fetchCollections, createCollection, updateCollection, deleteCollection, type CollectionRow } from '@/lib/catalog';

const empty: CollectionRow = {
  slug: '', name_en: '', name_ar: '', tagline_en: '', tagline_ar: '',
  description_en: '', description_ar: '', hero_image: '', inspiration_en: '', inspiration_ar: '',
};

export default function AdminCollections() {
  const [collections, setCollections] = useState<CollectionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<CollectionRow | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<CollectionRow>(empty);

  const load = async () => {
    setLoading(true);
    try {
      setCollections(await fetchCollections());
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const openNew = () => { setForm(empty); setEditing(null); setShowForm(true); };
  const openEdit = (c: CollectionRow) => { setForm(c); setEditing(c); setShowForm(true); };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing) {
        await updateCollection(editing.slug, form);
      } else {
        await createCollection(form);
      }
      setShowForm(false);
      await load();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const remove = async (slug: string, name: string) => {
    if (!confirm(`Delete collection "${name}"? Products will be unassigned.`)) return;
    try {
      await deleteCollection(slug);
      await load();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const inputCls = 'w-full bg-obsidian border border-egyptian-gold/20 rounded-md px-3 py-2 text-sm text-warm-ivory focus:border-egyptian-gold focus:outline-none';
  const labelCls = 'block text-xs uppercase tracking-wider text-warm-ivory/50 mb-1.5';

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-serif text-warm-ivory">Collections</h1>
          <p className="text-sm text-warm-ivory/50 mt-1">{collections.length} collections</p>
        </div>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2.5 bg-egyptian-gold text-obsidian font-medium rounded-md hover:bg-royal-gold transition-colors">
          <Plus size={18} /> Add collection
        </button>
      </div>

      {loading && <p className="text-warm-ivory/50">Loading…</p>}
      {error && <div className="bg-red-900/30 border border-red-500/40 text-red-200 text-sm rounded-md px-4 py-3">{error}</div>}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-auto">
          <div className="absolute inset-0 bg-obsidian/70 backdrop-blur-sm" onClick={() => setShowForm(false)} />
          <form onSubmit={submit} className="relative bg-charcoal border border-egyptian-gold/20 rounded-lg p-6 w-full max-w-2xl space-y-4 my-8">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-serif">{editing ? 'Edit collection' : 'New collection'}</h2>
              <button type="button" onClick={() => setShowForm(false)} className="text-warm-ivory/50 hover:text-egyptian-gold"><X size={20} /></button>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Slug</label>
                <input className={inputCls} value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required disabled={!!editing} placeholder="sun-gods" />
              </div>
              <div>
                <label className={labelCls}>Hero image URL</label>
                <input className={inputCls} value={form.hero_image} onChange={(e) => setForm({ ...form, hero_image: e.target.value })} placeholder="https://..." />
              </div>
              <div>
                <label className={labelCls}>Name (English)</label>
                <input className={inputCls} value={form.name_en} onChange={(e) => setForm({ ...form, name_en: e.target.value })} required />
              </div>
              <div>
                <label className={labelCls}>Name (Arabic)</label>
                <input className={inputCls} value={form.name_ar} onChange={(e) => setForm({ ...form, name_ar: e.target.value })} required dir="rtl" />
              </div>
              <div>
                <label className={labelCls}>Tagline (English)</label>
                <input className={inputCls} value={form.tagline_en} onChange={(e) => setForm({ ...form, tagline_en: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Tagline (Arabic)</label>
                <input className={inputCls} value={form.tagline_ar} onChange={(e) => setForm({ ...form, tagline_ar: e.target.value })} dir="rtl" />
              </div>
              <div>
                <label className={labelCls}>Description (English)</label>
                <textarea className={inputCls} rows={3} value={form.description_en} onChange={(e) => setForm({ ...form, description_en: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Description (Arabic)</label>
                <textarea className={inputCls} rows={3} value={form.description_ar} onChange={(e) => setForm({ ...form, description_ar: e.target.value })} dir="rtl" />
              </div>
              <div>
                <label className={labelCls}>Inspiration (English)</label>
                <textarea className={inputCls} rows={2} value={form.inspiration_en} onChange={(e) => setForm({ ...form, inspiration_en: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Inspiration (Arabic)</label>
                <textarea className={inputCls} rows={2} value={form.inspiration_ar} onChange={(e) => setForm({ ...form, inspiration_ar: e.target.value })} dir="rtl" />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="px-5 py-2 bg-egyptian-gold text-obsidian font-medium rounded-md hover:bg-royal-gold">{editing ? 'Save' : 'Create'}</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-5 py-2 text-warm-ivory/70 border border-egyptian-gold/20 rounded-md">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {!loading && !error && (
        <div className="grid md:grid-cols-2 gap-5">
          {collections.map((c) => (
            <div key={c.slug} className="bg-charcoal/40 border border-egyptian-gold/15 rounded-lg overflow-hidden">
              {c.hero_image && <img src={c.hero_image} alt="" className="w-full h-40 object-cover" />}
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-warm-ivory font-serif text-lg">{c.name_en}</h3>
                    <p className="text-sm text-warm-ivory/50" dir="rtl">{c.name_ar}</p>
                    <p className="text-xs text-egyptian-gold/60 mt-1">{c.slug}</p>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => openEdit(c)} className="p-2 text-warm-ivory/60 hover:text-egyptian-gold transition-colors"><Pencil size={16} /></button>
                    <button onClick={() => remove(c.slug, c.name_en)} className="p-2 text-warm-ivory/60 hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
                  </div>
                </div>
                {c.tagline_en && <p className="text-sm text-warm-ivory/60 mt-3 italic">"{c.tagline_en}"</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
