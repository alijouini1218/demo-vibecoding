"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { CartItemRow } from "@/components/cart/CartItem";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING, EXPRESS_SHIPPING } from "@/lib/constants";
import { Lock } from "lucide-react";

export default function CheckoutPage() {
  const { state, subtotal, discount, total, clearCart } = useCart();
  const router = useRouter();

  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const shippingCost =
    subtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : shippingMethod === "express"
        ? EXPRESS_SHIPPING
        : STANDARD_SHIPPING;

  const finalTotal = total + shippingCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      clearCart();
      router.push("/order-confirmation");
    }, 1500);
  };

  if (state.items.length === 0) {
    router.push("/cart");
    return null;
  }

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Cart", href: "/cart" },
          { label: "Checkout" },
        ]}
      />
      <Container className="pb-20">
        <h1 className="font-heading text-3xl sm:text-4xl font-bold uppercase tracking-tight mb-8">
          Checkout
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Shipping Address */}
              <div className="bg-surface border border-border p-6">
                <h2 className="font-heading text-lg font-bold uppercase mb-6">Shipping Address</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-neutral-500 uppercase tracking-wide block mb-1.5">
                      First Name *
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-neutral-500 uppercase tracking-wide block mb-1.5">
                      Last Name *
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs text-neutral-500 uppercase tracking-wide block mb-1.5">
                      Email *
                    </label>
                    <input
                      required
                      type="email"
                      className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs text-neutral-500 uppercase tracking-wide block mb-1.5">
                      Address *
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-neutral-500 uppercase tracking-wide block mb-1.5">
                      City *
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-neutral-500 uppercase tracking-wide block mb-1.5">
                      State *
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-neutral-500 uppercase tracking-wide block mb-1.5">
                      ZIP Code *
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-neutral-500 uppercase tracking-wide block mb-1.5">
                      Phone
                    </label>
                    <input
                      type="tel"
                      className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Method */}
              <div className="bg-surface border border-border p-6">
                <h2 className="font-heading text-lg font-bold uppercase mb-6">Shipping Method</h2>
                <div className="space-y-3">
                  <label className="flex items-center justify-between p-4 border border-border cursor-pointer hover:border-neutral-500 transition has-[:checked]:border-accent">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingMethod === "standard"}
                        onChange={() => setShippingMethod("standard")}
                        className="h-4 w-4 accent-accent"
                      />
                      <div>
                        <p className="text-sm font-medium">Standard Shipping</p>
                        <p className="text-xs text-neutral-500">5-7 business days</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium">
                      {subtotal >= FREE_SHIPPING_THRESHOLD ? "Free" : formatPrice(STANDARD_SHIPPING)}
                    </span>
                  </label>
                  <label className="flex items-center justify-between p-4 border border-border cursor-pointer hover:border-neutral-500 transition has-[:checked]:border-accent">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingMethod === "express"}
                        onChange={() => setShippingMethod("express")}
                        className="h-4 w-4 accent-accent"
                      />
                      <div>
                        <p className="text-sm font-medium">Express Shipping</p>
                        <p className="text-xs text-neutral-500">2-3 business days</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium">{formatPrice(EXPRESS_SHIPPING)}</span>
                  </label>
                </div>
              </div>

              {/* Payment (Mock) */}
              <div className="bg-surface border border-border p-6">
                <h2 className="font-heading text-lg font-bold uppercase mb-6">Payment</h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-neutral-500 uppercase tracking-wide block mb-1.5">
                      Card Number *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="4242 4242 4242 4242"
                      className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-neutral-500 uppercase tracking-wide block mb-1.5">
                        Expiry *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="MM/YY"
                        className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-neutral-500 uppercase tracking-wide block mb-1.5">
                        CVC *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="123"
                        className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-accent"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-neutral-600 flex items-center gap-1.5">
                    <Lock className="h-3 w-3" />
                    This is a demo — no real payment is processed
                  </p>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-surface border border-border p-6 sticky top-24">
                <h2 className="font-heading text-lg font-bold uppercase mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  {state.items.map((item) => (
                    <CartItemRow
                      key={`${item.productId}-${item.size}-${item.color}`}
                      item={item}
                      compact
                    />
                  ))}
                </div>

                <div className="space-y-3 text-sm border-t border-border pt-4">
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-accent">
                      <span>Discount</span>
                      <span>-{formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Shipping</span>
                    <span>{shippingCost === 0 ? "Free" : formatPrice(shippingCost)}</span>
                  </div>
                  <div className="border-t border-border pt-3 flex justify-between font-bold text-base">
                    <span>Total</span>
                    <span>{formatPrice(finalTotal)}</span>
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="accent"
                  className="w-full mt-6 gap-2"
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Processing..." : `Place Order — ${formatPrice(finalTotal)}`}
                </Button>
              </div>
            </div>
          </div>
        </form>
      </Container>
    </>
  );
}
