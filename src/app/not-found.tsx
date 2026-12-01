import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main-content" className="shell error-page">
      <p className="eyebrow">404 / CAMINHO NÃO ENCONTRADO</p>
      <h1>
        Vamos voltar
        <br />
        ao que importa?
      </h1>
      <p>Esta página não foi encontrada.</p>
      <Link className="button primary" href="/">
        Voltar ao início ↗
      </Link>
    </main>
  );
}
