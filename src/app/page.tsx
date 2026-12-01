import Link from "next/link";
import {
  ArrowUpRight,
  ArrowDown,
  Globe,
  MousePointer2,
  UtensilsCrossed,
  Code2,
  ShoppingBag,
  Wrench,
  Check,
  MapPin,
  Plus,
} from "lucide-react";
import { ContactForm, Reveal } from "@/components/interactive";
import { Mockup } from "@/components/mockup";
import { services, projects, faqs, getSiteUrl } from "@/lib/site";
const icons = [
  Globe,
  MousePointer2,
  UtensilsCrossed,
  Code2,
  ShoppingBag,
  Wrench,
];
const steps = [
  [
    "Conversa inicial",
    "Entendemos seu negócio, suas necessidades e seus objetivos.",
  ],
  ["Proposta", "Apresentamos uma solução adequada ao seu orçamento."],
  [
    "Desenvolvimento",
    "Construímos seu projeto com acompanhamento e validação.",
  ],
  ["Publicação", "Entregamos seu projeto pronto para entrar no ar."],
];
export default function Home() {
  const url = getSiteUrl();
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "JVS dev",
    description:
      "Desenvolvimento de sites profissionais e sistemas personalizados em Caraguatatuba, com atendimento em todo o Brasil.",
    ...(url ? { url: url.origin } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Caraguatatuba",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    areaServed: { "@type": "Country", name: "Brasil" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Soluções digitais",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.description,
        },
      })),
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\u003c"),
        }}
      />
      <main id="main-content">
        <section id="inicio" className="hero shell">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> DESIGN COM PROPÓSITO. CÓDIGO COM
              PRECISÃO.
            </p>
            <h1>
              Seu negócio merece uma presença digital <span>à altura.</span>
            </h1>
            <p className="hero-description">
              Desenvolvemos sites, sistemas e experiências digitais que conectam
              empresas aos seus clientes. Tecnologia, design e estratégia em um
              só lugar.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#contato">
                Solicitar orçamento <ArrowUpRight size={18} />
              </a>
              <a className="text-link" href="#servicos">
                Conhecer nossos serviços <ArrowDown size={16} />
              </a>
            </div>
            <p className="location">
              <MapPin size={13} /> Caraguatatuba, SP <span>—</span> Atendimento
              em todo o Brasil.
            </p>
          </div>
          <Reveal className="hero-visual">
            <div className="visual-label">
              <span>IDEIAS QUE GANHAM FORMA</span>
              <span>JVS / 001</span>
            </div>
            <div className="hero-desktop">
              <Mockup />
            </div>
            <div className="hero-phone">
              <Mockup theme="food" phone />
            </div>
            <div className="visual-caption">
              <span className="tiny-cross">+</span> Cada negócio, uma
              experiência única.
            </div>
            <div className="visual-grid" />
          </Reveal>
          <div className="hero-foot">
            <span>DO PRIMEIRO CLIQUE À PRÓXIMA CONQUISTA.</span>
            <a href="#servicos" aria-label="Explorar serviços">
              <ArrowDown size={18} />
            </a>
            <span>TECNOLOGIA QUE APROXIMA.</span>
          </div>
        </section>
        <div className="specialties">
          <div className="shell">
            <span>ESTRATÉGIA</span>
            <i /> <span>DESIGN</span>
            <i />
            <span>DESENVOLVIMENTO</span>
            <i />
            <span>EXPERIÊNCIA</span>
            <i />
            <span>RESULTADO</span>
          </div>
        </div>
        <section id="servicos" className="section shell">
          <Reveal>
            <div className="section-heading">
              <div>
                <p className="eyebrow">01 / O QUE FAZEMOS</p>
                <h2>
                  Soluções digitais
                  <br />
                  para <span>negócios reais.</span>
                </h2>
              </div>
              <p>
                Do seu primeiro site à ferramenta que simplifica a operação.
                Encontramos a tecnologia que faz sentido para você.
              </p>
            </div>
          </Reveal>
          <div className="service-grid">
            {services.map((s, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={s.title}>
                  <article className="service">
                    <div className="service-top">
                      <Icon size={25} strokeWidth={1.3} />
                      <span>0{i + 1}</span>
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                    <a
                      href="#contato"
                      aria-label={"Conversar sobre " + s.title}
                    >
                      Vamos conversar <ArrowUpRight size={16} />
                    </a>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>
        <section id="projetos" className="section projects-section">
          <div className="shell">
            <Reveal>
              <div className="section-heading">
                <div>
                  <p className="eyebrow">02 / POSSIBILIDADES NA PRÁTICA</p>
                  <h2>
                    Design que impressiona.
                    <br />
                    <span>Tecnologia que funciona.</span>
                  </h2>
                </div>
                <p>
                  Explore o que podemos construir juntos. Projetos conceituais
                  para visualizar novas possibilidades para o seu negócio.
                </p>
              </div>
            </Reveal>
            <div className="project-grid">
              {projects.map((p, i) => (
                <Reveal key={p.slug} className={"project-card project-" + i}>
                  <Link
                    href={"/projetos/" + p.slug}
                    className={"project-preview " + p.theme}
                    aria-label={"Explorar demonstração conceitual " + p.name}
                  >
                    <span className="concept-label">
                      DEMONSTRAÇÃO CONCEITUAL
                    </span>
                    <div className="project-browser">
                      <Mockup theme={p.theme} />
                    </div>
                    <span className="project-open">
                      <ArrowUpRight size={23} />
                    </span>
                  </Link>
                  <div className="project-meta">
                    <div>
                      <span className="project-category">{p.category}</span>
                      <h3>
                        <Link href={"/projetos/" + p.slug}>{p.name}</Link>
                      </h3>
                    </div>
                    <span className="project-number">/ 0{i + 1}</span>
                  </div>
                  <p>{p.description}</p>
                  <Link className="text-link" href={"/projetos/" + p.slug}>
                    Explorar conceito <ArrowUpRight size={15} />
                  </Link>
                </Reveal>
              ))}
            </div>
            <p className="portfolio-note">
              Projetos autorais demonstrativos. As marcas e interfaces
              apresentadas são conceitos, sem vínculo com clientes reais.
            </p>
          </div>
        </section>
        <section className="section shell differences">
          <Reveal>
            <p className="eyebrow">03 / NOSSA FORMA DE PENSAR</p>
            <h2>
              Mais do que desenvolver.
              <br />
              <span>Entender o seu negócio.</span>
            </h2>
            <p className="section-intro">
              Um bom projeto começa com as perguntas certas. A tecnologia vem
              para transformar as respostas em algo útil.
            </p>
            <a href="#contato" className="text-link">
              Conte sua ideia <ArrowUpRight size={17} />
            </a>
          </Reveal>
          <div className="difference-list">
            {[
              "Desenvolvimento personalizado",
              "Design responsivo",
              "Performance e velocidade",
              "Otimização para mecanismos de busca",
              "Integração com WhatsApp",
              "Atendimento direto com o desenvolvedor",
              "Suporte após a entrega, conforme contratação",
            ].map((x, i) => (
              <div key={x}>
                <span className="difference-index">0{i + 1}</span>
                <h3>{x}</h3>
                <Check size={17} />
              </div>
            ))}
          </div>
        </section>
        <section className="section process-section">
          <div className="shell">
            <p className="eyebrow">04 / DO OLÁ AO SITE NO AR</p>
            <div className="section-heading">
              <h2>
                Um caminho claro.
                <br />
                <span>Em cada etapa.</span>
              </h2>
              <p>
                Você participa das decisões. Nós cuidamos de transformar o
                combinado em um projeto bem construído.
              </p>
            </div>
            <div className="process-grid">
              {steps.map(([title, description], i) => (
                <Reveal key={title}>
                  <article>
                    <div className="step-number">
                      0{i + 1}
                      <ArrowUpRight size={21} />
                    </div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section id="sobre" className="section shell about-section">
          <Reveal className="about-art">
            <div className="about-art-top">
              <span>TECNOLOGIA COM IDENTIDADE</span>
              <span>↗</span>
            </div>
            <div className="about-wordmark">
              JVS<span>dev</span>
              <i />
            </div>
            <div className="about-art-bottom">
              <span>
                DO LITORAL NORTE.
                <br />
                PARA ONDE SUA IDEIA FOR.
              </span>
              <Code2 size={26} />
            </div>
          </Reveal>
          <Reveal className="about-copy">
            <p className="eyebrow">05 / QUEM ESTÁ POR TRÁS</p>
            <h2>
              Tecnologia feita por pessoas,
              <br />
              <span>para pessoas.</span>
            </h2>
            <p>
              A JVS dev nasceu com o propósito de aproximar empresas da
              tecnologia por meio de soluções digitais acessíveis, eficientes e
              personalizadas.
            </p>
            <p>
              Com experiência no desenvolvimento de aplicações web, sistemas de
              gestão e soluções corporativas, buscamos transformar necessidades
              reais em produtos digitais que fazem a diferença no dia a dia dos
              nossos clientes.
            </p>
            <p>
              Estamos no Litoral Norte de São Paulo e atendemos empresas de todo
              o Brasil.
            </p>
            <div className="about-location">
              <MapPin size={18} />
              <span>
                Criação de sites em Caraguatatuba.
                <br />
                <strong>Conexões sem limite de distância.</strong>
              </span>
            </div>
          </Reveal>
        </section>
        <section className="section shell faq-section">
          <div>
            <p className="eyebrow">06 / ANTES DE COMEÇAR</p>
            <h2>
              Boas perguntas.
              <br />
              <span>Respostas claras.</span>
            </h2>
            <p className="section-intro">
              Ficou com alguma dúvida?
              <br />A conversa pode começar por ela.
            </p>
            <a href="#contato" className="text-link">
              Fale com a gente <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="faq-list">
            {faqs.map(([q, a]) => (
              <details key={q} name="faq">
                <summary>
                  {q}
                  <Plus size={19} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="contato" className="contact-section">
          <div className="shell contact-layout">
            <div className="contact-copy">
              <p className="eyebrow">
                <span className="status-dot" /> SEU PRÓXIMO PROJETO COMEÇA AQUI
              </p>
              <h2>
                Vamos tirar
                <br />
                sua ideia
                <br />
                <span>do papel?</span>
              </h2>
              <p>
                Conte um pouco sobre seu negócio e descubra como podemos ajudar.
              </p>
              <div className="contact-detail">
                <ArrowUpRight size={35} strokeWidth={1} />
                <span>
                  Uma conversa direta.
                  <br />
                  Uma solução pensada para você.
                </span>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
    </>
  );
}
