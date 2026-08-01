"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/lib/constants";
import { openWhatsAppOrder } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="relative border-t border-gold/10 bg-[#060403]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="container-wide section-pad !py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-display text-2xl text-cream">
              Niman <span className="text-gold">Desi Kitchen</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              {BRAND.tagline}. Premium quality chicken & mutton curry, cloud
              kitchen with delivery available.
            </p>
          </div>

          <div>
            <p className="mb-4 text-xs tracking-[0.25em] text-gold uppercase">
              Explore
            </p>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cream/70 transition hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs tracking-[0.25em] text-gold uppercase">
              Locations
            </p>
            <ul className="space-y-3">
              {BRAND.locations.map((loc) => (
                <li key={loc.label} className="text-sm text-muted">
                  <span className="block text-cream/90">{loc.label}</span>
                  {loc.address}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs tracking-[0.25em] text-gold uppercase">
              Order
            </p>
            <p className="text-sm text-muted">
              {BRAND.contactName} · Phone / WhatsApp
            </p>
            <a
              href={`tel:+91${BRAND.phone}`}
              className="mt-1 block font-display text-xl text-cream transition hover:text-gold"
            >
              {BRAND.phoneDisplay}
            </a>
            <p className="mt-3 text-xs text-muted">
              Cloud Kitchen: {BRAND.cloudKitchenHours}
            </p>
            <p className="text-xs text-muted">
              Niman Cart: {BRAND.cartHours}
            </p>
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => openWhatsAppOrder()}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-medium text-white"
            >
              <MessageCircle className="size-4" />
              WhatsApp Order
            </motion.button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gold/10 pt-8 sm:flex-row">
          <div className="text-center text-xs text-muted sm:text-left">
            <p>
              <a
                href="https://velthrix-lab.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-gold"
              >
                © {new Date().getFullYear()} Velthrix Lab, All rights reserved.
              </a>
            </p>
            <p className="mt-1">FSSAI Lic. No. {BRAND.fssai}</p>
          </div>
          <p className="font-display text-sm italic text-gold/70">
            Thank you for choosing Niman.
          </p>
        </div>
      </div>
    </footer>
  );
}
