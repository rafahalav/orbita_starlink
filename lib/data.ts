export const site = {
  name: "Órbita Starlink",
  tagline: "Venda, instalação e suporte oficial Starlink",
  // Número do botão flutuante do WhatsApp (canto inferior direito)
  whatsappButtonDisplay: "+55 24 99903-8002",
  whatsappButtonRaw: "5524999038002",
  // Número que recebe as solicitações do formulário de orçamento
  quoteFormDisplay: "+55 24 98122-3433",
  quoteFormRaw: "5524981223433",
  whatsappMessage:
    "Olá! Gostaria de solicitar um orçamento para instalação da Starlink.",
  email: "contato@orbitastarlink.com.br",
  instagram: "@orbita.starlink",
  city: "Três Rios e região",
  url: "https://www.orbitastarlink.com.br",
};

// Lista de telefones exibidos no rodapé (pode ter quantos quiser).
// Cada item pode ser um WhatsApp (abre o wa.me com a mensagem automática)
// ou apenas um número de contato comum (whatsapp: false).
export const phones = [
  {
    label: "Comercial",
    display: "+55 24 99903-8002",
    raw: "5524999038002",
    whatsapp: true,
  },
  {
    label: "Suporte técnico",
    display: "+55 24 98122-3433",
    raw: "5524981223433",
    whatsapp: true,
  },
];

export const benefits = [
  {
    title: "Alta velocidade",
    description:
      "Navegue, trabalhe e transmita em alta definição com velocidade estável, mesmo nas áreas mais remotas.",
    icon: "Gauge",
  },
  {
    title: "Baixa latência",
    description:
      "Ideal para videochamadas, home office e jogos online, com resposta quase instantânea.",
    icon: "Zap",
  },
  {
    title: "Cobertura rural",
    description:
      "Internet de verdade em fazendas, sítios e áreas onde a fibra e o 4G não chegam.",
    icon: "Satellite",
  },
  {
    title: "Instalação especializada",
    description:
      "Equipe técnica treinada para apontamento correto da antena e fixação segura.",
    icon: "Wrench",
  },
  {
    title: "Wi-Fi otimizado",
    description:
      "Cobertura de sinal distribuido, ampliando alcance entre cômodos, garantindo melhor conexão.",
    icon: "Wifi",
  },
  {
    title: "Suporte técnico",
    description:
      "Atendimento contínuo após a instalação, com manutenção preventiva e corretiva.",
    icon: "Headset",
  },
];

export const services = [
  {
    title: "Venda",
    description: "Kits Starlink originais, com garantia oficial.",
    icon: "ShoppingCart",
  },
  {
    title: "Instalação",
    description: "Fixação profissional em telhado, laje, fachada, mastro ou poste.",
    icon: "Settings2",
  },
  {
    title: "Configuração",
    description: "Apontamento de satélite, rede e roteador prontos para uso.",
    icon: "SlidersHorizontal",
  },
  {
    title: "Organização de cabos",
    description: "Passagem de cabos discreta, protegida e esteticamente limpa.",
    icon: "Cable",
  },
  {
    title: "Suporte",
    description: "Diagnóstico remoto e visitas técnicas quando necessário.",
    icon: "LifeBuoy",
  },
  {
    title: "Ampliação de Wi-Fi",
    description: "Repetidores e mesh para cobrir toda a propriedade.",
    icon: "RadioTower",
  },
];

export const steps = [
  {
    number: "01",
    title: "Solicite orçamento",
    description: "Preencha o formulário ou fale no WhatsApp com nossa equipe.",
  },
  {
    number: "02",
    title: "Agende",
    description: "Escolhemos juntos a melhor data e horário para a visita técnica.",
  },
  {
    number: "03",
    title: "Instalamos",
    description: "Equipe especializada realiza a instalação e configuração completa.",
  },
  {
    number: "04",
    title: "Internet funcionando",
    description: "Testamos a conexão com você e entregamos tudo pronto para usar.",
  },
];

export const serviceAreas = [
  { title: "Residências", icon: "Home" },
  { title: "Negócios", icon: "Building2" },
  { title: "Fazendas", icon: "Tractor" },
  { title: "Sítios", icon: "TreePine" },
  { title: "Pousadas", icon: "BedDouble" },
  { title: "Casas de Praia", icon: "Waves" },
];

export const gallery = [
  { title: "Antena instalada em telhado", image: "/images/gallery/foto-1.jpg" },
  { title: "Fixação em mastro reforçado", image: "/images/gallery/foto-2.jpg" },
  { title: "Organização de cabeamento externo", image: "/images/gallery/foto-3.jpg" },
  { title: "Configuração do roteador", image: "/images/gallery/foto-4.jpg" },
  { title: "Instalação em área rural", image: "/images/gallery/foto-5.jpg" },
  { title: "Ampliação de Wi-Fi com mesh", image: "/images/gallery/foto-6.jpg" },
];

export const testimonials = [
  {
    name: "Carlos Menezes",
    role: "Fazenda Canto Alegre",
    text: "Depois de anos sem internet de qualidade na fazenda, a instalação da Starlink mudou tudo. Equipe pontual e muito profissional.",
    rating: 5,
  },
  {
    name: "Renata Alves",
    role: "Pousada Vista da Serra",
    text: "Os hóspedes elogiam o Wi-Fi rápido em todos os quartos. A ampliação de sinal resolveu os pontos cegos da pousada.",
    rating: 5,
  },
  {
    name: "João Pedro Souza",
    role: "Residência, Nova Friburgo",
    text: "Instalação rápida, cabos bem organizados e suporte que realmente responde quando eu preciso. Recomendo.",
    rating: 5,
  },
  {
    name: "Marina Costa",
    role: "Escritório Central Contabilidade",
    text: "Nossa videoconferência nunca mais caiu. Configuração de rede impecável para uso empresarial.",
    rating: 5,
  },
];

export const faqs = [
  {
    question: "Quanto tempo leva a instalação?",
    answer:
      "Em média, a instalação completa leva de 2 a 4 horas, dependendo da estrutura do local e da complexidade da fixação da antena.",
  },
  {
    question: "Vocês vendem o kit Starlink?",
    answer:
      "Sim. Trabalhamos com kits originais, com nota fiscal e garantia, além de acessórios de fixação e organização de cabos.",
  },
  {
    question: "Atendem áreas rurais?",
    answer:
      "Sim, esse é um dos nossos principais focos: levar internet de qualidade para fazendas, sítios e propriedades rurais.",
  },
  {
    question: "É necessário energia elétrica estável?",
    answer:
      "É recomendado um ponto de energia próximo ao roteador. Em locais sem rede elétrica constante, orientamos sobre soluções de energia alternativa.",
  },
  {
    question: "Vocês fazem manutenção depois da instalação?",
    answer:
      "Sim, oferecemos suporte técnico contínuo, incluindo revisão de apontamento, troca de cabos e ajustes de rede.",
  },
  {
    question: "Funciona para empresas com várias salas?",
    answer:
      "Sim. Fazemos o projeto de rede interna com roteadores e repetidores para garantir sinal forte em todos os ambientes.",
  },
];

export const stats = [
  { value: 500, suffix: "+", label: "Instalações realizadas" },
  { value: 98, suffix: "%", label: "Clientes satisfeitos" },
  { value: 24, suffix: "h", label: "Atendimento" },
];
