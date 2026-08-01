"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, ChevronRight } from "lucide-react";
import type { MenuItem } from "@/lib/constants";
import { openWhatsAppOrder } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type MenuCardProps = {
  item: MenuItem;
  index?: number;
  onSelect?: (item: MenuItem) => void;
};

export function MenuCard({ item, index = 0, onSelect }: MenuCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className={cn(
        "group glass overflow-hidden rounded-2xl transition-shadow duration-500",
        "hover:border-gold/35 hover:shadow-[0_20px_50px_rgba(0,0,0,0.45),0_0_40px_rgba(212,175,55,0.08)]",
        onSelect && "cursor-pointer"
      )}
    >
      <button
        type="button"
        onClick={() => onSelect?.(item)}
        className="w-full text-left"
        aria-label={`View details for ${item.name}`}
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0705] via-[#0a0705]/40 to-transparent" />
          <span className="absolute top-3 left-3 rounded-full border border-gold/30 bg-brown-deep/70 px-2.5 py-1 text-[10px] tracking-[0.2em] text-gold uppercase backdrop-blur-md sm:top-4 sm:left-4 sm:px-3">
            {item.category}
          </span>
          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full border border-gold/25 bg-brown-deep/75 px-2.5 py-1 text-[10px] tracking-wide text-cream/90 backdrop-blur-md sm:right-4 sm:bottom-4 sm:text-xs">
            View details
            <ChevronRight className="size-3.5" />
          </span>
        </div>

        <div className="space-y-1 px-4 pt-4 sm:px-5 sm:pt-5">
          <h3 className="font-display text-xl text-cream sm:text-2xl">
            {item.name}
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-muted">
            {item.description}
          </p>
        </div>
      </button>

      <div className="space-y-2.5 p-4 pt-3 sm:p-5 sm:pt-4">
        {item.variants.map((variant) => (
          <div
            key={`${item.id}-${variant.label}`}
            className="flex flex-col gap-2.5 rounded-xl border border-gold/10 bg-brown-deep/40 px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-3.5"
          >
            <button
              type="button"
              onClick={() => onSelect?.(item)}
              className="min-w-0 flex-1 text-left"
            >
              <p className="text-sm font-medium text-cream">
                {variant.label}
                <span className="ml-2 text-xs text-muted">{variant.weight}</span>
              </p>
              <p className="text-xs text-muted/80">{variant.detail}</p>
            </button>
            <div className="flex items-center justify-between gap-2 sm:justify-end">
              <span className="font-display text-lg text-gold sm:text-xl">
                ₹{variant.price}
              </span>
              <Button
                size="sm"
                variant="outline"
                className="shrink-0 border-gold/30 px-3"
                onClick={(e) => {
                  e.stopPropagation();
                  openWhatsAppOrder(
                    `${item.name}, ${variant.label} (${variant.weight})`,
                    "1"
                  );
                }}
              >
                <MessageCircle className="size-3.5" />
                Add
              </Button>
            </div>
          </div>
        ))}
      </div>
    </motion.article>
  );
}
