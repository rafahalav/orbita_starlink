import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Órbita Starlink - Venda e Instalação",
    short_name: "Órbita Starlink",
    description:
      "Venda, instalação e suporte técnico oficial da Starlink para residências, empresas e áreas rurais.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B1220",
    theme_color: "#0B1220",
    icons: [
      { src: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
