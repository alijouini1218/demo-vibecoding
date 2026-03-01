import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description: "NOIRE shipping rates, delivery times, and international shipping information.",
};

export default function ShippingPolicyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Shipping Policy" }]} />
      <Container className="pb-20 max-w-3xl">
        <h1 className="font-heading text-3xl sm:text-4xl font-bold uppercase tracking-tight mb-8">
          Shipping Policy
        </h1>

        <div className="prose-invert space-y-8">
          <section>
            <h2 className="font-heading text-xl font-bold uppercase mb-4">Domestic Shipping (US)</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-border">
                <thead>
                  <tr className="bg-surface">
                    <th className="text-left p-3 border-b border-border font-medium">Method</th>
                    <th className="text-left p-3 border-b border-border font-medium">Delivery Time</th>
                    <th className="text-left p-3 border-b border-border font-medium">Cost</th>
                  </tr>
                </thead>
                <tbody className="text-neutral-400">
                  <tr className="border-b border-border">
                    <td className="p-3">Standard Shipping</td>
                    <td className="p-3">5-7 business days</td>
                    <td className="p-3">$5.99 (Free on orders $75+)</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-3">Express Shipping</td>
                    <td className="p-3">2-3 business days</td>
                    <td className="p-3">$12.99</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold uppercase mb-4">International Shipping</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-border">
                <thead>
                  <tr className="bg-surface">
                    <th className="text-left p-3 border-b border-border font-medium">Region</th>
                    <th className="text-left p-3 border-b border-border font-medium">Delivery Time</th>
                    <th className="text-left p-3 border-b border-border font-medium">Cost</th>
                  </tr>
                </thead>
                <tbody className="text-neutral-400">
                  <tr className="border-b border-border">
                    <td className="p-3">Canada</td>
                    <td className="p-3">7-10 business days</td>
                    <td className="p-3">$14.99</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-3">United Kingdom</td>
                    <td className="p-3">7-14 business days</td>
                    <td className="p-3">$19.99</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-3">European Union</td>
                    <td className="p-3">10-14 business days</td>
                    <td className="p-3">$19.99</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-neutral-500 mt-4">
              International orders may be subject to import duties and taxes, which are the responsibility of the buyer. NOIRE is not responsible for delays caused by customs processing.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold uppercase mb-4">Order Processing</h2>
            <ul className="list-disc pl-5 text-sm text-neutral-400 space-y-2">
              <li>Orders are processed within 1-2 business days.</li>
              <li>Orders placed after 2PM PST will be processed the following business day.</li>
              <li>You will receive a tracking number via email once your order ships.</li>
              <li>We do not ship on weekends or US federal holidays.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold uppercase mb-4">Lost or Damaged Packages</h2>
            <p className="text-sm text-neutral-400 leading-relaxed">
              If your package appears lost or arrives damaged, contact us at support@noire.com within 48 hours of the expected delivery date. We will work with the carrier to locate or replace your order at no additional cost.
            </p>
          </section>
        </div>
      </Container>
    </>
  );
}
