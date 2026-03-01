"use client";

import { Check } from "lucide-react";
import { ColorVariant } from "@/types";
import { cn } from "@/lib/utils";

interface ColorSelectorProps {
  colors: ColorVariant[];
  selected: string | null;
  onSelect: (color: string) => void;
}

export function ColorSelector({ colors, selected, onSelect }: ColorSelectorProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium uppercase tracking-wide">Color</span>
        {selected && <span className="text-xs text-neutral-500">{selected}</span>}
      </div>
      <div className="flex gap-3">
        {colors.map((color) => (
          <button
            key={color.name}
            onClick={() => onSelect(color.name)}
            title={color.name}
            className={cn(
              "relative h-9 w-9 rounded-full border-2 transition flex items-center justify-center",
              selected === color.name
                ? "border-accent"
                : "border-neutral-700 hover:border-neutral-400"
            )}
          >
            <span
              className="h-6 w-6 rounded-full"
              style={{ backgroundColor: color.hex }}
            />
            {selected === color.name && (
              <Check
                className="absolute h-3.5 w-3.5"
                style={{ color: color.hex === "#0a0a0a" || color.hex === "#111111" || color.hex === "#1a1a1a" || color.hex === "#1c1c1c" || color.hex === "#2a2a2a" ? "#fff" : "#000" }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
