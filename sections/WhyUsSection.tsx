"use client";

import { motion } from "framer-motion";
import {
  Flame,
  Leaf,
  Droplets,
  Home,
  ShieldCheck,
  FlameKindling,
  type LucideIcon,
} from "lucide-react";
import { WHY_US } from "@/lib/constants";
import { SectionHeading } from "@/components/SectionHeading";

const iconMap: Record<string, LucideIcon> = {
  Flame,
  Leaf,
  Droplets,
  Home,
  ShieldCheck,
  FlameKindling,
};

export function WhyUsSection() {
  return (
    <section id="why-us" className="section-pad relative">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Built on Trust. Driven by Taste."
          subtitle="Every pot reflects our promise, deshi cooking, organic mustard oil, and flavours that feel like home."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_US.map((item, i) => {
            const Icon = iconMap[item.icon] ?? Flame;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{ y: -4 }}
                className="glass group rounded-2xl p-6 transition-shadow duration-500 hover:border-gold/30 hover:shadow-[0_0_40px_rgba(212,175,55,0.08)]"
              >
                <div className="mb-5 flex size-12 items-center justify-center rounded-xl border border-gold/20 bg-gold/10 text-gold transition group-hover:bg-gold/20">
                  <Icon className="size-5" />
                </div>
                <h3 className="font-display text-xl text-cream">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
