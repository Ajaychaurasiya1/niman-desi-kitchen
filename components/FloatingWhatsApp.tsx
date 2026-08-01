"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { openWhatsAppOrder } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  return (
    <motion.button
      type="button"
      aria-label="Order on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 16 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => openWhatsAppOrder()}
      className="fixed right-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.45)] sm:right-7 sm:bottom-7"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40" />
      <MessageCircle className="relative size-7" fill="currentColor" />
    </motion.button>
  );
}
