"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CartItemRow } from "./CartItem";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function CartDrawer() {
  const { state, isDrawerOpen, closeDrawer, subtotal } = useCart();

  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen]);

  const shippingProgress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;

  return (
    <>
      {/* Backdrop */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          onClick={closeDrawer}
        />
      )}

      {/* Drawer */}
      <div
        className={cn(
          "fixed top-0 right-0 z-50 h-full w-full max-w-md bg-surface border-l border-border flex flex-col transition-transform duration-300",
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h2 className="font-heading text-lg font-bold uppercase tracking-wide">
            Your Bag ({state.items.length})
          </h2>
          <button onClick={closeDrawer} className="text-neutral-400 hover:text-white transition">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free shipping bar */}
        {state.items.length > 0 && (
          <div className="px-5 pt-4">
            <div className="text-xs text-neutral-400 mb-2">
              {remaining > 0
                ? `Add ${formatPrice(remaining)} more for free shipping`
                : "You've unlocked free shipping!"}
            </div>
            <div className="h-1.5 bg-neutral-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-accent transition-all duration-500 rounded-full"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {state.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="h-16 w-16 text-neutral-700 mb-4" />
              <p className="font-heading text-lg font-bold uppercase mb-2">Your bag is empty</p>
              <p className="text-neutral-500 text-sm mb-6">
                Looks like you haven&apos;t added anything yet.
              </p>
              <Button variant="accent" onClick={closeDrawer}>
                <Link href="/shop">Start Shopping</Link>
              </Button>
            </div>
          ) : (
            state.items.map((item) => (
              <CartItemRow key={`${item.productId}-${item.size}-${item.color}`} item={item} />
            ))
          )}
        </div>

        {/* Footer */}
        {state.items.length > 0 && (
          <div className="border-t border-border p-5 space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-neutral-400">Subtotal</span>
              <span className="font-bold">{formatPrice(subtotal)}</span>
            </div>
            <Link href="/cart" onClick={closeDrawer}>
              <Button variant="outline" className="w-full mb-2">
                View Bag
              </Button>
            </Link>
            <Link href="/checkout" onClick={closeDrawer}>
              <Button variant="accent" className="w-full">
                Checkout
              </Button>
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
