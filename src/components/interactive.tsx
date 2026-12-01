"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X, MessageCircle, Check } from "lucide-react";
import { services } from "@/lib/site";
import {
  getWhatsAppNumber,
  createInquiryMessage,
  createWhatsAppUrl,
} from "@/lib/whatsapp";
export function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={reduced ? undefined : { opacity: [0.65, 1], y: [12, 0] }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}
export function Navbar() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const labels = ["Início", "Serviços", "Projetos", "Sobre", "Contato"];
  const hrefs = [
    "/#inicio",
    "/#servicos",
    "/#projetos",
    "/#sobre",
    "/#contato",
  ];
  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="shell nav-inner">
        <Link href="/#inicio" aria-label="JVS dev — início" className="logo">
          JVS<span>dev</span>
          <i />
        </Link>
        <nav aria-label="Navegação principal" className="desktop-nav">
          {labels.map((x, i) => (
            <Link key={x} href={hrefs[i]}>
              {x}
            </Link>
          ))}
        </nav>
        <Link className="nav-quote" href="/#contato">
          Solicitar orçamento <ArrowUpRight size={15} />
        </Link>
        <button
          type="button"
          className="menu-toggle"
          ref={menuButton}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          className="mobile-nav"
          aria-label="Navegação mobile"
        >
          {labels.map((x, i) => (
            <Link key={x} onClick={() => setOpen(false)} href={hrefs[i]}>
              {x}
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
function whatsappNumber() {
  return getWhatsAppNumber(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);
}
export function ContactForm() {
  const [status, setStatus] = useState("");
  return (
    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const name = String(data.get("name") || "").trim();
        const company = String(data.get("company") || "").trim();
        const project = String(data.get("project") || "").trim();
        const phone = String(data.get("phone") || "").replace(/\D/g, "");
        if (
          name.length < 2 ||
          company.length < 2 ||
          project.length < 10 ||
          phone.length < 10 ||
          phone.length > 15
        ) {
          setStatus(
            "Revise os dados: nome e empresa precisam de pelo menos 2 caracteres, WhatsApp de 10 a 15 dígitos e descrição de pelo menos 10 caracteres.",
          );
          return;
        }
        const number = whatsappNumber();
        if (!number) {
          setStatus(
            "O WhatsApp comercial ainda não está disponível. Seus dados não foram enviados. Tente novamente em breve.",
          );
          return;
        }
        const msg = createInquiryMessage({
          name,
          company,
          phone: String(data.get("phone")),
          service: String(data.get("service")),
          budget: String(data.get("budget") || ""),
          project,
        });
        const url = createWhatsAppUrl(number, msg);
        if (url) window.location.assign(url);
        setStatus(
          "Abrindo o WhatsApp. Revise a mensagem e toque em enviar para concluir o contato.",
        );
      }}
    >
      <div className="form-grid">
        <label>
          Seu nome
          <input
            name="name"
            placeholder="Como podemos chamar você?"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
          />
        </label>
        <label>
          Nome da empresa
          <input
            name="company"
            placeholder="Sua empresa ou marca"
            autoComplete="organization"
            required
            minLength={2}
            maxLength={150}
          />
        </label>
        <label>
          WhatsApp
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            placeholder="(12) 99999-9999"
            autoComplete="tel"
            required
            pattern=".{10,24}"
            maxLength={24}
          />
        </label>
        <label>
          Serviço desejado
          <select name="service" required defaultValue="">
            <option value="" disabled>
              Selecione uma opção
            </option>
            {services.map((s) => (
              <option key={s.title}>{s.title}</option>
            ))}
            <option>Quero conversar sobre uma ideia</option>
          </select>
        </label>
      </div>
      <label>
        Orçamento estimado <span>(opcional)</span>
        <input
          name="budget"
          placeholder="Um valor ou faixa que você tem em mente"
          maxLength={100}
        />
      </label>
      <label>
        Conte sobre seu projeto
        <textarea
          name="project"
          placeholder="O que você precisa e o que gostaria de alcançar?"
          required
          minLength={10}
          maxLength={3000}
          rows={4}
        />
      </label>
      <p className="form-note">
        <Check size={13} /> Seus dados serão usados apenas para conversar sobre
        o projeto.
      </p>
      <button className="button primary" type="submit">
        Conversar sobre meu projeto <ArrowUpRight size={18} />
      </button>
      <p className="form-feedback" role="status" aria-live="polite">
        {status}
      </p>
      <p className="form-note">
        O envio abre o WhatsApp com sua mensagem. Nenhum dado é armazenado neste
        site.
      </p>
    </form>
  );
}
export function FloatingWhatsApp() {
  const [notice, setNotice] = useState(false);
  const number = whatsappNumber();
  return (
    <div className="floating-contact">
      {notice && (
        <div className="whatsapp-notice" role="status">
          Nosso WhatsApp ainda não está disponível. Tente novamente em breve.
          <button aria-label="Fechar aviso" onClick={() => setNotice(false)}>
            <X size={15} />
          </button>
        </div>
      )}
      {number ? (
        <Link
          href={
            "https://wa.me/" +
            number +
            "?text=" +
            encodeURIComponent(
              "Olá, JVS dev! Gostaria de conversar sobre um projeto.",
            )
          }
          target="_blank"
          rel="noopener noreferrer"
          className="float-button"
          aria-label="Conversar com a JVS dev no WhatsApp (abre nova aba)"
        >
          <MessageCircle size={23} />
        </Link>
      ) : (
        <button
          onClick={() => setNotice(!notice)}
          className="float-button"
          aria-label="Consultar disponibilidade do WhatsApp"
        >
          <MessageCircle size={23} />
        </button>
      )}
    </div>
  );
}
