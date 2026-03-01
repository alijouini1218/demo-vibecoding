"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Accordion } from "@/components/ui/Accordion";
import { faqItems, faqCategories } from "@/data/faq";
import { cn } from "@/lib/utils";

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState(faqCategories[0]);
  const [search, setSearch] = useState("");

  const filteredItems = useMemo(() => {
    let items = faqItems.filter((item) => item.category === activeCategory);
    if (search) {
      const q = search.toLowerCase();
      items = faqItems.filter(
        (item) =>
          item.question.toLowerCase().includes(q) ||
          item.answer.toLowerCase().includes(q)
      );
    }
    return items.map((item) => ({
      id: item.id,
      title: item.question,
      content: item.answer,
    }));
  }, [activeCategory, search]);

  return (
    <>
      <Breadcrumbs items={[{ label: "FAQ" }]} />
      <Container className="pb-20 max-w-3xl">
        <h1 className="font-heading text-3xl sm:text-4xl font-bold uppercase tracking-tight mb-2">
          Frequently Asked Questions
        </h1>
        <p className="text-neutral-500 text-sm mb-8">
          Everything you need to know about NOIRE.
        </p>

        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions..."
            className="w-full bg-surface border border-border pl-10 pr-4 py-3 text-sm placeholder:text-neutral-600 focus:outline-none focus:border-accent"
          />
        </div>

        {/* Category tabs */}
        {!search && (
          <div className="flex gap-2 overflow-x-auto mb-8 pb-2">
            {faqCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-4 py-2 text-xs font-bold uppercase tracking-wide whitespace-nowrap border transition",
                  activeCategory === cat
                    ? "border-accent text-accent bg-accent/10"
                    : "border-border text-neutral-500 hover:text-white hover:border-neutral-500"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <Accordion items={filteredItems} />

        {filteredItems.length === 0 && (
          <p className="text-neutral-500 text-sm text-center py-10">
            No results found. Try a different search term.
          </p>
        )}
      </Container>
    </>
  );
}
