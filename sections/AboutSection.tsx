"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { ABOUT_HIGHLIGHTS, BRAND } from "@/lib/constants";
import { SectionHeading } from "@/components/SectionHeading";

export function AboutSection() {
  return (
    <section id="about" className="section-pad relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-brown/30 to-transparent"
      />
      <div className="container-wide relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Deshi Style Cooked"
            title="Desi Taste. Traditional Cooking. Modern Delivery."
            className="mb-6 lg:mb-8"
          />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base leading-relaxed text-muted sm:text-lg"
          >
            We prepare strictly{" "}
            <span className="text-gold">1 kg per pot</span> using Organic Cold
            Press Mustard Oil from Uttarakhand to deliver healthy food with
            exceptional taste while maintaining the highest standards of
            freshness and quality.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-4 text-base leading-relaxed text-muted sm:text-lg"
          >
            {BRAND.customizeNote}
          </motion.p>
        </div>

        <motion.ul
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="grid gap-3 sm:grid-cols-2"
        >
          {ABOUT_HIGHLIGHTS.map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.07 }}
              className="glass flex items-center gap-3 rounded-xl px-4 py-4"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                <Check className="size-4" strokeWidth={2.5} />
              </span>
              <span className="text-sm font-medium text-cream capitalize">
                {item}
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
