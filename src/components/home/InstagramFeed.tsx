import Image from "next/image";
import { Instagram } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const instagramImages = [
  "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=400&q=80",
  "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&q=80",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80",
  "https://images.unsplash.com/photo-1544923246-77307dd270b4?w=400&q=80",
  "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=400&q=80",
  "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&q=80",
];

export function InstagramFeed() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          title="@NOIRE"
          subtitle="Follow us on Instagram for daily drops, fits, and street culture."
        />
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {instagramImages.map((img, i) => (
            <a
              key={i}
              href="https://instagram.com/noire"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden bg-neutral-900"
            >
              <Image
                src={img}
                alt={`NOIRE Instagram ${i + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 33vw, 16vw"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300 flex items-center justify-center">
                <Instagram className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
