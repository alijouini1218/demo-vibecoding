"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Send } from "lucide-react";

export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="py-20 bg-surface border-y border-border">
      <Container className="text-center max-w-2xl">
        <p className="text-accent text-xs font-bold tracking-[0.3em] uppercase mb-3">Stay in the loop</p>
        <h2 className="font-heading text-3xl sm:text-4xl font-bold uppercase tracking-tighter mb-3">
          Join the Crew
        </h2>
        <p className="text-neutral-400 text-sm mb-8">
          Get early access to new drops, exclusive discounts, and street culture updates. No spam, ever.
        </p>
        {submitted ? (
          <div className="bg-accent/10 border border-accent/30 py-4 px-6 inline-block">
            <p className="text-accent font-bold text-sm">You&apos;re in. Welcome to NOIRE.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 bg-background border border-border px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-accent transition"
            />
            <Button variant="accent" type="submit" className="gap-2">
              Subscribe <Send className="h-4 w-4" />
            </Button>
          </form>
        )}
      </Container>
    </section>
  );
}
