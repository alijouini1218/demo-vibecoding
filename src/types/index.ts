export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  salePrice?: number;
  category: string;
  categorySlug: string;
  images: string[];
  sizes: string[];
  colors: ColorVariant[];
  rating: number;
  reviewCount: number;
  featured: boolean;
  trending: boolean;
  newArrival: boolean;
  tags: string[];
}

export interface ColorVariant {
  name: string;
  hex: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
}

export interface Testimonial {
  id: string;
  author: string;
  location: string;
  avatar: string;
  text: string;
  rating: number;
}

export interface Category {
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export interface CartItem {
  productId: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  salePrice?: number;
  size: string;
  color: string;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  promoCode: string | null;
  promoDiscount: number;
}

export type SortOption = "newest" | "price-asc" | "price-desc" | "rating" | "name";

export interface FilterState {
  categories: string[];
  sizes: string[];
  colors: string[];
  priceRange: [number, number];
}
