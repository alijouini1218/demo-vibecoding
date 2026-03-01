import { NavLink } from "@/types";

export const mainNavLinks: NavLink[] = [
  {
    label: "Shop",
    href: "/shop",
    children: [
      { label: "All Products", href: "/shop" },
      { label: "Hoodies & Sweats", href: "/shop/hoodies-sweats" },
      { label: "Tees & Tops", href: "/shop/tees-tops" },
      { label: "Bottoms", href: "/shop/bottoms" },
      { label: "Outerwear", href: "/shop/outerwear" },
      { label: "Footwear", href: "/shop/footwear" },
      { label: "Accessories", href: "/shop/accessories" },
    ],
  },
  { label: "New Arrivals", href: "/shop?filter=new" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = {
  shop: [
    { label: "All Products", href: "/shop" },
    { label: "Hoodies & Sweats", href: "/shop/hoodies-sweats" },
    { label: "Tees & Tops", href: "/shop/tees-tops" },
    { label: "Bottoms", href: "/shop/bottoms" },
    { label: "Outerwear", href: "/shop/outerwear" },
    { label: "Footwear", href: "/shop/footwear" },
    { label: "Accessories", href: "/shop/accessories" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
  ],
  policies: [
    { label: "Shipping Policy", href: "/policies/shipping" },
    { label: "Returns & Exchanges", href: "/policies/returns" },
  ],
};
