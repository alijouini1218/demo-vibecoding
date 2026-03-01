"use client";

import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-semibold tracking-wide uppercase transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
          variant === "primary" && "bg-white text-black hover:bg-neutral-200 active:bg-neutral-300",
          variant === "secondary" && "bg-neutral-800 text-white hover:bg-neutral-700",
          variant === "outline" && "border border-neutral-600 text-white hover:bg-neutral-800",
          variant === "ghost" && "text-neutral-400 hover:text-white hover:bg-neutral-800",
          variant === "accent" && "bg-accent text-black hover:bg-accent-muted font-bold",
          size === "sm" && "px-4 py-2 text-xs",
          size === "md" && "px-6 py-3 text-sm",
          size === "lg" && "px-8 py-4 text-base",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
