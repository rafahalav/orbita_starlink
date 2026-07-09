import { Instagram, Mail, MapPin, Satellite, Phone } from "lucide-react";
import { site, phones } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-blue/15 border border-brand-blue/30">
                <Satellite className="h-4.5 w-4.5 text-brand-blueLight" />
              </span>
              <span className="font-display font-semibold text-white">
                {site.name}
              </span>
            </div>
            <p className="mt-4 text-sm text-muted/60">
              Venda, instalação e suporte técnico oficial da Starlink.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-medium text-white">
              Contato
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted/60">
              {phones.map((phone) => {
                const phoneWaLink = `https://wa.me/${phone.raw}?text=${encodeURIComponent(
                  site.whatsappMessage
                )}`;
                return (
                  <li key={phone.raw} className="flex items-center gap-2">
                    <Phone className="h-4 w-4 shrink-0 text-brand-blueLight" />
                    {phone.whatsapp ? (
                      <a
                        href={phoneWaLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors"
                      >
                        {phone.label}: {phone.display}
                      </a>
                    ) : (
                      <span>
                        {phone.label}: {phone.display}
                      </span>
                    )}
                  </li>
                );
              })}
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand-blueLight" />
                {site.email}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-medium text-white">
              Redes sociais
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted/60">
              <li className="flex items-center gap-2">
                <Instagram className="h-4 w-4 text-brand-blueLight" />
                {site.instagram}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-medium text-white">
              Área de atendimento
            </h3>
            <p className="mt-4 flex items-start gap-2 text-sm text-muted/60">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-blueLight" />
              {site.city}
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-xs text-muted/50 sm:flex-row">
          <p>
            © {year} {site.name}. Todos os direitos reservados.
          </p>
          <p>Starlink® é uma marca registrada de sua respectiva proprietária.</p>
        </div>
      </div>
    </footer>
  );
}
