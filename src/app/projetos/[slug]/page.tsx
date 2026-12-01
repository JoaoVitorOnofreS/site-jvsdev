import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowLeft,
  Sun,
  Waves,
  Leaf,
  Flame,
  UtensilsCrossed,
  Compass,
  ChartNoAxesCombined,
  Focus,
  Layers,
} from "lucide-react";
import { projects, getSiteUrl } from "@/lib/site";
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const title = project.name + " — Demonstração conceitual";
  return {
    title,
    description: project.description,
    ...(getSiteUrl() ? { alternates: { canonical: "/projetos/" + slug } } : {}),
    openGraph: {
      title,
      description: project.description,
      ...(getSiteUrl() ? { url: "/projetos/" + slug } : {}),
    },
  };
}
const content = {
  mare: {
    intro: "Onde o ritmo é outro.",
    text: "Um conceito de hospedagem que convida a desacelerar. Entre o verde da serra e os tons do oceano, cada espaço foi pensado para acolher.",
    section: "Escolha o seu jeito de descansar.",
    items: [
      [
        "Suíte Jardim",
        "Um espaço de descanso cercado pelo verde. Luz natural, texturas acolhedoras e uma varanda para respirar.",
      ],
      [
        "Suíte Mar",
        "Tons suaves e o horizonte como inspiração. Um ambiente pensado para viver dias leves.",
      ],
      [
        "Chalé Refúgio",
        "Mais privacidade para desacelerar. Um pequeno refúgio para compartilhar bons momentos.",
      ],
    ],
    cta: "Gostou desta experiência?",
    end: "Vamos criar uma presença digital que traduza a essência da sua pousada.",
    nav: "Acomodações",
  },
  brasa: {
    intro: "Da origem à mesa.",
    text: "Uma cozinha contemporânea que valoriza o ingrediente e respeita o tempo. O fogo transforma. A mesa aproxima. Uma experiência para saborear com calma.",
    section: "Uma amostra do nosso cardápio.",
    items: [
      [
        "Da horta",
        "Vegetais da estação na brasa, creme de castanhas e ervas frescas. Uma composição de cores e texturas.",
      ],
      [
        "Do fogo",
        "Corte grelhado, legumes assados e molho da casa. Sabores intensos, preparados no ponto certo.",
      ],
      [
        "Para encerrar",
        "Fruta caramelizada, sorvete de baunilha e crocante artesanal. Um final simples e cheio de sabor.",
      ],
    ],
    cta: "Seu restaurante merece este cuidado.",
    end: "Um site com a personalidade da sua cozinha e um cardápio fácil de explorar.",
    nav: "Cardápio",
  },
  vertice: {
    intro: "Clareza para seguir em frente.",
    text: "Um conceito de consultoria que conecta planejamento e execução. Transformamos desafios em caminhos possíveis, com atenção ao contexto de cada negócio.",
    section: "Perspectivas que abrem caminhos.",
    items: [
      [
        "Estratégia",
        "Um olhar para o cenário atual, as prioridades e as possibilidades de crescimento do negócio.",
      ],
      [
        "Gestão",
        "Processos mais claros para organizar a operação e apoiar as decisões do dia a dia.",
      ],
      [
        "Transformação",
        "Um plano de evolução que conecta pessoas, processos e ferramentas digitais.",
      ],
    ],
    cta: "Sua empresa pode se apresentar assim.",
    end: "Vamos transformar a sua experiência em uma presença digital que transmita confiança.",
    nav: "Soluções",
  },
};
export default async function Demo({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const c = content[project.slug];
  const icons =
    project.slug === "mare"
      ? [Sun, Waves, Leaf]
      : project.slug === "brasa"
        ? [Leaf, Flame, UtensilsCrossed]
        : [Compass, ChartNoAxesCombined, Focus];
  return (
    <main id="main-content" className={"demo-page demo-" + project.theme}>
      <div className="demo-disclaimer shell">
        <Link href="/#projetos">
          <ArrowLeft size={14} /> Voltar aos projetos
        </Link>
        <span>
          Demonstração conceitual · Marca fictícia · Sem reservas ou vendas
        </span>
      </div>
      <div className="demo-stage">
        <div className="shell">
          <nav
            className="demo-nav"
            aria-label={"Navegação da demonstração " + project.name}
          >
            <a className="demo-logo" href="#demo-inicio">
              {project.name}
            </a>
            <div>
              <a href="#demo-sobre">O conceito</a>
              <a href="#demo-explorar">{c.nav}</a>
            </div>
            <a href="#demo-contato" className="demo-nav-cta">
              Quero um site assim <ArrowUpRight size={14} />
            </a>
          </nav>
          <section className="demo-hero" id="demo-inicio">
            <div className="scene-art" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <div className="demo-hero-copy">
              <p>{project.eyebrow}</p>
              <h1>{project.title}</h1>
              <a className="demo-button" href="#demo-explorar">
                {project.cta}
                <ArrowDown size={16} />
              </a>
            </div>
            <span className="demo-hero-bottom">
              UMA EXPERIÊNCIA CONCEITUAL POR JVS DEV
            </span>
          </section>
          <section id="demo-sobre" className="demo-intro">
            <p className="demo-kicker">A ESSÊNCIA</p>
            <h2>{c.intro}</h2>
            <p>{c.text}</p>
          </section>
          <section id="demo-explorar" className="demo-offerings">
            <div className="demo-section-head">
              <h2>{c.section}</h2>
              <Layers size={28} strokeWidth={1} />
            </div>
            <div className="demo-item-grid">
              {c.items.map(([title, description], i) => {
                const Icon = icons[i];
                return (
                  <article key={title}>
                    <div
                      className={"demo-item-art art-" + i}
                      aria-hidden="true"
                    >
                      <Icon size={55} strokeWidth={0.7} />
                      <span>0{i + 1}</span>
                    </div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <a href="#demo-contato">
                      Conhecer possibilidades <ArrowUpRight size={14} />
                    </a>
                  </article>
                );
              })}
            </div>
            <p className="demo-example-note">
              Conteúdo ilustrativo para demonstrar a experiência de navegação.
              Não representa um estabelecimento ou serviço real.
            </p>
          </section>
          <section id="demo-contato" className="demo-conversion">
            <p className="demo-kicker">DA INSPIRAÇÃO AO SEU PROJETO</p>
            <h2>{c.cta}</h2>
            <p>{c.end}</p>
            <Link href="/#contato" className="demo-button">
              Conversar com a JVS dev <ArrowUpRight size={17} />
            </Link>
          </section>
          <div className="demo-bottom">
            <span>{project.name} · Conceito autoral</span>
            <Link href="/#projetos">
              Explore outros projetos <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
