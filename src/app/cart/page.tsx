"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, Tag, ShoppingBag, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ui/Toast";
import { formatPrice } from "@/lib/utils";
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING } from "@/lib/constants";

export default function CartPage() {
  const {
    state,
    removeItem,
    updateQuantity,
    applyPromo,
    removePromo,
    subtotal,
    discount,
    total,
  } = useCart();
  const { addToast } = useToast();
  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState(false);

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
  const finalTotal = total + shipping;

  const handleApplyPromo = () => {
    if (applyPromo(promoInput)) {
      addToast("Promo code applied!");
      setPromoError(false);
      setPromoInput("");
    } else {
      setPromoError(true);
    }
  };

  if (state.items.length === 0) {
    return (
      <>
        <Breadcrumbs items={[{ label: "Cart" }]} />
        <Container className="pb-20">
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <ShoppingBag className="h-20 w-20 text-neutral-700 mb-6" />
            <h1 className="font-heading text-3xl font-bold uppercase mb-3">Your Bag is Empty</h1>
            <p className="text-neutral-500 mb-8 max-w-sm">
              Looks like you haven&apos;t added anything to your bag yet. Start shopping to fill it up.
            </p>
            <Link href="/shop">
              <Button variant="accent" size="lg" className="gap-2">
                Start Shopping <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </Container>
      </>
    );
  }

  return (
    <>
      <Breadcrumbs items={[{ label: "Cart" }]} />
      <Container className="pb-20">
        <h1 className="font-heading text-3xl sm:text-4xl font-bold uppercase tracking-tight mb-8">
          Your Bag
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {state.items.map((item) => {
              const price = item.salePrice ?? item.price;
              return (
                <div
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="flex gap-4 sm:gap-6 bg-surface border border-border p-4"
                >
                  <Link href={`/product/${item.slug}`} className="shrink-0">
                    <div className="relative h-28 w-28 sm:h-32 sm:w-32 bg-neutral-900 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="128px"
                      />
                    </div>
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <Link href={`/product/${item.slug}`}>
                        <h3 className="font-medium text-sm sm:text-base hover:text-accent transition">
                          {item.name}
                        </h3>
                      </Link>
                      <p className="text-xs text-neutral-500 mt-1">
                        {item.size} / {item.color}
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-border">
                        <button
                          onClick={() =>
                            updateQuantity(item.productId, item.size, item.color, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                          className="p-2 text-neutral-400 hover:text-white transition disabled:opacity-30"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-3 text-sm font-medium">{item.quantity}</span>
                        <button
                          onClick={() =>
                            updateQuantity(item.productId, item.size, item.color, item.quantity + 1)
                          }
                          className="p-2 text-neutral-400 hover:text-white transition"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-bold">{formatPrice(price * item.quantity)}</span>
                        <button
                          onClick={() => removeItem(item.productId, item.size, item.color)}
                          className="text-neutral-500 hover:text-red-500 transition"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="bg-surface border border-border p-6 sticky top-24">
              <h2 className="font-heading text-lg font-bold uppercase mb-6">Order Summary</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-400">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-accent">
                    <span>Discount ({state.promoCode})</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-neutral-400">Shipping</span>
                  <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-neutral-600">
                    Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for free shipping
                  </p>
                )}
                <div className="border-t border-border pt-3 flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span>{formatPrice(finalTotal)}</span>
                </div>
              </div>

              {/* Promo code */}
              <div className="mt-6">
                {state.promoCode ? (
                  <div className="flex items-center justify-between bg-accent/10 border border-accent/30 px-3 py-2">
                    <div className="flex items-center gap-2">
                      <Tag className="h-4 w-4 text-accent" />
                      <span className="text-sm text-accent font-medium">{state.promoCode}</span>
                    </div>
                    <button
                      onClick={removePromo}
                      className="text-xs text-neutral-400 hover:text-white"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value);
                          setPromoError(false);
                        }}
                        placeholder="Promo code"
                        className="flex-1 bg-background border border-border px-3 py-2 text-sm placeholder:text-neutral-600 focus:outline-none focus:border-accent"
                      />
                      <Button variant="outline" size="sm" onClick={handleApplyPromo}>
                        Apply
                      </Button>
                    </div>
                    {promoError && (
                      <p className="text-red-500 text-xs mt-1">Invalid promo code</p>
                    )}
                  </div>
                )}
              </div>

              <Link href="/checkout" className="block mt-6">
                <Button variant="accent" className="w-full" size="lg">
                  Proceed to Checkout
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
