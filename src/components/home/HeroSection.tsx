"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative h-[100vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=1920&q=80"
        alt="NOIRE streetwear"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <p className="text-accent text-xs sm:text-sm font-bold tracking-[0.3em] uppercase mb-4 animate-fade-in">
          New Season Drop
        </p>
        <h1 className="font-heading text-5xl sm:text-7xl lg:text-8xl font-bold uppercase tracking-tighter leading-[0.9] mb-6 animate-fade-in">
          Built for
          <br />
          <span className="text-accent">the streets</span>
        </h1>
        <p className="text-neutral-400 text-base sm:text-lg max-w-xl mx-auto mb-8 animate-fade-in">
          Premium heavyweight streetwear. Oversized fits, dark palettes, no compromises.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
          <Link href="/shop">
            <Button variant="accent" size="lg" className="gap-2">
              Shop Now <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/shop?filter=new">
            <Button variant="outline" size="lg">
              New Arrivals
            </Button>
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-neutral-500" />
      </div>
    </section>
  );
}
