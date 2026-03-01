import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductCard } from "@/components/product/ProductCard";
import { categories, getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return categories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) return {};
  return {
    title: cat.name,
    description: cat.description,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) notFound();

  const categoryProducts = getProductsByCategory(category);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Shop", href: "/shop" },
          { label: cat.name },
        ]}
      />
      <Container className="pb-20">
        <div className="mb-8">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold uppercase tracking-tight">
            {cat.name}
          </h1>
          <p className="text-sm text-neutral-500 mt-1">{cat.description}</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {categoryProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {categoryProducts.length === 0 && (
          <p className="text-center text-neutral-500 py-20">No products in this category yet.</p>
        )}
      </Container>
    </>
  );
}
