import { supabase } from '@/lib/supabase';

export type Category = string;
export type CollectionSlug = string;

export interface ProductColor {
  name_en: string;
  name_ar: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name_en: string;
  name_ar: string;
  category_id: Category;
  collection_slug: string | null;
  price: number;
  old_price: number | null;
  images: string[];
  colors: ProductColor[];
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

export interface CategoryRow {
  id: string;
  name_en: string;
  name_ar: string;
  image_url: string;
  subtitle_en: string;
  subtitle_ar: string;
  sort_order: number;
}

export interface CollectionRow {
  slug: string;
  name_en: string;
  name_ar: string;
  tagline_en: string;
  tagline_ar: string;
  description_en: string;
  description_ar: string;
  hero_image: string;
  inspiration_en: string;
  inspiration_ar: string;
}

export interface ProductInput {
  slug: string;
  name_en: string;
  name_ar: string;
  category_id: string;
  collection_slug: string | null;
  price: number;
  old_price: number | null;
  images: string[];
  colors: ProductColor[];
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
}

const productSelect = 'id,slug,name_en,name_ar,category_id,collection_slug,price,old_price,images,colors,sizes,badge,stock,description_en,description_ar,story_en,story_ar,material_en,material_ar,rating,reviews_count,created_at';

function rowToProduct(r: any): Product {
  return {
    ...r,
    price: Number(r.price),
    old_price: r.old_price === null ? null : Number(r.old_price),
    rating: Number(r.rating),
  };
}

export async function fetchProducts(): Promise<Product[]> {
  const { data, error } = await supabase.from('products').select(productSelect).order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []).map(rowToProduct);
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase.from('products').select(productSelect).eq('slug', slug).maybeSingle();
  if (error) throw error;
  return data ? rowToProduct(data) : null;
}

export async function fetchProductsByCategory(cat: string): Promise<Product[]> {
  const { data, error } = await supabase.from('products').select(productSelect).eq('category_id', cat).order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []).map(rowToProduct);
}

export async function fetchProductsByCollection(slug: string): Promise<Product[]> {
  const { data, error } = await supabase.from('products').select(productSelect).eq('collection_slug', slug).order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []).map(rowToProduct);
}

export async function fetchFeatured(): Promise<Product[]> {
  const { data, error } = await supabase.from('products').select(productSelect).in('badge', ['new', 'bestSeller']).limit(8);
  if (error) throw error;
  return (data ?? []).map(rowToProduct);
}

export async function searchProducts(query: string): Promise<Product[]> {
  const q = query.trim();
  if (!q) return fetchProducts();
  const { data, error } = await supabase.from('products').select(productSelect).or(`name_en.ilike.%${q}%,name_ar.ilike.%${q}%,description_en.ilike.%${q}%`).order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []).map(rowToProduct);
}

export async function fetchCategories(): Promise<CategoryRow[]> {
  const { data, error } = await supabase.from('categories').select('*').order('sort_order');
  if (error) throw error;
  return data ?? [];
}

export async function fetchCollections(): Promise<CollectionRow[]> {
  const { data, error } = await supabase.from('collections').select('*').order('name_en');
  if (error) throw error;
  return data ?? [];
}

export async function fetchCollectionBySlug(slug: string): Promise<CollectionRow | null> {
  const { data, error } = await supabase.from('collections').select('*').eq('slug', slug).maybeSingle();
  if (error) throw error;
  return data ?? null;
}

export async function createProduct(input: ProductInput): Promise<Product> {
  const { data, error } = await supabase.from('products').insert(input).select(productSelect).single();
  if (error) throw error;
  return rowToProduct(data);
}

export async function updateProduct(id: string, input: Partial<ProductInput>): Promise<Product> {
  const { data, error } = await supabase.from('products').update(input).eq('id', id).select(productSelect).single();
  if (error) throw error;
  return rowToProduct(data);
}

export async function deleteProduct(id: string): Promise<void> {
  const { error } = await supabase.from('products').delete().eq('id', id);
  if (error) throw error;
}

export async function createCategory(input: CategoryRow): Promise<CategoryRow> {
  const { data, error } = await supabase.from('categories').insert(input).select('*').single();
  if (error) throw error;
  return data;
}

export async function updateCategory(id: string, input: Partial<CategoryRow>): Promise<CategoryRow> {
  const { data, error } = await supabase.from('categories').update(input).eq('id', id).select('*').single();
  if (error) throw error;
  return data;
}

export async function deleteCategory(id: string): Promise<void> {
  const { error } = await supabase.from('categories').delete().eq('id', id);
  if (error) throw error;
}

export async function createCollection(input: CollectionRow): Promise<CollectionRow> {
  const { data, error } = await supabase.from('collections').insert(input).select('*').single();
  if (error) throw error;
  return data;
}

export async function updateCollection(slug: string, input: Partial<CollectionRow>): Promise<CollectionRow> {
  const { data, error } = await supabase.from('collections').update(input).eq('slug', slug).select('*').single();
  if (error) throw error;
  return data;
}

export async function deleteCollection(slug: string): Promise<void> {
  const { error } = await supabase.from('collections').delete().eq('slug', slug);
  if (error) throw error;
}
