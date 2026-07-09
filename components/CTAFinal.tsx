"use client";

import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

export default function CTAFinal() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0 bg-orbit-fade" />
      <div className="relative mx-auto max-w-4xl px-6 text-center md:px-10">
        <Reveal>
          <h2 className="font-display text-3xl font-semibold text-white sm:text-5xl">
            Pronto para instalar sua Starlink?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted/70">
            Fale com nossa equipe agora e receba um orçamento sem compromisso
            em poucos minutos.
          </p>
          <a
            href="#orcamento"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-brand-blue px-10 py-5 text-lg font-medium text-white shadow-soft transition-transform hover:scale-[1.04] hover:bg-brand-blueLight focus-ring"
          >
            Solicitar orçamento
            <ArrowRight className="h-5 w-5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
