export type ProductCategory = "women" | "men" | "accessories" | "tech" | "beauty";
export type ProductBadge = "sale" | "new";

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

// Real product photography from Pexels (free to use, no attribution required).
// Each URL was verified to load in-browser before being committed here — see
// the Pexels photo ID in the URL if a swap is ever needed.
function pexelsPhoto(id: number): string {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Classic White Sneakers",
    description: "Minimalist leather sneakers with a cushioned sole, built for everyday wear.",
    price: 1590000,
    imageUrl: pexelsPhoto(2529148),
    rating: 4.5,
    reviewCount: 128,
    badge: "new",
    category: "women",
    inStock: true,
  },
  {
    id: "2",
    name: "Denim Jacket",
    description: "A classic mid-wash denim jacket with a relaxed fit and button-front closure.",
    price: 890000,
    originalPrice: 1290000,
    imageUrl: pexelsPhoto(6765179),
    rating: 4,
    reviewCount: 64,
    badge: "sale",
    category: "men",
    inStock: true,
  },
  {
    id: "3",
    name: "Leather Tote Bag",
    description: "Full-grain leather tote with an interior zip pocket and reinforced handles.",
    price: 2450000,
    imageUrl: pexelsPhoto(19197736),
    rating: 5,
    reviewCount: 42,
    category: "accessories",
    inStock: true,
  },
  {
    id: "4",
    name: "Wool Overcoat",
    description: "Tailored wool-blend overcoat with a notched lapel, warm for the whole season.",
    price: 3200000,
    originalPrice: 3890000,
    imageUrl: pexelsPhoto(8274730),
    rating: 3.5,
    reviewCount: 19,
    badge: "sale",
    category: "men",
    inStock: true,
  },
  {
    id: "5",
    name: "Silk Scarf",
    description: "Hand-finished silk scarf with a printed pattern, lightweight for year-round styling.",
    price: 450000,
    imageUrl: pexelsPhoto(2536257),
    rating: 4,
    reviewCount: 8,
    category: "accessories",
    inStock: true,
  },
  {
    id: "6",
    name: "Running Shorts",
    description: "Lightweight, quick-dry running shorts with a built-in liner and side pockets.",
    price: 350000,
    imageUrl: pexelsPhoto(4004222),
    rating: 3,
    reviewCount: 15,
    category: "men",
    inStock: false,
  },
  {
    id: "7",
    name: "Mechanical Keyboard",
    description: "Hot-swappable mechanical keyboard with per-key RGB and a aluminum frame.",
    price: 2190000,
    imageUrl: pexelsPhoto(671629),
    rating: 4.5,
    reviewCount: 96,
    badge: "new",
    category: "tech",
    inStock: true,
  },
  {
    id: "8",
    name: "Wireless Headphones",
    description: "Over-ear wireless headphones with active noise cancellation and 30-hour battery life.",
    price: 1890000,
    originalPrice: 2290000,
    imageUrl: pexelsPhoto(3394665),
    rating: 4,
    reviewCount: 73,
    badge: "sale",
    category: "tech",
    inStock: true,
  },
  {
    id: "9",
    name: "Skincare Serum Set",
    description: "A three-step vitamin C serum set for brightening and daily hydration.",
    price: 690000,
    originalPrice: 890000,
    imageUrl: pexelsPhoto(29675497),
    rating: 4.5,
    reviewCount: 51,
    badge: "sale",
    category: "beauty",
    inStock: true,
  },
  {
    id: "10",
    name: "Leather Watch",
    description: "Stainless steel watch with a genuine leather strap and sapphire crystal glass.",
    price: 4500000,
    imageUrl: pexelsPhoto(1162519),
    rating: 5,
    reviewCount: 34,
    category: "accessories",
    inStock: true,
  },
  {
    id: "11",
    name: "Polarized Sunglasses",
    description: "UV400 polarized sunglasses with a lightweight acetate frame.",
    price: 990000,
    imageUrl: pexelsPhoto(25096378),
    rating: 4,
    reviewCount: 27,
    category: "accessories",
    inStock: true,
  },
  {
    id: "12",
    name: "Eau de Parfum",
    description: "A warm, woody eau de parfum with notes of bergamot, amber, and sandalwood.",
    price: 1250000,
    imageUrl: pexelsPhoto(11705153),
    rating: 4.5,
    reviewCount: 45,
    category: "beauty",
    inStock: false,
  },
];

export interface Category {
  slug: string;
  name: string;
  imageUrl: string;
}

export const categories: Category[] = [
  { slug: "women", name: "Women", imageUrl: pexelsPhoto(15326730) },
  { slug: "men", name: "Men", imageUrl: pexelsPhoto(2815417) },
  {
    slug: "accessories",
    name: "Accessories",
    imageUrl: pexelsPhoto(28719728),
  },
  { slug: "tech", name: "Tech", imageUrl: pexelsPhoto(3568520) },
  { slug: "beauty", name: "Beauty", imageUrl: pexelsPhoto(4841273) },
];

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((product) => product.category === category);
}

export function searchProducts(query: string): Product[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(normalized) ||
      product.description.toLowerCase().includes(normalized) ||
      product.category.toLowerCase().includes(normalized)
  );
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
