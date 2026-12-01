import { ArrowUpRight, Menu } from "lucide-react";
export function Mockup({
  theme = "coast",
  phone = false,
}: {
  theme?: string;
  phone?: boolean;
}) {
  return (
    <div
      className={"mockup " + theme + (phone ? " phone" : "")}
      aria-hidden="true"
    >
      <div className="browser-bar">
        <span />
        <span />
        <span />
        <div>
          {theme === "coast"
            ? "mare.exemplo"
            : theme === "food"
              ? "brasa.exemplo"
              : "vertice.exemplo"}
        </div>
      </div>
      <div className="mock-content">
        <div className="mock-nav">
          <b>
            {theme === "coast"
              ? "maré"
              : theme === "food"
                ? "BRASA"
                : "vértice."}
          </b>
          <span>Sobre &nbsp; Experiências &nbsp; Contato</span>
          <Menu size={12} />
        </div>
        <div className="mock-scene">
          <div className="scene-art">
            <i />
            <i />
            <i />
          </div>
          <div className="mock-copy">
            <small>
              {theme === "coast"
                ? "POUSADA & NATUREZA"
                : theme === "food"
                  ? "FEITO COM FOGO. SERVIDO COM ALMA."
                  : "CONSULTORIA EMPRESARIAL"}
            </small>
            <strong>
              {theme === "coast" ? (
                <>
                  Um respiro.
                  <br />
                  Perto do mar.
                </>
              ) : theme === "food" ? (
                <>
                  A essência
                  <br />
                  está no fogo.
                </>
              ) : (
                <>
                  Seu próximo
                  <br />
                  passo começa aqui.
                </>
              )}
            </strong>
            <span className="mock-cta">
              {theme === "coast"
                ? "Encontre seu refúgio"
                : theme === "food"
                  ? "Explore os sabores"
                  : "Novas possibilidades"}{" "}
              <ArrowUpRight size={10} />
            </span>
          </div>
        </div>
        <div className="mock-bottom">
          <span>
            {theme === "coast"
              ? "Dias leves. Memórias que ficam."
              : theme === "food"
                ? "Ingredientes de origem. Sabor de verdade."
                : "Estratégia que se transforma em resultado."}
          </span>
          <span>↓</span>
        </div>
      </div>
    </div>
  );
}
