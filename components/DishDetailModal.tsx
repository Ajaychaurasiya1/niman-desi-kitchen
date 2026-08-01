"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import {
  Clock,
  Flame,
  UtensilsCrossed,
  Leaf,
  Activity,
  MessageCircle,
} from "lucide-react";
import type { MenuItem } from "@/lib/constants";
import { getDishDetails } from "@/lib/dish-details";
import { openWhatsAppOrder } from "@/lib/whatsapp";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

type DishDetailModalProps = {
  item: MenuItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function DishDetailModal({
  item,
  open,
  onOpenChange,
}: DishDetailModalProps) {
  if (!item) return null;

  const details = getDishDetails(item);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden p-0">
        <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-gold/30 sm:hidden" />

        <div className="max-h-[92dvh] overflow-y-auto overscroll-contain sm:max-h-[90vh]">
          <div className="relative aspect-[16/10] w-full sm:aspect-[2/1]">
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="(max-width: 768px) 100vw, 672px"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0907] via-[#0d0907]/35 to-transparent" />
            <span className="absolute top-4 left-4 rounded-full border border-gold/30 bg-brown-deep/70 px-3 py-1 text-[10px] tracking-[0.2em] text-gold uppercase backdrop-blur-md">
              {item.category}
            </span>
          </div>

          <div className="space-y-6 px-5 pt-5 pb-8 sm:px-8 sm:pb-10">
            <DialogHeader>
              <DialogTitle>{item.name}</DialogTitle>
              <DialogDescription className="mt-2 text-base leading-relaxed">
                {item.description}
              </DialogDescription>
            </DialogHeader>

            {details && (
              <>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <MetaChip
                    icon={<Clock className="size-3.5" />}
                    label="Cook time"
                    value={details.cookTime}
                  />
                  <MetaChip
                    icon={<Flame className="size-3.5" />}
                    label="Spice"
                    value={details.spiceLevel}
                  />
                  {details.bestWith && (
                    <MetaChip
                      icon={<UtensilsCrossed className="size-3.5" />}
                      label="Best with"
                      value={details.bestWith}
                      className="col-span-2 sm:col-span-1"
                    />
                  )}
                </div>

                <section>
                  <h4 className="mb-3 flex items-center gap-2 text-xs tracking-[0.25em] text-gold uppercase">
                    <Leaf className="size-3.5" />
                    Ingredients
                  </h4>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {details.ingredients.map((ing) => (
                      <li
                        key={ing}
                        className="rounded-xl border border-gold/10 bg-brown-deep/40 px-3.5 py-2.5 text-sm text-cream/90"
                      >
                        {ing}
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h4 className="mb-3 flex items-center gap-2 text-xs tracking-[0.25em] text-gold uppercase">
                    <UtensilsCrossed className="size-3.5" />
                    How it&apos;s made
                  </h4>
                  <ol className="space-y-3">
                    {details.howMade.map((step, i) => (
                      <li key={i} className="flex gap-3 text-sm leading-relaxed">
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/10 font-display text-sm text-gold">
                          {i + 1}
                        </span>
                        <span className="pt-1 text-muted">{step}</span>
                      </li>
                    ))}
                  </ol>
                </section>

                <section>
                  <h4 className="mb-3 flex items-center gap-2 text-xs tracking-[0.25em] text-gold uppercase">
                    <Activity className="size-3.5" />
                    Nutrition
                  </h4>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    <NutriStat label="Calories" value={details.nutrition.calories} />
                    <NutriStat label="Protein" value={details.nutrition.protein} />
                    <NutriStat label="Carbs" value={details.nutrition.carbs} />
                    <NutriStat label="Fat" value={details.nutrition.fat} />
                  </div>
                  <p className="mt-3 text-xs text-muted/80">
                    {details.nutrition.servingNote}
                  </p>
                </section>
              </>
            )}

            <section>
              <h4 className="mb-3 text-xs tracking-[0.25em] text-gold uppercase">
                Order sizes
              </h4>
              <div className="space-y-2.5">
                {item.variants.map((variant) => (
                  <div
                    key={`${item.id}-${variant.label}`}
                    className="flex flex-col gap-3 rounded-xl border border-gold/15 bg-brown-deep/40 p-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-sm font-medium text-cream">
                        {variant.label}
                        <span className="ml-2 text-xs text-muted">
                          {variant.weight}
                        </span>
                      </p>
                      <p className="text-xs text-muted/80">{variant.detail}</p>
                    </div>
                    <div className="flex items-center justify-between gap-3 sm:justify-end">
                      <span className="font-display text-xl text-gold">
                        ₹{variant.price}
                      </span>
                      <Button
                        size="sm"
                        onClick={() =>
                          openWhatsAppOrder(
                            `${item.name}, ${variant.label} (${variant.weight})`,
                            "1"
                          )
                        }
                      >
                        <MessageCircle className="size-3.5" />
                        Order
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function MetaChip({
  icon,
  label,
  value,
  className = "",
}: {
  icon: ReactNode;
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-gold/15 bg-brown-deep/35 px-3 py-3 ${className}`}
    >
      <p className="mb-1 flex items-center gap-1.5 text-[10px] tracking-[0.2em] text-gold uppercase">
        {icon}
        {label}
      </p>
      <p className="text-sm leading-snug text-cream">{value}</p>
    </div>
  );
}

function NutriStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-gold/15 bg-gold/5 px-3 py-3 text-center">
      <p className="font-display text-lg text-gold sm:text-xl">{value}</p>
      <p className="mt-0.5 text-[10px] tracking-[0.15em] text-muted uppercase">
        {label}
      </p>
    </div>
  );
}
