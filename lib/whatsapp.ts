import { BRAND } from "./constants";

export function buildWhatsAppUrl(item?: string, quantity?: string) {
  const lines = [
    `Hello ${BRAND.name},`,
    "I want to order:",
    `Item: ${item ?? ""}`,
    `Quantity: ${quantity ?? ""}`,
    "Address:",
  ];

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${BRAND.whatsapp}?text=${text}`;
}

export function openWhatsAppOrder(item?: string, quantity?: string) {
  if (typeof window === "undefined") return;
  window.open(buildWhatsAppUrl(item, quantity), "_blank", "noopener,noreferrer");
}
