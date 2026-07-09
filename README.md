# Órbita Starlink — Landing Page

Landing page profissional para venda, instalação e suporte técnico da Starlink,
construída com Next.js 15, React, TypeScript, Tailwind CSS e Framer Motion.

## Stack

- **Next.js 15** (App Router)
- **React 18** + **TypeScript**
- **Tailwind CSS** (tema customizado com a paleta da marca)
- **Framer Motion** (animações e scroll reveal)
- **Lucide Icons**
- **next/font** com Google Fonts (Poppins)
- SEO completo (metadata, Open Graph, Twitter Cards, sitemap, robots, JSON-LD LocalBusiness)

## Estrutura do projeto

```
starlink-landing/
├── app/
│   ├── layout.tsx        # Layout raiz, metadata, fontes, schema.org
│   ├── page.tsx          # Composição das seções da home
│   ├── globals.css       # Estilos globais, glassmorphism, utilitários
│   ├── manifest.ts       # Web App Manifest
│   ├── robots.ts         # robots.txt gerado dinamicamente
│   └── sitemap.ts        # sitemap.xml gerado dinamicamente
├── components/
│   ├── Header.tsx        # Cabeçalho fixo com menu responsivo
│   ├── Hero.tsx           # Seção principal com visual de órbita animado
│   ├── Benefits.tsx        # 6 cards de benefícios
│   ├── Services.tsx        # 6 cards de serviços
│   ├── HowItWorks.tsx      # Linha do tempo animada (4 passos)
│   ├── ServiceAreas.tsx    # Grid de áreas atendidas
│   ├── Gallery.tsx         # Galeria com lightbox
│   ├── Testimonials.tsx    # Slider automático de depoimentos
│   ├── FAQ.tsx             # Accordion de perguntas frequentes
│   ├── QuoteForm.tsx       # Formulário de orçamento + contadores animados
│   ├── CTAFinal.tsx        # Chamada final para ação
│   ├── Footer.tsx          # Rodapé com contatos e redes sociais
│   ├── WhatsAppButton.tsx  # Botão flutuante do WhatsApp
│   ├── BackToTop.tsx       # Botão "voltar ao topo"
│   ├── LoadingScreen.tsx   # Tela de carregamento inicial
│   ├── Counter.tsx         # Contador animado (Framer Motion)
│   └── Reveal.tsx          # Wrapper de scroll reveal reutilizável
├── lib/
│   └── data.ts            # Conteúdo textual do site (fácil de editar)
├── public/
│   ├── favicon.svg
│   └── images/og-cover.svg # Imagem de Open Graph
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
├── package.json
└── README.md
```

## Como rodar o projeto

Pré-requisitos: [Node.js 18.18+](https://nodejs.org) e npm.

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em modo desenvolvimento
npm run dev

# 3. Acessar
http://localhost:3000
```

Para gerar a build de produção:

```bash
npm run build
npm run start
```

## Personalização

### Textos e conteúdo
Todo o conteúdo (textos, serviços, depoimentos, FAQ, dados de contato) está
centralizado em `lib/data.ts`. Edite esse arquivo para atualizar telefone,
WhatsApp, e-mail, cidade, depoimentos, perguntas frequentes, etc.

### WhatsApp
O número e a mensagem automática do botão flutuante e do formulário de
orçamento estão em `lib/data.ts`:

```ts
phoneRaw: "5524981223433",
whatsappMessage: "Olá! Gostaria de solicitar um orçamento...",
```

### Cores
A paleta está definida em `tailwind.config.ts`:

| Uso            | Cor       |
|----------------|-----------|
| Fundo          | `#0B1220` |
| Azul principal | `#2563EB` |
| WhatsApp       | `#25D366` |
| Cinza claro    | `#E5E7EB` |
| Branco         | `#FFFFFF` |

### Imagens
As ilustrações da galeria são geradas em SVG (`components/Gallery.tsx`), sem
dependência de fotos externas. Para usar fotos reais, substitua por
`next/image` apontando para arquivos em `public/images/`.

## SEO

- Metadata completa (title, description, keywords) em `app/layout.tsx`
- Open Graph e Twitter Cards configurados
- `robots.ts` e `sitemap.ts` gerados dinamicamente pelo Next.js
- Dados estruturados **schema.org/LocalBusiness** injetados no `<head>`
- Favicon em SVG leve (`public/favicon.svg`)

## Acessibilidade

- HTML5 semântico (`header`, `main`, `section`, `footer`)
- Estados de foco visíveis (`focus-ring`)
- `aria-label` em botões de ícone
- Respeita `prefers-reduced-motion`

## Performance

- `next/font` com `display: swap` para Poppins
- Componentes client-side isolados (`"use client"`) apenas onde necessário
- CSS utilitário via Tailwind (sem CSS não utilizado em produção)
- Imagens em SVG leve, sem payload de fotos pesadas

## Aviso

"Starlink" é uma marca registrada de sua respectiva proprietária. Este projeto
é um template de landing page para um serviço independente de venda e
instalação, e não representa a Starlink/SpaceX oficialmente. Ajuste os textos
legais do rodapé conforme a relação comercial real da sua empresa com a marca.
