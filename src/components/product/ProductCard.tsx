import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import { Product } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { formatPrice, getDiscountPercentage } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const hasDiscount = product.salePrice !== undefined;

  return (
    <Link href={`/product/${product.slug}`} className="group">
      {/* Image */}
      <div className="relative aspect-[3/4] bg-neutral-900 overflow-hidden mb-3">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {/* Hover second image */}
        {product.images[1] && (
          <Image
            src={product.images[1]}
            alt={product.name}
            fill
            className="object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        )}
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {hasDiscount && (
            <Badge variant="sale">-{getDiscountPercentage(product.price, product.salePrice!)}%</Badge>
          )}
          {product.newArrival && <Badge variant="new">New</Badge>}
        </div>
      </div>

      {/* Info */}
      <div>
        <h3 className="text-sm font-medium truncate group-hover:text-accent transition">
          {product.name}
        </h3>
        <p className="text-xs text-neutral-500 mt-0.5">{product.category}</p>
        <div className="flex items-center gap-2 mt-1.5">
          {hasDiscount ? (
            <>
              <span className="text-sm font-bold text-accent">{formatPrice(product.salePrice!)}</span>
              <span className="text-xs text-neutral-600 line-through">{formatPrice(product.price)}</span>
            </>
          ) : (
            <span className="text-sm font-bold">{formatPrice(product.price)}</span>
          )}
        </div>
        <div className="flex items-center gap-1 mt-1.5">
          <Star className="h-3 w-3 text-accent fill-accent" />
          <span className="text-xs text-neutral-400">{product.rating}</span>
          <span className="text-xs text-neutral-600">({product.reviewCount})</span>
        </div>
      </div>
    </Link>
  );
}
