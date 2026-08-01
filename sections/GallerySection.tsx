"use client";

import { SectionHeading } from "@/components/SectionHeading";
import { FoodGallery } from "@/components/FoodGallery";

export function GallerySection() {
  return (
    <section className="section-pad relative">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Gallery"
          title="A Feast for the Eyes"
          subtitle="From chicken and mutton to egg curry, roti, rice, salad, sweets and traditional spices, a feast for the eyes."
        />
        <FoodGallery />
      </div>
    </section>
  );
}
