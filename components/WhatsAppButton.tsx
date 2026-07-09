"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { site } from "@/lib/data";

export default function WhatsAppButton() {
  const link = `https://wa.me/${site.whatsappButtonRaw}?text=${encodeURIComponent(
    site.whatsappMessage
  )}`;

  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex items-center gap-3 focus-ring"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200, damping: 15 }}
    >
      <span className="hidden md:inline-block glass rounded-full px-4 py-2 text-sm font-medium text-white opacity-0 translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
        Fale conosco
      </span>
      <span className="relative flex h-16 w-16 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-pulseRing rounded-full bg-brand-whatsapp/70" />
        <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-brand-whatsapp shadow-card transition-transform duration-300 group-hover:scale-110">
          <MessageCircle className="h-7 w-7 text-white" strokeWidth={2.2} />
        </span>
      </span>
    </motion.a>
  );
}
