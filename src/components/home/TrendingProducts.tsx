"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/product/ProductCard";
import { getTrendingProducts } from "@/data/products";

export function TrendingProducts() {
  const trending = getTrendingProducts().slice(0, 8);

  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          title="Dropping Now"
          subtitle="What's hot right now — these won't last long."
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {trending.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
