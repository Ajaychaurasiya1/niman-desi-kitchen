"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, User, BadgeCheck } from "lucide-react";
import { BRAND } from "@/lib/constants";
import { SectionHeading } from "@/components/SectionHeading";
import { OrderButton } from "@/components/OrderButton";

export function ContactSection() {
  return (
    <section id="contact" className="section-pad relative">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 bg-brown/40 blur-[100px]"
      />
      <div className="container-narrow relative">
        <SectionHeading
          eyebrow="Contact"
          title="Ready to Order?"
          subtitle="Call or WhatsApp Ravi, delivery available from our Noida kitchens."
        />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="glass-strong rounded-3xl p-8 sm:p-12"
        >
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="text-center sm:text-left">
              <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full border border-gold/25 bg-gold/10 text-gold sm:mx-0">
                <User className="size-5" />
              </div>
              <p className="text-xs tracking-[0.2em] text-gold uppercase">
                Contact
              </p>
              <p className="mt-2 font-display text-2xl text-cream">
                {BRAND.contactName}
              </p>
            </div>

            <div className="text-center sm:text-left">
              <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full border border-gold/25 bg-gold/10 text-gold sm:mx-0">
                <Phone className="size-5" />
              </div>
              <p className="text-xs tracking-[0.2em] text-gold uppercase">
                Phone / WhatsApp
              </p>
              <a
                href={`tel:+91${BRAND.phone}`}
                className="mt-2 block font-display text-2xl text-cream transition hover:text-gold"
              >
                {BRAND.phoneDisplay}
              </a>
            </div>

            <div className="text-center sm:text-left sm:col-span-2 lg:col-span-1">
              <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full border border-gold/25 bg-gold/10 text-gold sm:mx-0">
                <MessageCircle className="size-5" />
              </div>
              <p className="text-xs tracking-[0.2em] text-gold uppercase">
                Delivery
              </p>
              <p className="mt-2 font-display text-2xl text-cream">Available</p>
              <p className="mt-1 text-sm text-muted">{BRAND.deliveryRate}</p>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {BRAND.locations.map((loc) => (
              <div
                key={loc.label}
                className="rounded-2xl border border-gold/15 bg-brown-deep/40 p-5"
              >
                <div className="mb-2 flex items-center gap-2 text-gold">
                  <MapPin className="size-4" />
                  <p className="text-xs tracking-[0.2em] uppercase">
                    {loc.label}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-cream/90">
                  {loc.address}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-center text-sm text-muted sm:justify-start">
            <BadgeCheck className="size-4 text-gold" />
            <span>
              FSSAI Lic. No.{" "}
              <span className="text-cream/80">{BRAND.fssai}</span>
            </span>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <OrderButton label="WhatsApp Order" size="lg" showIcon />
            <OrderButton label="Order Now" variant="outline" size="lg" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
