"use client";

import { useState, FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";
import Counter from "./Counter";
import { site, stats } from "@/lib/data";

const propertyTypes = [
  "Residência",
  "Empresa",
  "Fazenda / Sítio",
  "Pousada",
  "Casa de praia",
  "Outro",
];

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    propertyType: propertyTypes[0],
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const text = `Olá! Gostaria de solicitar um orçamento para instalação da Starlink.
Nome: ${form.name}
Telefone: ${form.phone}
Cidade: ${form.city}
Tipo de imóvel: ${form.propertyType}
Mensagem: ${form.message}`;

    const link = `https://wa.me/${site.quoteFormRaw}?text=${encodeURIComponent(text)}`;
    window.open(link, "_blank");
    setSubmitted(true);
  };

  return (
    <section id="orcamento" className="section-padding relative bg-surface/40">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 md:px-10 lg:grid-cols-2">
        <Reveal direction="right">
          <span className="text-xs font-medium tracking-[0.25em] text-brand-blueLight">
            SOLICITE AGORA
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
            Peça seu orçamento sem compromisso
          </h2>
          <p className="mt-4 max-w-md text-muted/70">
            Preencha os dados abaixo e nossa equipe entrará em contato pelo
            WhatsApp com sua proposta personalizada.
          </p>

          <div className="mt-12 grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl2 glass p-5 text-center"
              >
                <p className="font-display text-2xl font-semibold text-white sm:text-3xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-xs text-muted/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal direction="left">
          <div className="rounded-xl2 border border-line bg-surface p-8 sm:p-10">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <CheckCircle2 className="h-12 w-12 text-brand-whatsapp" />
                <h3 className="mt-4 font-display text-xl font-medium text-white">
                  Solicitação enviada!
                </h3>
                <p className="mt-2 text-sm text-muted/70">
                  Abrimos o WhatsApp com seus dados preenchidos. Se a janela
                  não abriu, fale conosco diretamente pelo botão flutuante.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm font-medium text-brand-blueLight hover:underline focus-ring"
                >
                  Enviar outra solicitação
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="mb-1.5 block text-sm text-muted/70">
                    Nome
                  </label>
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Seu nome completo"
                    className="w-full rounded-lg border border-line bg-background px-4 py-3 text-white placeholder:text-muted/40 focus:border-brand-blue focus-ring"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1.5 block text-sm text-muted/70">
                      Telefone
                    </label>
                    <input
                      required
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="(24) 90000-0000"
                      className="w-full rounded-lg border border-line bg-background px-4 py-3 text-white placeholder:text-muted/40 focus:border-brand-blue focus-ring"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm text-muted/70">
                      Cidade
                    </label>
                    <input
                      required
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      placeholder="Sua cidade"
                      className="w-full rounded-lg border border-line bg-background px-4 py-3 text-white placeholder:text-muted/40 focus:border-brand-blue focus-ring"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm text-muted/70">
                    Tipo de imóvel
                  </label>
                  <select
                    name="propertyType"
                    value={form.propertyType}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-line bg-background px-4 py-3 text-white focus:border-brand-blue focus-ring"
                  >
                    {propertyTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm text-muted/70">
                    Mensagem
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Conte um pouco sobre o local e sua necessidade"
                    className="w-full resize-none rounded-lg border border-line bg-background px-4 py-3 text-white placeholder:text-muted/40 focus:border-brand-blue focus-ring"
                  />
                </div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-blue px-6 py-4 font-medium text-white shadow-soft transition-transform hover:scale-[1.02] hover:bg-brand-blueLight focus-ring"
                >
                  <Send className="h-4 w-4" />
                  Enviar solicitação
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
