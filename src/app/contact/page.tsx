"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { CONTACT_INFO, SOCIAL_LINKS } from "@/lib/constants";
import { Mail, Phone, MapPin, Clock, Instagram, Twitter } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const { addToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    addToast("Message sent successfully!");
  };

  return (
    <>
      <Breadcrumbs items={[{ label: "Contact" }]} />
      <Container className="pb-20">
        <h1 className="font-heading text-3xl sm:text-4xl font-bold uppercase tracking-tight mb-2">
          Get in Touch
        </h1>
        <p className="text-neutral-500 text-sm mb-10">
          Questions, feedback, or just want to say what&apos;s up? We&apos;re here.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="bg-surface border border-border p-10 text-center">
                <h3 className="font-heading text-xl font-bold uppercase mb-2">Message Sent</h3>
                <p className="text-neutral-400 text-sm mb-4">
                  We&apos;ll get back to you within 24 hours.
                </p>
                <Button variant="outline" onClick={() => setSubmitted(false)}>
                  Send Another
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-surface border border-border p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-neutral-500 uppercase tracking-wide block mb-1.5">
                      Name *
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-neutral-500 uppercase tracking-wide block mb-1.5">
                      Email *
                    </label>
                    <input
                      required
                      type="email"
                      className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-neutral-500 uppercase tracking-wide block mb-1.5">
                    Subject *
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="text-xs text-neutral-500 uppercase tracking-wide block mb-1.5">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={6}
                    className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-accent resize-none"
                  />
                </div>
                <Button variant="accent" type="submit">
                  Send Message
                </Button>
              </form>
            )}
          </div>

          {/* Info Sidebar */}
          <div className="space-y-6">
            <div className="bg-surface border border-border p-6">
              <h3 className="font-heading text-sm font-bold uppercase tracking-widest mb-4">Contact Info</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-accent mt-0.5" />
                  <span className="text-sm text-neutral-400">{CONTACT_INFO.email}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-accent mt-0.5" />
                  <span className="text-sm text-neutral-400">{CONTACT_INFO.phone}</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-accent mt-0.5" />
                  <span className="text-sm text-neutral-400">{CONTACT_INFO.address}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-accent mt-0.5" />
                  <span className="text-sm text-neutral-400">{CONTACT_INFO.hours}</span>
                </div>
              </div>
            </div>
            <div className="bg-surface border border-border p-6">
              <h3 className="font-heading text-sm font-bold uppercase tracking-widest mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-accent transition">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-accent transition">
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
