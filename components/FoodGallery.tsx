"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { GALLERY_IMAGES, MENU_ITEMS, type MenuItem } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { DishDetailModal } from "@/components/DishDetailModal";

export function FoodGallery() {
  const [selected, setSelected] = useState<MenuItem | null>(null);
  const [open, setOpen] = useState(false);

  const openDish = (dishId?: string) => {
    if (!dishId) return;
    const item = MENU_ITEMS.find((m) => m.id === dishId) ?? null;
    if (!item) return;
    setSelected(item);
    setOpen(true);
  };

  return (
    <>
      <div className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 md:auto-rows-[220px] md:grid-cols-4">
        {GALLERY_IMAGES.map((image, i) => {
          const clickable = "dishId" in image && Boolean(image.dishId);
          return (
            <motion.figure
              key={`${image.src}-${image.alt}-${i}`}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: Math.min(i * 0.04, 0.4) }}
              className={cn(
                "group relative overflow-hidden rounded-2xl border border-gold/15",
                image.span,
                clickable && "cursor-pointer"
              )}
              onClick={() =>
                clickable && openDish((image as { dishId?: string }).dishId)
              }
              role={clickable ? "button" : undefined}
              tabIndex={clickable ? 0 : undefined}
              onKeyDown={(e) => {
                if (!clickable) return;
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openDish((image as { dishId?: string }).dishId);
                }
              }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-black/75 via-transparent to-transparent p-3 opacity-100 transition-opacity duration-300 sm:p-4 sm:opacity-0 sm:group-hover:opacity-100">
                <span className="text-xs text-cream/90 sm:text-sm">
                  {image.alt}
                  {clickable ? " (tap for details)" : ""}
                </span>
              </figcaption>
            </motion.figure>
          );
        })}
      </div>

      <DishDetailModal
        item={selected}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  );
}
