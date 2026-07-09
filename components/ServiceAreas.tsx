"use client";

import {
  Home,
  Building2,
  Tractor,
  TreePine,
  BedDouble,
  Waves,
  LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";
import { serviceAreas } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  Home,
  Building2,
  Tractor,
  TreePine,
  BedDouble,
  Waves,
};

export default function ServiceAreas() {
  return (
    <section id="areas" className="section-padding relative bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium tracking-[0.25em] text-brand-blueLight">
            ONDE ATENDEMOS
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
            Áreas de atendimento
          </h2>
          <p className="mt-4 text-muted/70">
            Levamos internet de qualidade para qualquer tipo de propriedade.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {serviceAreas.map((area, i) => {
            const Icon = iconMap[area.icon];
            return (
              <Reveal key={area.title} delay={i * 0.05}>
                <div className="flex flex-col items-center gap-4 rounded-xl2 border border-line bg-surface p-6 text-center transition-all duration-300 hover:border-brand-blue/40 hover:-translate-y-1">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-blue/15 border border-brand-blue/20">
                    <Icon className="h-6 w-6 text-brand-blueLight" />
                  </div>
                  <span className="text-sm font-medium text-white">
                    {area.title}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
