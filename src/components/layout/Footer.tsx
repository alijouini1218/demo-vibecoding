import Link from "next/link";
import { Instagram, Twitter } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SITE_NAME, SOCIAL_LINKS, CONTACT_INFO } from "@/lib/constants";
import { footerLinks } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border mt-20">
      <Container className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-bold tracking-tighter mb-4">{SITE_NAME}</h3>
            <p className="text-neutral-500 text-sm leading-relaxed mb-6">
              Premium streetwear for the bold. Designed in LA, worn worldwide.
            </p>
            <div className="flex gap-4">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 hover:text-accent transition"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={SOCIAL_LINKS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 hover:text-accent transition"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Shop links */}
          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-widest mb-4">Shop</h4>
            <ul className="space-y-2.5">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-neutral-500 hover:text-white transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-widest mb-4">Company</h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-neutral-500 hover:text-white transition">
                    {link.label}
                  </Link>
                </li>
              ))}
              {footerLinks.policies.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-neutral-500 hover:text-white transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-widest mb-4">Contact</h4>
            <ul className="space-y-2.5 text-sm text-neutral-500">
              <li>{CONTACT_INFO.email}</li>
              <li>{CONTACT_INFO.phone}</li>
              <li>{CONTACT_INFO.address}</li>
              <li>{CONTACT_INFO.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-600">
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-neutral-600">
            <Link href="/policies/shipping" className="hover:text-white transition">Shipping</Link>
            <Link href="/policies/returns" className="hover:text-white transition">Returns</Link>
            <Link href="/faq" className="hover:text-white transition">FAQ</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
