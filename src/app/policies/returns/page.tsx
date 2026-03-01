import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = {
  title: "Returns & Exchanges",
  description: "NOIRE return and exchange policy — 30-day hassle-free returns.",
};

const steps = [
  {
    number: "01",
    title: "Contact Us",
    description: "Email support@noire.com with your order number and reason for return. We'll respond within 24 hours.",
  },
  {
    number: "02",
    title: "Receive Label",
    description: "We'll send you a prepaid return shipping label via email. Print it and attach it to your package.",
  },
  {
    number: "03",
    title: "Ship It Back",
    description: "Pack the items securely in the original packaging if possible. Drop off at any authorized carrier location.",
  },
  {
    number: "04",
    title: "Get Refunded",
    description: "Once we receive and inspect your return, your refund will be processed within 3-5 business days.",
  },
];

export default function ReturnsPolicyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Returns & Exchanges" }]} />
      <Container className="pb-20 max-w-3xl">
        <h1 className="font-heading text-3xl sm:text-4xl font-bold uppercase tracking-tight mb-8">
          Returns & Exchanges
        </h1>

        <div className="space-y-8">
          <section>
            <h2 className="font-heading text-xl font-bold uppercase mb-4">Our Policy</h2>
            <p className="text-sm text-neutral-400 leading-relaxed mb-3">
              We offer a 30-day return policy on all regular-priced items. Items must be unworn, unwashed, and have all original tags attached. Sale items are final sale and cannot be returned.
            </p>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Returns are free for US orders. International returns require the customer to cover shipping costs.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold uppercase mb-6">How It Works</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {steps.map((step) => (
                <div key={step.number} className="bg-surface border border-border p-6">
                  <span className="text-accent font-heading text-2xl font-bold">{step.number}</span>
                  <h3 className="font-heading text-base font-bold uppercase mt-2 mb-2">{step.title}</h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold uppercase mb-4">Exchanges</h2>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Want a different size or color? Email us to request an exchange. We&apos;ll send you a return label and ship the new item once we receive your original order. Exchanges are subject to availability.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold uppercase mb-4">Non-Returnable Items</h2>
            <ul className="list-disc pl-5 text-sm text-neutral-400 space-y-2">
              <li>Items marked as &quot;Final Sale&quot;</li>
              <li>Items that have been worn, washed, or altered</li>
              <li>Items without original tags</li>
              <li>Gift cards</li>
              <li>Underwear and socks (for hygiene reasons)</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold uppercase mb-4">Refund Timeline</h2>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Refunds are processed within 3-5 business days of receiving your return. Please allow an additional 5-10 business days for the refund to appear on your statement, depending on your financial institution. Refunds are issued to the original payment method.
            </p>
          </section>
        </div>
      </Container>
    </>
  );
}
