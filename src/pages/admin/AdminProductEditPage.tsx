import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminLayout from '@/components/admin/AdminLayout';
import ProductForm from '@/components/admin/ProductForm';
import { fetchProductBySlug, fetchCategories, fetchCollections, createProduct, updateProduct, type Product, type CategoryRow, type CollectionRow, type ProductInput } from '@/lib/catalog';
import { supabase } from '@/lib/supabase';

export default function AdminProductEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const [product, setProduct] = useState<Product | null>(null);
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [collections, setCollections] = useState<CollectionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [cats, cols] = await Promise.all([fetchCategories(), fetchCollections()]);
        setCategories(cats);
        setCollections(cols);
        if (isEdit && id) {
          const { data } = await supabase.from('products').select('*').eq('id', id).maybeSingle();
          if (!data) {
            setError('Product not found');
            return;
          }
          setProduct(data);
        }
      } catch (err: any) {
        setError(err.message ?? 'Failed to load');
      } finally {
        setLoading(false);
      }
    })();
  }, [id, isEdit]);

  if (loading) return <AdminLayout><p className="text-warm-ivory/50">Loading…</p></AdminLayout>;
  if (error) return <AdminLayout><div className="bg-red-900/30 border border-red-500/40 text-red-200 text-sm rounded-md px-4 py-3">{error}</div></AdminLayout>;

  const initial: Partial<ProductInput> = product
    ? {
        ...product,
        old_price: product.old_price,
        images: product.images ?? [],
        colors: product.colors ?? [],
        sizes: product.sizes ?? [],
      }
    : {};

  const handleSubmit = async (data: ProductInput) => {
    if (isEdit && id) {
      await updateProduct(id, data);
    } else {
      await createProduct(data);
    }
  };

  return (
    <AdminLayout>
      <h1 className="text-2xl font-serif text-warm-ivory mb-6">{isEdit ? 'Edit product' : 'New product'}</h1>
      <ProductForm
        initial={initial}
        categories={categories}
        collections={collections}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/admin/products')}
        submitLabel={isEdit ? 'Save changes' : 'Create product'}
      />
    </AdminLayout>
  );
}
