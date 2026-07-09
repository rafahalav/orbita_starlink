"use client";

import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, Satellite } from "lucide-react";
import { site } from "@/lib/data";

export default function Hero() {
  const link = `https://wa.me/${site.whatsappButtonRaw}?text=${encodeURIComponent(
    site.whatsappMessage
  )}`;

  const indicators = [
    "Atendimento rápido",
    "Instalação profissional",
    "Equipamentos originais",
  ];

  return (
    <section
      id="topo"
      className="relative flex min-h-screen items-center overflow-hidden bg-grid-fade pt-28 pb-16"
    >
      {/* background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#2563EB 1px, transparent 1px), linear-gradient(90deg, #2563EB 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 md:px-10 lg:grid-cols-2">
        {/* Text column */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium tracking-wide text-brand-blueLight"
          >
            <Satellite className="h-3.5 w-3.5" />
            INTERNET VIA SATÉLITE DE ALTA PERFORMANCE
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
          >
            Internet de alta velocidade{" "}
            <span className="text-gradient">onde você precisar</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg text-muted/80"
          >
            Venda, instalação e configuração profissional da Starlink para
            residências, fazendas, empresas e áreas rurais.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#orcamento"
              className="inline-flex items-center justify-center rounded-full bg-brand-blue px-8 py-4 font-medium text-white shadow-soft transition-transform hover:scale-[1.03] hover:bg-brand-blueLight focus-ring"
            >
              Solicitar orçamento
            </a>
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-whatsapp px-8 py-4 font-medium text-white shadow-soft transition-transform hover:scale-[1.03] focus-ring"
            >
              <MessageCircle className="h-5 w-5" />
              Falar no WhatsApp
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-10 flex flex-wrap gap-x-8 gap-y-3"
          >
            {indicators.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-muted/80"
              >
                <CheckCircle2 className="h-4 w-4 text-brand-blueLight" />
                {item}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Signature visual: orbiting satellite constellation beaming to a home */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative mx-auto flex h-[420px] w-full max-w-md items-center justify-center lg:h-[520px] lg:max-w-none"
        >
          <div className="absolute inset-0 rounded-full bg-orbit-fade" />

          {/* orbit rings */}
          <div className="absolute h-[85%] w-[85%] rounded-full border border-line" />
          <div className="absolute h-[60%] w-[60%] rounded-full border border-line" />

          {/* rotating satellites */}
          <div className="absolute h-[85%] w-[85%] animate-orbit">
            <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-brand-blue shadow-glow" />
          </div>
          <div className="absolute h-[60%] w-[60%] animate-orbitReverse">
            <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-white/80" />
          </div>

          {/* connectivity beam */}
          <svg
            className="absolute h-full w-full"
            viewBox="0 0 400 400"
            fill="none"
          >
            <motion.path
              d="M200 40 L200 300"
              stroke="url(#beamGradient)"
              strokeWidth="2"
              strokeDasharray="6 10"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.6 }}
            />
            <defs>
              <linearGradient id="beamGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity="0" />
                <stop offset="100%" stopColor="#2563EB" stopOpacity="0.9" />
              </linearGradient>
            </defs>
          </svg>

          {/* home receiver */}
          <div className="absolute bottom-6 flex flex-col items-center animate-float">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl glass shadow-card">
              <Satellite className="h-7 w-7 text-white" />
            </div>
            <span className="mt-2 text-xs text-muted/60">Antena receptora</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
