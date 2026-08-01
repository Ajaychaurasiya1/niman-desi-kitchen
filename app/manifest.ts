import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Niman Desi Kitchen",
    short_name: "Niman",
    description:
      "Premium desi cloud kitchen, authentic Chicken & Mutton Curry with Organic Cold Press Mustard Oil.",
    start_url: "/",
    display: "standalone",
    background_color: "#080605",
    theme_color: "#080605",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
