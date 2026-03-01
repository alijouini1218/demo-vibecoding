"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { ANNOUNCEMENT_TEXT } from "@/lib/constants";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative bg-accent text-black text-center text-[11px] sm:text-xs font-bold tracking-widest uppercase py-2.5 px-8">
      <span>{ANNOUNCEMENT_TEXT}</span>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 hover:opacity-70 transition"
        aria-label="Close announcement"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
