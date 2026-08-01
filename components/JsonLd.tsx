import { BRAND } from "@/lib/constants";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: BRAND.name,
    alternateName: BRAND.shortName,
    description:
      "Premium quality chicken & mutton curry cloud kitchen. Deshi style cooked with Organic Cold Press Mustard Oil from Uttarakhand. Delivery available in Noida.",
    telephone: `+91${BRAND.phone}`,
    url: "https://nimandesikitchen.com",
    servesCuisine: ["Indian", "North Indian", "Desi"],
    priceRange: "₹₹",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        name: "Cloud Kitchen",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "02:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        name: "Niman Cart",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "18:00",
        closes: "00:00",
      },
    ],
    address: BRAND.locations.map((loc) => ({
      "@type": "PostalAddress",
      streetAddress: loc.address,
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
      name: loc.label,
    })),
    hasMenu: "https://nimandesikitchen.com/#menu",
    acceptsReservations: "False",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
