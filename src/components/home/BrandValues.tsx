import { Truck, Shield, RefreshCw, Award } from "lucide-react";
import { Container } from "@/components/ui/Container";

const values = [
  { icon: Truck, label: "Free Shipping", detail: "On orders over $75" },
  { icon: Shield, label: "Secure Payments", detail: "256-bit SSL encrypted" },
  { icon: RefreshCw, label: "30-Day Returns", detail: "Hassle-free returns" },
  { icon: Award, label: "Premium Quality", detail: "Heavy 400gsm fabrics" },
];

export function BrandValues() {
  return (
    <section className="border-y border-border bg-surface py-8">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v) => (
            <div key={v.label} className="flex items-center gap-3">
              <v.icon className="h-8 w-8 text-accent shrink-0" strokeWidth={1.5} />
              <div>
                <p className="text-sm font-bold">{v.label}</p>
                <p className="text-xs text-neutral-500">{v.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
