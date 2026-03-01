"use client";

import { useState, useMemo } from "react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { SIZES } from "@/lib/constants";
import { SortOption } from "@/types";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const PRODUCTS_PER_PAGE = 12;

export default function ShopPage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [sort, setSort] = useState<SortOption>("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const toggleCategory = (slug: string) => {
    setSelectedCategories((prev) =>
      prev.includes(slug) ? prev.filter((c) => c !== slug) : [...prev, slug]
    );
    setCurrentPage(1);
  };

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedSizes([]);
    setCurrentPage(1);
  };

  const filtered = useMemo(() => {
    let result = [...products];

    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.categorySlug));
    }
    if (selectedSizes.length > 0) {
      result = result.filter((p) => p.sizes.some((s) => selectedSizes.includes(s)));
    }

    switch (sort) {
      case "price-asc":
        result.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
        break;
      case "price-desc":
        result.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    return result;
  }, [selectedCategories, selectedSizes, sort]);

  const totalPages = Math.ceil(filtered.length / PRODUCTS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const hasFilters = selectedCategories.length > 0 || selectedSizes.length > 0;

  return (
    <>
      <Breadcrumbs items={[{ label: "Shop" }]} />
      <Container className="pb-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold uppercase tracking-tight">
              All Products
            </h1>
            <p className="text-sm text-neutral-500 mt-1">{filtered.length} products</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 border border-border text-sm hover:border-neutral-500 transition"
            >
              <SlidersHorizontal className="h-4 w-4" /> Filters
            </button>
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="appearance-none bg-transparent border border-border px-4 py-2 pr-8 text-sm text-neutral-300 focus:outline-none focus:border-accent cursor-pointer"
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="name">Name</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filter sidebar */}
          <aside
            className={cn(
              "shrink-0 w-56",
              "hidden lg:block",
              showFilters && "!block fixed inset-0 z-40 bg-background p-6 lg:relative lg:inset-auto lg:z-auto lg:bg-transparent lg:p-0 overflow-y-auto"
            )}
          >
            <div className="flex items-center justify-between lg:hidden mb-6">
              <h3 className="font-heading text-lg font-bold uppercase">Filters</h3>
              <button onClick={() => setShowFilters(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>

            {hasFilters && (
              <button
                onClick={clearFilters}
                className="text-xs text-accent hover:underline mb-4 block"
              >
                Clear all filters
              </button>
            )}

            {/* Categories */}
            <div className="mb-8">
              <h4 className="text-sm font-bold uppercase tracking-wide mb-3">Category</h4>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <label
                    key={cat.slug}
                    className="flex items-center gap-2.5 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat.slug)}
                      onChange={() => toggleCategory(cat.slug)}
                      className="h-4 w-4 appearance-none border border-neutral-600 bg-transparent checked:bg-accent checked:border-accent cursor-pointer"
                    />
                    <span className="text-sm text-neutral-400 group-hover:text-white transition">
                      {cat.name}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="mb-8">
              <h4 className="text-sm font-bold uppercase tracking-wide mb-3">Size</h4>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() => toggleSize(size)}
                    className={cn(
                      "px-3 py-1.5 text-xs border transition",
                      selectedSizes.includes(size)
                        ? "border-accent text-accent bg-accent/10"
                        : "border-border text-neutral-500 hover:border-neutral-500"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Product grid */}
          <div className="flex-1">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {paginated.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {paginated.length === 0 && (
              <div className="text-center py-20">
                <p className="text-neutral-500">No products match your filters.</p>
                <button
                  onClick={clearFilters}
                  className="text-accent text-sm mt-2 hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-12">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={cn(
                      "h-10 w-10 text-sm font-medium border transition",
                      currentPage === i + 1
                        ? "border-accent text-accent bg-accent/10"
                        : "border-border text-neutral-500 hover:text-white hover:border-neutral-500"
                    )}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </>
  );
}
