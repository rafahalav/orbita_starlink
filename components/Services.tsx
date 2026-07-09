"use client";

import {
  ShoppingCart,
  Settings2,
  SlidersHorizontal,
  Cable,
  LifeBuoy,
  RadioTower,
  LucideIcon,
  ArrowUpRight,
} from "lucide-react";
import Reveal from "./Reveal";
import { services } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  ShoppingCart,
  Settings2,
  SlidersHorizontal,
  Cable,
  LifeBuoy,
  RadioTower,
};

export default function Services() {
  return (
    <section id="servicos" className="section-padding relative bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium tracking-[0.25em] text-brand-blueLight">
            NOSSOS SERVIÇOS
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
            Do orçamento à internet funcionando
          </h2>
          <p className="mt-4 text-muted/70">
            Cuidamos de cada etapa do processo, do equipamento à organização
            final do ambiente.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <Reveal key={service.title} delay={i * 0.06}>
                <div className="group relative h-full overflow-hidden rounded-xl2 border border-line bg-surface p-8 transition-all duration-300 hover:border-brand-blue/40">
                  <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-brand-blue/10 blur-2xl transition-all duration-300 group-hover:bg-brand-blue/20" />
                  <Icon className="h-7 w-7 text-brand-blueLight" />
                  <h3 className="mt-5 font-display text-lg font-medium text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted/70">
                    {service.description}
                  </p>
                  <a
                    href="#orcamento"
                    className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-brand-blueLight opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus-ring"
                  >
                    Solicitar
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
