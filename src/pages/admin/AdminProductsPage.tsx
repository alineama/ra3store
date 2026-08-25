import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import AdminLayout from '@/components/admin/AdminLayout';
import { fetchProducts, deleteProduct, fetchCategories, fetchCollections, type Product, type CategoryRow, type CollectionRow } from '@/lib/catalog';

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [collections, setCollections] = useState<CollectionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const [p, c, col] = await Promise.all([fetchProducts(), fetchCategories(), fetchCollections()]);
      setProducts(p);
      setCategories(c);
      setCollections(col);
    } catch (err: any) {
      setError(err.message ?? 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err: any) {
      alert(err.message ?? 'Failed to delete product');
    }
  };

  const catName = (id: string) => categories.find((c) => c.id === id)?.name_en ?? id;
  const colName = (slug: string | null) => collections.find((c) => c.slug === slug)?.name_en ?? '—';

  const filtered = products.filter((p) => {
    const q = query.toLowerCase();
    return !q || p.name_en.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q);
  });

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-serif text-warm-ivory">Products</h1>
          <p className="text-sm text-warm-ivory/50 mt-1">{products.length} items in catalog</p>
        </div>
        <Link to="/admin/products/new" className="flex items-center gap-2 px-4 py-2.5 bg-egyptian-gold text-obsidian font-medium rounded-md hover:bg-royal-gold transition-colors">
          <Plus size={18} /> Add product
        </Link>
      </div>

      <div className="relative mb-5 max-w-sm">
        <Search size={16} className="absolute top-1/2 -translate-y-1/2 start-3 text-warm-ivory/40" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products…"
          className="w-full bg-charcoal border border-egyptian-gold/20 rounded-md ps-9 pe-3 py-2 text-sm text-warm-ivory focus:border-egyptian-gold focus:outline-none"
        />
      </div>

      {loading && <p className="text-warm-ivory/50">Loading…</p>}
      {error && <div className="bg-red-900/30 border border-red-500/40 text-red-200 text-sm rounded-md px-4 py-3">{error}</div>}

      {!loading && !error && (
        <div className="overflow-x-auto rounded-lg border border-egyptian-gold/15">
          <table className="w-full text-sm">
            <thead className="bg-charcoal/60 text-warm-ivory/60 text-xs uppercase tracking-wider">
              <tr>
                <th className="text-start font-medium px-4 py-3">Product</th>
                <th className="text-start font-medium px-4 py-3">Category</th>
                <th className="text-start font-medium px-4 py-3">Collection</th>
                <th className="text-end font-medium px-4 py-3">Price</th>
                <th className="text-end font-medium px-4 py-3">Stock</th>
                <th className="text-end font-medium px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-egyptian-gold/10">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-warm-ivory/[0.02] transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={p.images[0]} alt="" className="w-11 h-11 object-cover rounded border border-egyptian-gold/15" />
                      <div>
                        <div className="text-warm-ivory">{p.name_en}</div>
                        <div className="text-xs text-warm-ivory/40">{p.slug}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-warm-ivory/70">{catName(p.category_id)}</td>
                  <td className="px-4 py-3 text-warm-ivory/70">{colName(p.collection_slug)}</td>
                  <td className="px-4 py-3 text-end text-warm-ivory">
                    {p.old_price && <span className="text-warm-ivory/40 line-through me-2 text-xs">{p.old_price}</span>}
                    {p.price}
                  </td>
                  <td className="px-4 py-3 text-end">
                    <span className={`px-2 py-0.5 rounded text-xs ${p.stock > 0 ? 'text-emerald-400/80 bg-emerald-500/10' : 'text-red-400 bg-red-500/10'}`}>
                      {p.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Link to={`/admin/products/${p.id}/edit`} className="p-2 text-warm-ivory/60 hover:text-egyptian-gold transition-colors" aria-label="Edit">
                        <Pencil size={16} />
                      </Link>
                      <button onClick={() => handleDelete(p.id, p.name_en)} className="p-2 text-warm-ivory/60 hover:text-red-400 transition-colors" aria-label="Delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="px-4 py-10 text-center text-warm-ivory/40">No products found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  );
}
