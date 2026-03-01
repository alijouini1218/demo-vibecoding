"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X, ChevronDown, Search } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { mainNavLinks } from "@/data/navigation";
import { SITE_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState<string | null>(null);
  const { state, toggleDrawer } = useCart();

  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-neutral-400 hover:text-white transition"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          {/* Logo */}
          <Link href="/" className="font-heading text-2xl sm:text-3xl font-bold tracking-tighter">
            {SITE_NAME}
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {mainNavLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.children && setMegaMenuOpen(link.label)}
                onMouseLeave={() => setMegaMenuOpen(null)}
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-1 text-sm font-medium uppercase tracking-wide text-neutral-300 hover:text-white transition"
                >
                  {link.label}
                  {link.children && <ChevronDown className="h-3.5 w-3.5" />}
                </Link>

                {/* Mega menu dropdown */}
                {link.children && megaMenuOpen === link.label && (
                  <div className="absolute top-full left-0 pt-2">
                    <div className="bg-surface-elevated border border-border shadow-xl min-w-[220px] py-2">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-5 py-2.5 text-sm text-neutral-300 hover:text-white hover:bg-neutral-800 transition"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            <Link
              href="/shop"
              className="hidden sm:block text-neutral-400 hover:text-white transition"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </Link>
            <button
              onClick={toggleDrawer}
              className="relative text-neutral-400 hover:text-white transition"
              aria-label="Cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center bg-accent text-black text-[10px] font-bold rounded-full">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "lg:hidden overflow-hidden transition-all duration-300 border-t border-border",
          mobileOpen ? "max-h-[500px]" : "max-h-0 border-t-0"
        )}
      >
        <div className="px-4 py-4 space-y-1 bg-surface">
          {mainNavLinks.map((link) => (
            <div key={link.label}>
              <Link
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-sm font-medium uppercase tracking-wide text-neutral-300 hover:text-white"
              >
                {link.label}
              </Link>
              {link.children && (
                <div className="pl-4 space-y-1">
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 text-xs text-neutral-500 hover:text-white"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}
