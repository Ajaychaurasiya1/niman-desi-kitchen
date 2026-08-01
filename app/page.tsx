import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { CustomScrollbar } from "@/components/CustomScrollbar";
import { PageLoader } from "@/components/PageLoader";
import { MenuSection } from "@/sections/MenuSection";
import { AboutSection } from "@/sections/AboutSection";
import { WhyUsSection } from "@/sections/WhyUsSection";
import { DeliverySection } from "@/sections/DeliverySection";
import { ReviewsSection } from "@/sections/ReviewsSection";
import { GallerySection } from "@/sections/GallerySection";
import { ContactSection } from "@/sections/ContactSection";

export default function Home() {
  return (
    <>
      <PageLoader />
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <AboutSection />
        <WhyUsSection />
        <DeliverySection />
        <ReviewsSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <CustomScrollbar />
    </>
  );
}
