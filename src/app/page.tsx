import { HeroSection } from "@/components/home/HeroSection";
import { BrandValues } from "@/components/home/BrandValues";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { TrendingProducts } from "@/components/home/TrendingProducts";
import { PromoBanner } from "@/components/home/PromoBanner";
import { Testimonials } from "@/components/home/Testimonials";
import { InstagramFeed } from "@/components/home/InstagramFeed";
import { NewsletterSignup } from "@/components/home/NewsletterSignup";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandValues />
      <FeaturedCollections />
      <TrendingProducts />
      <PromoBanner />
      <Testimonials />
      <InstagramFeed />
      <NewsletterSignup />
    </>
  );
}
