import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Product, ProductColor } from '@/data/products';

interface RawProduct {
  id: string;
  slug: string;
  name_en: string;
  name_ar: string;
  category_id: string;
  collection_slug: string | null;
  price: number;
  old_price: number | null;
  images: string[];
  colors: { name_en: string; name_ar: string; hex: string }[];
  sizes: string[];
  badge: 'new' | 'bestSeller' | null;
  stock: number;
  description_en: string;
  description_ar: string;
  story_en: string;
  story_ar: string;
  material_en: string;
  material_ar: string;
  rating: number;
  reviews_count: number;
  created_at: string;
}

function mapProduct(r: RawProduct): Product {
  const colors: ProductColor[] = (r.colors ?? []).map((c) => ({
    name: { ar: c.name_ar, en: c.name_en },
    hex: c.hex,
  }));
  return {
    id: r.id,
    slug: r.slug,
    name: { ar: r.name_ar, en: r.name_en },
    category: r.category_id as Product['category'],
    collection: (r.collection_slug ?? undefined) as Product['collection'],
    price: Number(r.price),
    oldPrice: r.old_price === null ? undefined : Number(r.old_price),
    images: r.images ?? [],
    colors,
    sizes: r.sizes ?? [],
    badge: r.badge ?? undefined,
    stock: r.stock ?? 0,
    description: { ar: r.description_ar, en: r.description_en },
    story: { ar: r.story_ar, en: r.story_en },
    material: { ar: r.material_ar, en: r.material_en },
    rating: Number(r.rating) || 0,
    reviewsCount: r.reviews_count ?? 0,
    createdAt: r.created_at ?? '',
  };
}

const select = 'id,slug,name_en,name_ar,category_id,collection_slug,price,old_price,images,colors,sizes,badge,stock,description_en,description_ar,story_en,story_ar,material_en,material_ar,rating,reviews_count,created_at';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    supabase
      .from('products')
      .select(select)
      .order('created_at', { ascending: false })
      .then(({ data, error: err }) => {
        if (!active) return;
        if (err) {
          setError(err.message);
          setProducts([]);
        } else {
          setProducts((data ?? []).map(mapProduct));
        }
        setLoading(false);
      });
    return () => { active = false; };
  }, []);

  return { products, loading, error };
}

export function useProductBySlug(slug: string | undefined) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    if (!slug) { setLoading(false); return; }
    setLoading(true);
    supabase
      .from('products')
      .select(select)
      .eq('slug', slug)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;
        if (error || !data) {
          setProduct(null);
        } else {
          setProduct(mapProduct(data as RawProduct));
        }
        setLoading(false);
      });
    return () => { active = false; };
  }, [slug]);

  return { product, loading };
}

export function useProductsByCategory(cat: string) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    supabase
      .from('products')
      .select(select)
      .eq('category_id', cat)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (!active) return;
        setProducts((data ?? []).map(mapProduct));
        setLoading(false);
      });
    return () => { active = false; };
  }, [cat]);

  return { products, loading };
}

export function useProductsByCollection(slug: string) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    supabase
      .from('products')
      .select(select)
      .eq('collection_slug', slug)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (!active) return;
        setProducts((data ?? []).map(mapProduct));
        setLoading(false);
      });
    return () => { active = false; };
  }, [slug]);

  return { products, loading };
}
