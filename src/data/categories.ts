import { Category } from "@/types";

export const categories: Category[] = [
  {
    name: "Hoodies & Sweats",
    slug: "hoodies-sweats",
    description: "Oversized hoodies, crewnecks & zip-ups built for the streets.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
    productCount: 5,
  },
  {
    name: "Tees & Tops",
    slug: "tees-tops",
    description: "Graphic tees, oversized fits & long sleeves that hit different.",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80",
    productCount: 5,
  },
  {
    name: "Bottoms",
    slug: "bottoms",
    description: "Cargo pants, joggers & baggy jeans — drip from the waist down.",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80",
    productCount: 4,
  },
  {
    name: "Outerwear",
    slug: "outerwear",
    description: "Puffer jackets, windbreakers & bombers to layer up in style.",
    image: "https://images.unsplash.com/photo-1544923246-77307dd270b4?w=800&q=80",
    productCount: 4,
  },
  {
    name: "Footwear",
    slug: "footwear",
    description: "Sneakers & boots to complete the look.",
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&q=80",
    productCount: 3,
  },
  {
    name: "Accessories",
    slug: "accessories",
    description: "Caps, beanies, bags & chains — the finishing touches.",
    image: "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=800&q=80",
    productCount: 4,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
