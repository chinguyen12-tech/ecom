import { createClient } from "@/lib/supabase/server";
import type { ProductBadge, ProductCategory } from "@/lib/mockData";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  badge?: ProductBadge;
  category: ProductCategory;
  inStock: boolean;
}

export interface Category {
  slug: string;
  name: string;
  imageUrl: string;
}

// Row shape returned by the `products_with_ratings` view (snake_case).
interface ProductRow {
  id: string;
  name: string;
  description: string;
  price: number;
  original_price: number | null;
  image_url: string;
  badge: ProductBadge | null;
  category: ProductCategory;
  in_stock: boolean;
  rating: number;
  review_count: number;
}

function mapProduct(row: ProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    price: row.price,
    originalPrice: row.original_price ?? undefined,
    imageUrl: row.image_url,
    rating: row.rating,
    reviewCount: row.review_count,
    badge: row.badge ?? undefined,
    category: row.category,
    inStock: row.in_stock,
  };
}

export async function getProducts(): Promise<Product[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("products_with_ratings").select("*");
  if (error) throw error;
  return (data as ProductRow[]).map(mapProduct);
}

export async function getProductById(id: string): Promise<Product | undefined> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products_with_ratings")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data ? mapProduct(data as ProductRow) : undefined;
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products_with_ratings")
    .select("*")
    .eq("category", category);
  if (error) throw error;
  return (data as ProductRow[]).map(mapProduct);
}

export async function searchProducts(query: string): Promise<Product[]> {
  const normalized = query.trim();
  if (!normalized) return [];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products_with_ratings")
    .select("*")
    .or(`name.ilike.%${normalized}%,description.ilike.%${normalized}%,category.ilike.%${normalized}%`);
  if (error) throw error;
  return (data as ProductRow[]).map(mapProduct);
}

export async function getCategories(): Promise<Category[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("categories").select("*");
  if (error) throw error;
  return (data as { slug: string; name: string; image_url: string }[]).map((row) => ({
    slug: row.slug,
    name: row.name,
    imageUrl: row.image_url,
  }));
}

export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  return data ? { slug: data.slug, name: data.name, imageUrl: data.image_url } : undefined;
}
