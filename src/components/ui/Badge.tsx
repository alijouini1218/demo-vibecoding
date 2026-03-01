import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "sale" | "new" | "accent";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest",
        variant === "default" && "bg-neutral-800 text-neutral-300",
        variant === "sale" && "bg-red-600 text-white",
        variant === "new" && "bg-accent text-black",
        variant === "accent" && "bg-accent text-black",
        className
      )}
    >
      {children}
    </span>
  );
}
