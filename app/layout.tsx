import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/data";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Órbita Starlink | Venda e Instalação Profissional de Starlink",
    template: "%s | Órbita Starlink",
  },
  description:
    "Venda, instalação, configuração e suporte técnico da Starlink para residências, empresas, fazendas e áreas rurais. Atendimento rápido e equipamentos originais.",
  keywords: [
    "Starlink",
    "instalação Starlink",
    "internet rural",
    "internet via satélite",
    "venda Starlink",
    "configuração Starlink",
    "suporte Starlink",
    "Wi-Fi rural",
  ],
  authors: [{ name: "Órbita Starlink" }],
  creator: "Órbita Starlink",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: site.url,
    siteName: "Órbita Starlink",
    title: "Órbita Starlink | Venda e Instalação Profissional de Starlink",
    description:
      "Internet de alta velocidade onde você precisar. Venda, instalação e suporte técnico oficial da Starlink.",
    images: [
      {
        url: "/images/og-cover.svg",
        width: 1200,
        height: 630,
        alt: "Órbita Starlink - Instalação profissional de internet via satélite",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Órbita Starlink | Venda e Instalação Profissional de Starlink",
    description:
      "Internet de alta velocidade onde você precisar. Solicite seu orçamento hoje mesmo.",
    images: ["/images/og-cover.svg"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  alternates: {
    canonical: site.url,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Órbita Starlink",
  image: `${site.url}/images/og-cover.svg`,
  "@id": site.url,
  url: site.url,
  telephone: `+${site.whatsappButtonRaw}`,
  email: site.email,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nova Friburgo",
    addressRegion: "RJ",
    addressCountry: "BR",
  },
  areaServed: "Nova Friburgo e região",
  description:
    "Venda, instalação, configuração e suporte técnico da Starlink para residências, empresas, fazendas e áreas rurais.",
  sameAs: [`https://instagram.com/${site.instagram.replace("@", "")}`],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={poppins.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased bg-background text-muted overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
