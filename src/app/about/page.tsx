import { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "About Us",
  description: "The story behind NOIRE — premium streetwear for the bold.",
};

const stats = [
  { value: "50K+", label: "Customers" },
  { value: "25+", label: "Countries" },
  { value: "400gsm", label: "Fabric Weight" },
  { value: "4.8★", label: "Avg Rating" },
];

const values = [
  {
    title: "Quality Over Quantity",
    description: "We use 400gsm heavyweight cotton, triple-stitched seams, and YKK hardware. Every piece is built to last years, not seasons.",
  },
  {
    title: "Street Culture First",
    description: "NOIRE is rooted in street culture — from skateboarding to hip-hop, graffiti to underground fashion. We design for the culture.",
  },
  {
    title: "Accessible Premium",
    description: "By selling direct-to-consumer, we deliver luxury-level quality at honest prices. No middlemen, no markups.",
  },
  {
    title: "Sustainability Matters",
    description: "Organic cotton where possible, eco-friendly packaging, and ethical manufacturing. We're committed to doing better.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "About Us" }]} />
      <Container className="pb-20">
        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <p className="text-accent text-xs font-bold tracking-[0.3em] uppercase mb-4">Our Story</p>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold uppercase tracking-tight mb-6">
              Born on the
              <br />
              <span className="text-accent">streets</span>
            </h1>
            <p className="text-neutral-400 leading-relaxed mb-4">
              NOIRE was founded in 2022 in Los Angeles with a single mission: create the highest quality streetwear without the luxury markup. We saw a gap — brands either charged $300+ for quality basics or sold thin, poorly-made alternatives.
            </p>
            <p className="text-neutral-400 leading-relaxed">
              We started with one product: the heavyweight blank hoodie. Made from 420gsm cotton with triple-stitched seams, it sold out in 48 hours. That confirmed what we already knew — people want quality, not logos. Today, NOIRE offers a full range of streetwear essentials, all built with the same no-compromise approach.
            </p>
          </div>
          <div className="relative aspect-[4/5] bg-neutral-900 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=800&q=80"
              alt="NOIRE brand story"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-surface border border-border p-6 text-center"
            >
              <p className="font-heading text-3xl sm:text-4xl font-bold text-accent mb-1">
                {stat.value}
              </p>
              <p className="text-xs text-neutral-500 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Values */}
        <SectionHeading title="Our Values" subtitle="What drives everything we do." />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {values.map((v) => (
            <div key={v.title} className="bg-surface border border-border p-6">
              <h3 className="font-heading text-lg font-bold uppercase mb-3">{v.title}</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">{v.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
