"use client";

import { motion } from "framer-motion";
import { Clock, Bike, Store } from "lucide-react";
import { BRAND } from "@/lib/constants";
import { SectionHeading } from "@/components/SectionHeading";

export function DeliverySection() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/8 blur-[120px]"
      />
      <div className="container-narrow relative">
        <SectionHeading
          eyebrow="Hours & Delivery"
          title="Hot Food. Right on Time."
          subtitle="Cloud kitchen and Niman Cart timings, delivery available across our Noida service areas."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-strong rounded-2xl p-7 text-center"
          >
            <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold">
              <Clock className="size-6" />
            </div>
            <p className="text-xs tracking-[0.25em] text-gold uppercase">
              Cloud Kitchen
            </p>
            <p className="mt-3 font-display text-2xl text-cream sm:text-3xl">
              {BRAND.cloudKitchenHours}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-strong rounded-2xl p-7 text-center"
          >
            <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold">
              <Store className="size-6" />
            </div>
            <p className="text-xs tracking-[0.25em] text-gold uppercase">
              Niman Cart
            </p>
            <p className="mt-3 font-display text-2xl text-cream sm:text-3xl">
              {BRAND.cartHours}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="glass-strong rounded-2xl p-7 text-center sm:col-span-2 lg:col-span-1"
          >
            <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold">
              <Bike className="size-6" />
            </div>
            <p className="text-xs tracking-[0.25em] text-gold uppercase">
              Delivery Charge
            </p>
            <p className="mt-3 font-display text-2xl text-cream sm:text-3xl">
              {BRAND.deliveryRate}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
