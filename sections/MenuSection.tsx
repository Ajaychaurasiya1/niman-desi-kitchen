"use client";

import { useState } from "react";
import { MENU_ITEMS, type MenuItem } from "@/lib/constants";
import { MenuCard } from "@/components/MenuCard";
import { SectionHeading } from "@/components/SectionHeading";
import { DishDetailModal } from "@/components/DishDetailModal";

export function MenuSection() {
  const [selected, setSelected] = useState<MenuItem | null>(null);
  const [open, setOpen] = useState(false);

  const curries = MENU_ITEMS.filter(
    (i) => i.category !== "sides" && i.category !== "dessert"
  );
  const sides = MENU_ITEMS.filter((i) => i.category === "sides");
  const desserts = MENU_ITEMS.filter((i) => i.category === "dessert");

  const handleSelect = (item: MenuItem) => {
    setSelected(item);
    setOpen(true);
  };

  return (
    <section id="menu" className="section-pad relative">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-64 w-[70%] -translate-x-1/2 bg-gold/5 blur-[100px]"
      />
      <div className="container-wide relative">
        <SectionHeading
          eyebrow="Our Menu"
          title="Crafted Portions. Honest Pricing."
          subtitle="Tap any dish to see how it's made, ingredients, nutrition and order sizes."
        />

        <div className="mb-6">
          <h3 className="mb-6 font-display text-xl text-gold/90 sm:text-2xl">
            Signature Curries
          </h3>
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {curries.map((item, i) => (
              <MenuCard
                key={item.id}
                item={item}
                index={i}
                onSelect={handleSelect}
              />
            ))}
          </div>
        </div>

        <div className="mt-14">
          <h3 className="mb-6 font-display text-xl text-gold/90 sm:text-2xl">
            Sides
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {sides.map((item, i) => (
              <MenuCard
                key={item.id}
                item={item}
                index={i}
                onSelect={handleSelect}
              />
            ))}
          </div>
        </div>

        <div className="mt-14">
          <h3 className="mb-6 font-display text-xl text-gold/90 sm:text-2xl">
            Desserts
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {desserts.map((item, i) => (
              <MenuCard
                key={item.id}
                item={item}
                index={i}
                onSelect={handleSelect}
              />
            ))}
          </div>
        </div>
      </div>

      <DishDetailModal
        item={selected}
        open={open}
        onOpenChange={setOpen}
      />
    </section>
  );
}
