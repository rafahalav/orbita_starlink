"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Satellite } from "lucide-react";
import { site } from "@/lib/data";

const links = [
  { href: "#beneficios", label: "Benefícios" },
  { href: "#servicos", label: "Serviços" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#areas", label: "Áreas" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? "glass shadow-card" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#topo" className="flex items-center gap-2 focus-ring">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-blue/15 border border-brand-blue/30">
            <Satellite className="h-4.5 w-4.5 text-brand-blueLight" />
          </span>
          <span className="font-display font-semibold text-white tracking-tight">
            {site.name}
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted/80 hover:text-white transition-colors focus-ring"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#orcamento"
            className="rounded-full bg-brand-blue px-5 py-2.5 text-sm font-medium text-white shadow-soft hover:bg-brand-blueLight transition-colors focus-ring"
          >
            Solicitar orçamento
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Abrir menu"
          className="lg:hidden text-white focus-ring"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden glass"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-muted/80 hover:text-white border-b border-line/60 last:border-0 focus-ring"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#orcamento"
                onClick={() => setOpen(false)}
                className="mt-4 rounded-full bg-brand-blue px-5 py-3 text-center text-sm font-medium text-white focus-ring"
              >
                Solicitar orçamento
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
