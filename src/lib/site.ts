export const services = [
  {
    title: "Sites institucionais",
    description:
      "Sites profissionais que fortalecem a presença digital da sua empresa.",
  },
  {
    title: "Landing pages",
    description:
      "Páginas estratégicas para apresentar serviços, campanhas e captar novos clientes.",
  },
  {
    title: "Cardápios digitais",
    description:
      "Cardápios modernos, acessíveis pelo celular e preparados para o seu estabelecimento.",
  },
  {
    title: "Sistemas personalizados",
    description:
      "Softwares sob medida para automatizar processos e resolver problemas específicos.",
  },
  {
    title: "Lojas virtuais",
    description:
      "Experiências de comércio eletrônico adaptadas às necessidades de cada negócio.",
  },
  {
    title: "Manutenção e suporte",
    description:
      "Atualizações, melhorias e acompanhamento técnico para manter seu projeto funcionando.",
  },
] as const;
export const projects = [
  {
    slug: "mare",
    name: "Maré",
    category: "Hospitalidade · Site institucional",
    title: "Um refúgio entre a serra e o mar.",
    description:
      "Uma experiência acolhedora para uma pousada no litoral, com acomodações em destaque e caminho direto para consultar disponibilidade.",
    theme: "coast",
    eyebrow: "POUSADA & NATUREZA",
    cta: "Explorar acomodações",
  },
  {
    slug: "brasa",
    name: "BRASA",
    category: "Gastronomia · Site e cardápio",
    title: "O tempo certo. O sabor de verdade.",
    description:
      "Uma identidade marcante para um restaurante contemporâneo, com cardápio digital e navegação que abre o apetite.",
    theme: "food",
    eyebrow: "COZINHA CONTEMPORÂNEA",
    cta: "Conhecer o cardápio",
  },
  {
    slug: "vertice",
    name: "vértice.",
    category: "Serviços · Site institucional",
    title: "Novas perspectivas para o seu negócio.",
    description:
      "Clareza e confiança para uma empresa de serviços, com apresentação objetiva das soluções e contato acessível.",
    theme: "business",
    eyebrow: "ESTRATÉGIA & GESTÃO",
    cta: "Explorar soluções",
  },
] as const;
export const faqs = [
  [
    "Quanto custa desenvolver um site?",
    "O investimento depende do escopo, das funcionalidades e das necessidades do seu negócio. Conte sua ideia para receber uma proposta personalizada, com os itens e valores descritos com clareza.",
  ],
  [
    "Quanto tempo demora para meu site ficar pronto?",
    "O prazo é definido na proposta, considerando a complexidade do projeto, o envio de conteúdo e as etapas de aprovação. Alinhamos o cronograma antes de iniciar.",
  ],
  [
    "Preciso contratar domínio e hospedagem?",
    "Sim, um site publicado precisa de um endereço (domínio) e de hospedagem. Orientamos a escolha de acordo com o projeto e esclarecemos os custos de terceiros na proposta.",
  ],
  [
    "Meu site funcionará em celulares?",
    "Sim. Os projetos são desenvolvidos com layout responsivo, pensado para uma boa experiência em celulares, tablets e computadores.",
  ],
  [
    "Vocês oferecem manutenção?",
    "Sim. Atualizações, melhorias e suporte podem ser contratados conforme a necessidade. O escopo e as condições são combinados na proposta.",
  ],
  [
    "Atendem empresas de outras cidades?",
    "Sim. Estamos em Caraguatatuba, no Litoral Norte de São Paulo, e atendemos empresas de todo o Brasil de forma remota.",
  ],
  [
    "Como funciona o pagamento?",
    "As formas de pagamento e as condições são apresentadas na proposta comercial e acordadas antes do início do projeto.",
  ],
] as const;
export function getSiteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL;
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url : undefined;
  } catch {
    return undefined;
  }
}
