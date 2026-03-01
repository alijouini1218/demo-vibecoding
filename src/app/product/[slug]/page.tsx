"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { notFound } from "next/navigation";
import { Star, ShoppingBag, Truck, RotateCcw, Shield } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductImageGallery } from "@/components/product/ProductImageGallery";
import { SizeSelector } from "@/components/product/SizeSelector";
import { ColorSelector } from "@/components/product/ColorSelector";
import { QuantitySelector } from "@/components/product/QuantitySelector";
import { ReviewList } from "@/components/product/ReviewList";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ui/Toast";
import { getProductBySlug, getRelatedProducts } from "@/data/products";
import { getReviewsByProduct } from "@/data/reviews";
import { formatPrice, getDiscountPercentage, cn } from "@/lib/utils";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";

type Tab = "description" | "size-guide" | "reviews";

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const reviews = getReviewsByProduct(product.id);
  const related = getRelatedProducts(product);

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(
    product.colors[0]?.name ?? null
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<Tab>("description");
  const [sizeError, setSizeError] = useState(false);

  const { addItem } = useCart();
  const { addToast } = useToast();

  const hasDiscount = product.salePrice !== undefined;
  const currentPrice = product.salePrice ?? product.price;

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      image: product.images[0],
      price: product.price,
      salePrice: product.salePrice,
      size: selectedSize,
      color: selectedColor ?? product.colors[0]?.name ?? "",
      quantity,
    });
    addToast(`${product.name} added to bag`);
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: "description", label: "Description" },
    { id: "size-guide", label: "Size Guide" },
    { id: "reviews", label: `Reviews (${reviews.length})` },
  ];

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Shop", href: "/shop" },
          { label: product.category, href: `/shop/${product.categorySlug}` },
          { label: product.name },
        ]}
      />
      <Container className="pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Images */}
          <ProductImageGallery images={product.images} name={product.name} />

          {/* Product Info */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              {hasDiscount && (
                <Badge variant="sale">-{getDiscountPercentage(product.price, product.salePrice!)}%</Badge>
              )}
              {product.newArrival && <Badge variant="new">New</Badge>}
            </div>

            <h1 className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-tight mb-2">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-accent fill-accent" />
                <span className="text-sm font-medium">{product.rating}</span>
              </div>
              <span className="text-sm text-neutral-500">({product.reviewCount} reviews)</span>
            </div>

            <div className="flex items-center gap-3 mb-6">
              {hasDiscount ? (
                <>
                  <span className="text-2xl font-bold text-accent">
                    {formatPrice(product.salePrice!)}
                  </span>
                  <span className="text-lg text-neutral-600 line-through">
                    {formatPrice(product.price)}
                  </span>
                </>
              ) : (
                <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
              )}
            </div>

            <div className="space-y-6">
              <ColorSelector
                colors={product.colors}
                selected={selectedColor}
                onSelect={setSelectedColor}
              />

              <div>
                <SizeSelector
                  sizes={product.sizes}
                  selected={selectedSize}
                  onSelect={(s) => {
                    setSelectedSize(s);
                    setSizeError(false);
                  }}
                />
                {sizeError && (
                  <p className="text-red-500 text-xs mt-2">Please select a size</p>
                )}
              </div>

              <QuantitySelector quantity={quantity} onChange={setQuantity} />

              <Button
                variant="accent"
                size="lg"
                className="w-full gap-2"
                onClick={handleAddToCart}
              >
                <ShoppingBag className="h-5 w-5" />
                Add to Bag — {formatPrice(currentPrice * quantity)}
              </Button>

              {currentPrice * quantity < FREE_SHIPPING_THRESHOLD && (
                <p className="text-xs text-neutral-500 text-center">
                  Add {formatPrice(FREE_SHIPPING_THRESHOLD - currentPrice * quantity)} more for free shipping
                </p>
              )}
            </div>

            {/* Trust signals */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6">
              <div className="flex flex-col items-center text-center">
                <Truck className="h-5 w-5 text-neutral-500 mb-1" />
                <span className="text-[10px] text-neutral-500 uppercase">Free Shipping $75+</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <RotateCcw className="h-5 w-5 text-neutral-500 mb-1" />
                <span className="text-[10px] text-neutral-500 uppercase">30-Day Returns</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <Shield className="h-5 w-5 text-neutral-500 mb-1" />
                <span className="text-[10px] text-neutral-500 uppercase">Secure Checkout</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex border-b border-border">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "px-6 py-3 text-sm font-medium uppercase tracking-wide transition border-b-2 -mb-px",
                  activeTab === tab.id
                    ? "border-accent text-accent"
                    : "border-transparent text-neutral-500 hover:text-white"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="py-8">
            {activeTab === "description" && (
              <div className="max-w-2xl">
                <p className="text-neutral-300 leading-relaxed">{product.description}</p>
                {product.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-6">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs text-neutral-500 border border-border"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
            {activeTab === "size-guide" && (
              <div className="max-w-xl">
                <p className="text-neutral-400 text-sm mb-6">
                  All measurements are in inches. Our pieces are designed with an oversized fit — we recommend going TTS for the intended relaxed look or sizing down for a more fitted silhouette.
                </p>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-neutral-500">
                      <th className="text-left py-3 font-medium">Size</th>
                      <th className="text-left py-3 font-medium">Chest</th>
                      <th className="text-left py-3 font-medium">Length</th>
                      <th className="text-left py-3 font-medium">Shoulder</th>
                    </tr>
                  </thead>
                  <tbody className="text-neutral-300">
                    <tr className="border-b border-border"><td className="py-3">S</td><td>42&quot;</td><td>27&quot;</td><td>20&quot;</td></tr>
                    <tr className="border-b border-border"><td className="py-3">M</td><td>44&quot;</td><td>28&quot;</td><td>21&quot;</td></tr>
                    <tr className="border-b border-border"><td className="py-3">L</td><td>46&quot;</td><td>29&quot;</td><td>22&quot;</td></tr>
                    <tr className="border-b border-border"><td className="py-3">XL</td><td>48&quot;</td><td>30&quot;</td><td>23&quot;</td></tr>
                    <tr><td className="py-3">XXL</td><td>50&quot;</td><td>31&quot;</td><td>24&quot;</td></tr>
                  </tbody>
                </table>
              </div>
            )}
            {activeTab === "reviews" && <ReviewList reviews={reviews} />}
          </div>
        </div>
      </Container>

      <RelatedProducts products={related} />
    </>
  );
}
