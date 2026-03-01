"use client";

import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  quantity: number;
  onChange: (quantity: number) => void;
}

export function QuantitySelector({ quantity, onChange }: QuantitySelectorProps) {
  return (
    <div>
      <span className="text-sm font-medium uppercase tracking-wide block mb-3">Quantity</span>
      <div className="inline-flex items-center border border-border">
        <button
          onClick={() => onChange(Math.max(1, quantity - 1))}
          disabled={quantity <= 1}
          className="p-3 text-neutral-400 hover:text-white transition disabled:opacity-30"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="px-4 text-sm font-medium min-w-[48px] text-center">{quantity}</span>
        <button
          onClick={() => onChange(quantity + 1)}
          className="p-3 text-neutral-400 hover:text-white transition"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
