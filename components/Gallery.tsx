"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Expand } from "lucide-react";
import Reveal from "./Reveal";
import { gallery } from "@/lib/data";

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="section-padding relative">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium tracking-[0.25em] text-brand-blueLight">
            GALERIA
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
            Instalações realizadas
          </h2>
          <p className="mt-4 text-muted/70">
            Um retrato do nosso padrão de acabamento e organização.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06}>
              <button
                onClick={() => setActive(i)}
                className="group relative block w-full overflow-hidden rounded-xl2 border border-line focus-ring"
                aria-label={`Ampliar imagem: ${item.title}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-background/90 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="flex items-center gap-2 text-sm text-white">
                    <Expand className="h-4 w-4" />
                    {item.title}
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-background/90 p-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="relative w-full max-w-2xl overflow-hidden rounded-xl2 border border-line bg-surface"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={gallery[active].image}
                  alt={gallery[active].title}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between p-5">
                <span className="text-white">{gallery[active].title}</span>
                <button
                  onClick={() => setActive(null)}
                  aria-label="Fechar"
                  className="rounded-full p-2 hover:bg-white/10 focus-ring"
                >
                  <X className="h-5 w-5 text-white" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
