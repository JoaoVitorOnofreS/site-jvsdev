import Link from "next/link";
import localFont from "next/font/local";
import type { Metadata } from "next";
import { Navbar, FloatingWhatsApp } from "@/components/interactive";
import { services, getSiteUrl } from "@/lib/site";
import "./globals.css";
const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  variable: "--font-manrope",
  display: "swap",
  weight: "400 800",
});
const siteUrl = getSiteUrl();
export const metadata: Metadata = {
  metadataBase: siteUrl ?? new URL("http://localhost:3000"),
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
  title: {
    default: "JVS dev — Criação de sites em Caraguatatuba e soluções digitais",
    template: "%s | JVS dev",
  },
  description:
    "Sites profissionais, landing pages e sistemas personalizados. Desenvolvimento de sites no Litoral Norte e em São Paulo, com atendimento em todo o Brasil.",
  openGraph: {
    title: "JVS dev — Presença digital à altura do seu negócio",
    description:
      "Design, tecnologia e estratégia. Sites e sistemas feitos para negócios reais.",
    locale: "pt_BR",
    type: "website",
    siteName: "JVS dev",
    ...(siteUrl
      ? {
          url: siteUrl.origin,
          images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "JVS dev — Tecnologia com propósito",
    description:
      "Sites profissionais e sistemas personalizados para empresas de todo o Brasil.",
  },
  robots: { index: Boolean(siteUrl), follow: true },
  category: "technology",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={manrope.variable}>
      <body>
        <Link className="skip-link" href="#main-content">
          Pular para o conteúdo
        </Link>
        <Navbar />
        {children}
        <footer className="footer">
          <div className="shell">
            <div className="footer-grid">
              <div>
                <Link
                  href="/#inicio"
                  className="logo"
                  aria-label="JVS dev início"
                >
                  JVS<span>dev</span>
                  <i />
                </Link>
                <p>
                  Design com propósito.
                  <br />
                  Tecnologia para ir além.
                </p>
                <span className="footer-location">
                  Caraguatatuba — São Paulo
                  <br />
                  Atendimento em todo o Brasil.
                </span>
              </div>
              <div>
                <h2>Navegue</h2>
                <Link href="/#inicio">Início</Link>
                <Link href="/#servicos">Serviços</Link>
                <Link href="/#projetos">Projetos</Link>
                <Link href="/#sobre">Sobre</Link>
                <Link href="/#contato">Contato</Link>
              </div>
              <div>
                <h2>O que construímos</h2>
                {services.map((s) => (
                  <Link key={s.title} href="/#servicos">
                    {s.title}
                  </Link>
                ))}
              </div>
              <div>
                <h2>Uma ideia em mente?</h2>
                <p>
                  Vamos encontrar o melhor
                  <br />
                  caminho para o seu projeto.
                </p>
                <Link className="footer-cta" href="/#contato">
                  Vamos conversar ↗
                </Link>
              </div>
            </div>
            <div className="footer-bottom">
              <span>
                © {new Date().getFullYear()} JVS dev. Todos os direitos
                reservados.
              </span>
              <span>Desenvolvimento web em São Paulo, para todo o Brasil.</span>
            </div>
          </div>
        </footer>
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
