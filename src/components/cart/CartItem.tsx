"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItem } from "@/types";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

interface CartItemRowProps {
  item: CartItem;
  compact?: boolean;
}

export function CartItemRow({ item, compact }: CartItemRowProps) {
  const { removeItem, updateQuantity } = useCart();
  const price = item.salePrice ?? item.price;

  return (
    <div className="flex gap-4">
      <Link href={`/product/${item.slug}`} className="shrink-0">
        <div className="relative h-20 w-20 bg-neutral-800 overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
            sizes="80px"
          />
        </div>
      </Link>
      <div className="flex-1 min-w-0">
        <Link href={`/product/${item.slug}`}>
          <h4 className="text-sm font-medium truncate hover:text-accent transition">{item.name}</h4>
        </Link>
        <p className="text-xs text-neutral-500 mt-0.5">
          {item.size} / {item.color}
        </p>
        <p className="text-sm font-bold mt-1">{formatPrice(price)}</p>
        {!compact && (
          <div className="flex items-center gap-3 mt-2">
            <div className="flex items-center border border-border">
              <button
                onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                className="p-1.5 text-neutral-400 hover:text-white transition"
                disabled={item.quantity <= 1}
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="px-2 text-xs font-medium min-w-[24px] text-center">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                className="p-1.5 text-neutral-400 hover:text-white transition"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
            <button
              onClick={() => removeItem(item.productId, item.size, item.color)}
              className="text-neutral-500 hover:text-red-500 transition"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
