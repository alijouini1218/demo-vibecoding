import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function PromoBanner() {
  return (
    <section className="relative py-20 bg-surface overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 font-heading text-[200px] font-black uppercase leading-none text-white whitespace-nowrap overflow-hidden">
          NOIRE NOIRE NOIRE NOIRE NOIRE NOIRE NOIRE NOIRE
        </div>
      </div>
      <Container className="relative z-10 text-center">
        <p className="text-accent text-xs font-bold tracking-[0.3em] uppercase mb-4">
          Limited Time
        </p>
        <h2 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tighter mb-4">
          New Drop
          <br />
          <span className="text-accent">Season 4</span>
        </h2>
        <p className="text-neutral-400 max-w-lg mx-auto mb-8">
          Our latest collection just hit. Heavyweight essentials, bold graphics, and limited colorways — available now.
        </p>
        <Link href="/shop?filter=new">
          <Button variant="accent" size="lg">
            Shop the Drop
          </Button>
        </Link>
      </Container>
    </section>
  );
}
