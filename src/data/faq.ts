import { FAQItem } from "@/types";

export const faqItems: FAQItem[] = [
  // Ordering
  { id: "faq1", question: "How do I place an order?", answer: "Browse our collection, select your size and color, and add items to your cart. When you're ready, proceed to checkout, enter your shipping details, and complete your purchase. You'll receive an order confirmation email right away.", category: "Ordering" },
  { id: "faq2", question: "Can I modify or cancel my order?", answer: "We process orders quickly! You can modify or cancel within 1 hour of placing your order by contacting support@noire.com. After that window, we may have already started processing your shipment.", category: "Ordering" },
  { id: "faq3", question: "What payment methods do you accept?", answer: "We accept all major credit cards (Visa, Mastercard, Amex), PayPal, Apple Pay, and Google Pay. All transactions are secured with 256-bit SSL encryption.", category: "Ordering" },
  { id: "faq4", question: "Do you offer gift cards?", answer: "Yes! Digital gift cards are available in $25, $50, $100, and $200 denominations. They're delivered instantly via email and never expire.", category: "Ordering" },

  // Shipping
  { id: "faq5", question: "How long does shipping take?", answer: "Standard shipping takes 5-7 business days. Express shipping takes 2-3 business days. Orders over $75 qualify for free standard shipping.", category: "Shipping" },
  { id: "faq6", question: "Do you ship internationally?", answer: "Currently, we ship to the US, Canada, UK, and EU countries. International orders typically take 7-14 business days. Import duties and taxes may apply and are the responsibility of the buyer.", category: "Shipping" },
  { id: "faq7", question: "How can I track my order?", answer: "Once your order ships, you'll receive a tracking number via email. You can track your package through our shipping partners USPS, UPS, or FedEx.", category: "Shipping" },
  { id: "faq8", question: "What if my package is lost or damaged?", answer: "Contact us immediately at support@noire.com with your order number. We'll work with the carrier to locate your package or send a replacement at no additional cost.", category: "Shipping" },

  // Returns
  { id: "faq9", question: "What is your return policy?", answer: "We offer a 30-day return policy on all unworn, unwashed items with original tags attached. Items must be in their original condition. Sale items are final sale.", category: "Returns" },
  { id: "faq10", question: "How do I start a return?", answer: "Email support@noire.com with your order number and reason for return. We'll send you a prepaid shipping label within 24 hours. Pack the items securely and drop off at any authorized shipping location.", category: "Returns" },
  { id: "faq11", question: "How long do refunds take?", answer: "Once we receive your return, please allow 3-5 business days for inspection and 5-10 business days for the refund to appear on your statement. Refunds are processed to the original payment method.", category: "Returns" },
  { id: "faq12", question: "Can I exchange for a different size?", answer: "Yes! Email us to request an exchange. We'll send you a return label and ship the new size once we receive your original item. Exchanges are subject to availability.", category: "Returns" },

  // Sizing
  { id: "faq13", question: "How do your sizes run?", answer: "Our pieces are designed with an oversized/relaxed fit in mind. We recommend going TTS (true to size) for the intended oversized look, or sizing down one for a more fitted silhouette. Check individual product pages for specific measurements.", category: "Sizing" },
  { id: "faq14", question: "Where can I find your size chart?", answer: "Each product page includes a detailed size guide with measurements in both inches and centimeters. Click the 'Size Guide' tab on any product page for specifics.", category: "Sizing" },

  // General
  { id: "faq15", question: "Is NOIRE sustainable?", answer: "We're committed to reducing our impact. We use organic cotton where possible, eco-friendly packaging, and partner with ethical manufacturers. Our heavyweight fabrics are designed to last years, not seasons.", category: "General" },
  { id: "faq16", question: "Do you have physical stores?", answer: "NOIRE is exclusively online. This allows us to offer premium quality at accessible prices by cutting out the middleman. We occasionally do pop-up events in major cities — follow our Instagram for announcements.", category: "General" },
  { id: "faq17", question: "How do I care for my NOIRE pieces?", answer: "We recommend cold wash, inside out, on a gentle cycle. Hang dry or tumble dry on low. Avoid bleach and ironing directly on prints. Proper care ensures your pieces last for years.", category: "General" },
  { id: "faq18", question: "Do you restock sold-out items?", answer: "We restock popular items regularly. Sign up for restock notifications on the product page to be the first to know. Limited edition drops are typically one-time only.", category: "General" },
];

export const faqCategories = ["Ordering", "Shipping", "Returns", "Sizing", "General"];

export function getFAQByCategory(category: string): FAQItem[] {
  return faqItems.filter((item) => item.category === category);
}
