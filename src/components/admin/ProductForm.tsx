import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Plus, Trash2 } from 'lucide-react';
import type { ProductInput, ProductColor } from '@/lib/catalog';

interface Props {
  initial?: Partial<ProductInput>;
  categories: { id: string; name_en: string }[];
  collections: { slug: string; name_en: string }[];
  onSubmit: (data: ProductInput) => Promise<void>;
  onCancel: () => void;
  submitLabel: string;
}

const defaultColors: ProductColor[] = [{ name_en: 'Black', name_ar: 'أسود', hex: '#090909' }];

export default function ProductForm({ initial, categories, collections, onSubmit, onCancel, submitLabel }: Props) {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<ProductInput>({
    slug: initial?.slug ?? '',
    name_en: initial?.name_en ?? '',
    name_ar: initial?.name_ar ?? '',
    category_id: initial?.category_id ?? categories[0]?.id ?? '',
    collection_slug: initial?.collection_slug ?? null,
    price: initial?.price ?? 0,
    old_price: initial?.old_price ?? null,
    images: initial?.images ?? [],
    colors: initial?.colors ?? defaultColors,
    sizes: initial?.sizes ?? ['S', 'M', 'L', 'XL', 'XXL'],
    badge: initial?.badge ?? null,
    stock: initial?.stock ?? 0,
    description_en: initial?.description_en ?? '',
    description_ar: initial?.description_ar ?? '',
    story_en: initial?.story_en ?? '',
    story_ar: initial?.story_ar ?? '',
    material_en: initial?.material_en ?? '',
    material_ar: initial?.material_ar ?? '',
    rating: initial?.rating ?? 0,
    reviews_count: initial?.reviews_count ?? 0,
  });
  const [imageInput, setImageInput] = useState('');
  const [sizeInput, setSizeInput] = useState('');

  const set = (k: keyof ProductInput, v: any) => setForm((p) => ({ ...p, [k]: v }));

  const addImage = () => {
    const url = imageInput.trim();
    if (!url) return;
    set('images', [...form.images, url]);
    setImageInput('');
  };
  const removeImage = (i: number) => set('images', form.images.filter((_, idx) => idx !== i));

  const addSize = () => {
    const s = sizeInput.trim();
    if (!s) return;
    set('sizes', [...form.sizes, s]);
    setSizeInput('');
  };
  const removeSize = (i: number) => set('sizes', form.sizes.filter((_, idx) => idx !== i));

  const addColor = () => set('colors', [...form.colors, { name_en: '', name_ar: '', hex: '#000000' }]);
  const updateColor = (i: number, patch: Partial<ProductColor>) =>
    set('colors', form.colors.map((c, idx) => (idx === i ? { ...c, ...patch } : c)));
  const removeColor = (i: number) => set('colors', form.colors.filter((_, idx) => idx !== i));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onSubmit({
        ...form,
        price: Number(form.price),
        old_price: form.old_price === null ? null : Number(form.old_price),
        stock: Number(form.stock),
        rating: Number(form.rating),
        reviews_count: Number(form.reviews_count),
      });
      navigate('/admin/products');
    } catch (err: any) {
      setError(err.message ?? 'Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  const inputCls = 'w-full bg-obsidian border border-egyptian-gold/20 rounded-md px-3 py-2 text-sm text-warm-ivory focus:border-egyptian-gold focus:outline-none';
  const labelCls = 'block text-xs uppercase tracking-wider text-warm-ivory/50 mb-1.5';

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && <div className="bg-red-900/30 border border-red-500/40 text-red-200 text-sm rounded-md px-4 py-3">{error}</div>}

      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className={labelCls}>Slug (URL)</label>
          <input className={inputCls} value={form.slug} onChange={(e) => set('slug', e.target.value)} required placeholder="ra-oversized-tee-black" />
        </div>
        <div>
          <label className={labelCls}>Badge</label>
          <select className={inputCls} value={form.badge ?? ''} onChange={(e) => set('badge', e.target.value || null)}>
            <option value="">None</option>
            <option value="new">New</option>
            <option value="bestSeller">Best Seller</option>
          </select>
        </div>
        <div>
          <label className={labelCls}>Name (English)</label>
          <input className={inputCls} value={form.name_en} onChange={(e) => set('name_en', e.target.value)} required />
        </div>
        <div>
          <label className={labelCls}>Name (Arabic)</label>
          <input className={inputCls} value={form.name_ar} onChange={(e) => set('name_ar', e.target.value)} required dir="rtl" />
        </div>
        <div>
          <label className={labelCls}>Category</label>
          <select className={inputCls} value={form.category_id} onChange={(e) => set('category_id', e.target.value)} required>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name_en}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>Collection</label>
          <select className={inputCls} value={form.collection_slug ?? ''} onChange={(e) => set('collection_slug', e.target.value || null)}>
            <option value="">None</option>
            {collections.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name_en}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>Price (EGP)</label>
          <input type="number" className={inputCls} value={form.price} onChange={(e) => set('price', e.target.value)} required min={0} />
        </div>
        <div>
          <label className={labelCls}>Old Price (optional)</label>
          <input type="number" className={inputCls} value={form.old_price ?? ''} onChange={(e) => set('old_price', e.target.value || null)} min={0} />
        </div>
        <div>
          <label className={labelCls}>Stock</label>
          <input type="number" className={inputCls} value={form.stock} onChange={(e) => set('stock', e.target.value)} required min={0} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelCls}>Rating</label>
            <input type="number" step="0.1" className={inputCls} value={form.rating} onChange={(e) => set('rating', e.target.value)} min={0} max={5} />
          </div>
          <div>
            <label className={labelCls}>Reviews</label>
            <input type="number" className={inputCls} value={form.reviews_count} onChange={(e) => set('reviews_count', e.target.value)} min={0} />
          </div>
        </div>
      </div>

      {/* Images */}
      <section>
        <label className={labelCls}>Images (URLs)</label>
        <div className="flex gap-2 mb-3">
          <input className={inputCls} value={imageInput} onChange={(e) => setImageInput(e.target.value)} placeholder="https://..." onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addImage())} />
          <button type="button" onClick={addImage} className="shrink-0 px-3 py-2 bg-egyptian-gold/15 text-egyptian-gold rounded-md hover:bg-egyptian-gold/25 transition-colors">
            <Plus size={18} />
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {form.images.map((url, i) => (
            <div key={i} className="relative group">
              <img src={url} alt="" className="w-full h-28 object-cover rounded-md border border-egyptian-gold/15" />
              <button type="button" onClick={() => removeImage(i)} className="absolute top-1 end-1 bg-obsidian/80 text-red-400 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <X size={14} />
              </button>
            </div>
          ))}
          {form.images.length === 0 && <p className="text-sm text-warm-ivory/40">No images added yet.</p>}
        </div>
      </section>

      {/* Sizes */}
      <section>
        <label className={labelCls}>Sizes</label>
        <div className="flex flex-wrap gap-2 mb-2">
          {form.sizes.map((s, i) => (
            <span key={i} className="inline-flex items-center gap-1 bg-egyptian-gold/10 text-egyptian-gold text-sm px-2.5 py-1 rounded">
              {s}
              <button type="button" onClick={() => removeSize(i)} className="hover:text-red-400"><X size={13} /></button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input className={inputCls} value={sizeInput} onChange={(e) => setSizeInput(e.target.value)} placeholder="Add size" onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSize())} />
          <button type="button" onClick={addSize} className="shrink-0 px-3 py-2 bg-egyptian-gold/15 text-egyptian-gold rounded-md hover:bg-egyptian-gold/25">
            <Plus size={18} />
          </button>
        </div>
      </section>

      {/* Colors */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <label className={labelCls + ' mb-0'}>Colors</label>
          <button type="button" onClick={addColor} className="text-xs text-egyptian-gold hover:text-royal-gold flex items-center gap-1">
            <Plus size={14} /> Add color
          </button>
        </div>
        <div className="space-y-2">
          {form.colors.map((c, i) => (
            <div key={i} className="flex items-center gap-2 bg-obsidian/50 border border-egyptian-gold/15 rounded-md p-2">
              <input type="color" value={c.hex} onChange={(e) => updateColor(i, { hex: e.target.value })} className="w-9 h-9 rounded cursor-pointer bg-transparent border-0" />
              <input className={inputCls} value={c.name_en} onChange={(e) => updateColor(i, { name_en: e.target.value })} placeholder="English name" />
              <input className={inputCls} value={c.name_ar} onChange={(e) => updateColor(i, { name_ar: e.target.value })} placeholder="Arabic name" dir="rtl" />
              <button type="button" onClick={() => removeColor(i)} className="text-red-400/70 hover:text-red-400 p-1">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Text fields */}
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className={labelCls}>Description (English)</label>
          <textarea className={inputCls} rows={3} value={form.description_en} onChange={(e) => set('description_en', e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>Description (Arabic)</label>
          <textarea className={inputCls} rows={3} value={form.description_ar} onChange={(e) => set('description_ar', e.target.value)} dir="rtl" />
        </div>
        <div>
          <label className={labelCls}>Story (English)</label>
          <textarea className={inputCls} rows={2} value={form.story_en} onChange={(e) => set('story_en', e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>Story (Arabic)</label>
          <textarea className={inputCls} rows={2} value={form.story_ar} onChange={(e) => set('story_ar', e.target.value)} dir="rtl" />
        </div>
        <div>
          <label className={labelCls}>Material (English)</label>
          <input className={inputCls} value={form.material_en} onChange={(e) => set('material_en', e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>Material (Arabic)</label>
          <input className={inputCls} value={form.material_ar} onChange={(e) => set('material_ar', e.target.value)} dir="rtl" />
        </div>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button type="submit" disabled={saving} className="px-6 py-2.5 bg-egyptian-gold text-obsidian font-medium rounded-md hover:bg-royal-gold transition-colors disabled:opacity-50">
          {saving ? 'Saving…' : submitLabel}
        </button>
        <button type="button" onClick={onCancel} className="px-5 py-2.5 text-warm-ivory/70 hover:text-warm-ivory border border-egyptian-gold/20 rounded-md transition-colors">
          Cancel
        </button>
      </div>
    </form>
  );
}
