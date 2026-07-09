"use client";

import {
  Gauge,
  Zap,
  Satellite,
  Wrench,
  Wifi,
  Headset,
  LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";
import { benefits } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  Gauge,
  Zap,
  Satellite,
  Wrench,
  Wifi,
  Headset,
};

export default function Benefits() {
  return (
    <section id="beneficios" className="section-padding relative">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium tracking-[0.25em] text-brand-blueLight">
            POR QUE ESCOLHER STARLINK
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
            Performance de verdade, em qualquer lugar
          </h2>
          <p className="mt-4 text-muted/70">
            Tecnologia de satélites de baixa órbita para levar conexão estável
            aonde a rede tradicional não chega.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, i) => {
            const Icon = iconMap[benefit.icon];
            return (
              <Reveal key={benefit.title} delay={i * 0.08}>
                <div className="group h-full rounded-xl2 glass p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow hover:border-brand-blue/30">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue/15 border border-brand-blue/20 transition-colors group-hover:bg-brand-blue/25">
                    <Icon className="h-6 w-6 text-brand-blueLight" />
                  </div>
                  <h3 className="mt-6 font-display text-lg font-medium text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted/70">
                    {benefit.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
