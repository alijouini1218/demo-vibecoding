"use client";

import { cn } from "@/lib/utils";

interface SizeSelectorProps {
  sizes: string[];
  selected: string | null;
  onSelect: (size: string) => void;
}

export function SizeSelector({ sizes, selected, onSelect }: SizeSelectorProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium uppercase tracking-wide">Size</span>
        {selected && <span className="text-xs text-neutral-500">{selected}</span>}
      </div>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => onSelect(size)}
            className={cn(
              "min-w-[44px] px-3 py-2.5 text-xs font-medium uppercase border transition",
              selected === size
                ? "border-accent text-accent bg-accent/10"
                : "border-border text-neutral-400 hover:border-neutral-500 hover:text-white"
            )}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
