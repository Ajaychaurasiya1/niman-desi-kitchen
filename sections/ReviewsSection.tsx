"use client";

import { SectionHeading } from "@/components/SectionHeading";
import { Testimonials } from "@/components/Testimonials";

export function ReviewsSection() {
  return (
    <section className="section-pad">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by Food Lovers"
          subtitle="Real words from people who taste the difference."
        />
        <Testimonials />
      </div>
    </section>
  );
}
