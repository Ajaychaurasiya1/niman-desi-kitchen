"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { REVIEWS } from "@/lib/constants";

export function Testimonials() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {REVIEWS.map((review, i) => (
        <motion.blockquote
          key={review.name}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
          className="glass relative rounded-2xl p-6 sm:p-8"
        >
          <Quote className="absolute top-5 right-5 size-8 text-gold/15" />
          <div className="mb-4 flex gap-1">
            {Array.from({ length: review.rating }).map((_, idx) => (
              <Star
                key={idx}
                className="size-4 fill-gold text-gold"
                aria-hidden
              />
            ))}
          </div>
          <p className="font-display text-xl leading-relaxed text-cream/95 sm:text-2xl">
            &ldquo;{review.text}&rdquo;
          </p>
          <footer className="mt-6 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full border border-gold/30 bg-brown-mid font-display text-sm text-gold">
              {review.name.charAt(0)}
            </div>
            <div>
              <cite className="not-italic text-sm font-medium text-cream">
                {review.name}
              </cite>
              <p className="text-xs text-muted">{review.role}</p>
            </div>
          </footer>
        </motion.blockquote>
      ))}
    </div>
  );
}
