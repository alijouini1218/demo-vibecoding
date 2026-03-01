"use client";

import { useMemo } from "react";
import Link from "next/link";
import { CheckCircle, Package, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { generateOrderNumber } from "@/lib/utils";

export default function OrderConfirmationPage() {
  const orderNumber = useMemo(() => generateOrderNumber(), []);

  return (
    <Container className="py-20">
      <div className="max-w-lg mx-auto text-center">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <CheckCircle className="h-20 w-20 text-accent animate-fade-in" strokeWidth={1.5} />
          </div>
        </div>

        <h1 className="font-heading text-3xl sm:text-4xl font-bold uppercase tracking-tight mb-3 animate-fade-in">
          Order Confirmed
        </h1>
        <p className="text-neutral-400 mb-8 animate-fade-in">
          Thank you for your order. We&apos;ll send you a confirmation email with tracking details shortly.
        </p>

        <div className="bg-surface border border-border p-6 mb-8 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Package className="h-5 w-5 text-accent" />
            <span className="text-sm text-neutral-400">Order Number</span>
          </div>
          <p className="font-heading text-2xl font-bold tracking-wider">{orderNumber}</p>
        </div>

        <div className="space-y-3 mb-8 text-sm text-neutral-400 animate-fade-in">
          <p>Estimated delivery: 5-7 business days</p>
          <p>A confirmation email will be sent to your inbox</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
          <Link href="/shop">
            <Button variant="accent" size="lg" className="gap-2">
              Continue Shopping <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" size="lg">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </Container>
  );
}
