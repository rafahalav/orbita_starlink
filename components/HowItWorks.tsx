"use client";

import Reveal from "./Reveal";
import { steps } from "@/lib/data";

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="section-padding relative">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium tracking-[0.25em] text-brand-blueLight">
            PROCESSO
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
            Como funciona
          </h2>
          <p className="mt-4 text-muted/70">
            Um processo simples, do primeiro contato até sua internet no ar.
          </p>
        </Reveal>

        <div className="relative mt-16">
          {/* connecting line */}
          <div className="absolute left-6 top-0 h-full w-px bg-line md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-12 md:space-y-0">
            {steps.map((step, i) => (
              <Reveal
                key={step.number}
                delay={i * 0.1}
                direction={i % 2 === 0 ? "right" : "left"}
                className={`relative md:grid md:grid-cols-2 md:gap-10 ${
                  i !== steps.length - 1 ? "md:mb-16" : ""
                }`}
              >
                <div
                  className={`flex items-start gap-5 md:contents`}
                >
                  <span
                    className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand-blue/40 bg-background font-display text-sm font-semibold text-brand-blueLight md:absolute md:left-1/2 md:-translate-x-1/2`}
                  >
                    {step.number}
                  </span>
                  <div
                    className={`rounded-xl2 glass p-6 md:w-[calc(100%-3rem)] ${
                      i % 2 === 0
                        ? "md:col-start-1 md:mr-auto md:text-right"
                        : "md:col-start-2 md:ml-auto"
                    }`}
                  >
                    <h3 className="font-display text-lg font-medium text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted/70">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
