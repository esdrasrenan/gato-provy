import { useEffect, useState } from "react";
import { CenaDoGato, Fundo, type Humor, type Pelo, useGato } from "../gato";

const LIVROS = [
  { titulo: "IA e machine learning" },
  { titulo: "IA generativa" },
  { titulo: "Modelos de base" },
];

/** O card de estudo, só com o necessário para o gato ter o que fazer. */
export function CardDeEstudo({
  pelo,
  fixo,
  aoSoltar,
  compacto = false,
}: {
  pelo: Pelo;
  /** Humor escolhido nos controles. Sem ele, o gato reage sozinho. */
  fixo?: Humor;
  aoSoltar?: () => void;
  /** No celular ele senta na borda de cima do card, e o conteúdo fica com a largura toda. */
  compacto?: boolean;
}) {
  const [foco, setFoco] = useState(false);
  const gato = useGato({ estudando: foco });

  const comecar = () => {
    aoSoltar?.();
    setFoco(true);
  };
  const concluir = () => {
    aoSoltar?.();
    setFoco(false);
    gato.comemorar();
  };
  const carinho = () => {
    aoSoltar?.();
    gato.comemorar();
  };

  const cena = (
    <CenaDoGato
      humor={fixo ?? gato.humor}
      pelo={pelo}
      livros={compacto ? undefined : LIVROS}
      aoTocar={carinho}
    />
  );

  return (
    <div className={compacto ? "area compacta" : "area"} {...gato.area}>
      {compacto && (
        <div className="topo">
          <div>
            <p className="saudacao">{saudacao()}</p>
            <p className="data">{hoje()}</p>
          </div>
          {cena}
        </div>
      )}
      <section className="card" aria-label="Estudo de hoje">
        <Fundo />
        <h3 className="rotulo">Estudo de hoje</h3>
        <div className="conteudo">
          {foco ? (
            <>
              <p className="apoio">Em foco</p>
              <Cronometro />
              <button type="button" className="botao" onClick={concluir}>
                Concluir
              </button>
            </>
          ) : (
            <>
              <p className="titulo">Sem matérias para hoje</p>
              <p className="apoio">Que tal um foco livre?</p>
              <button type="button" className="botao" onClick={comecar}>
                Iniciar foco
              </button>
            </>
          )}
        </div>
        {!compacto && cena}
      </section>
    </div>
  );
}

function Cronometro() {
  const [s, setS] = useState(0);
  useEffect(() => {
    const inicio = Date.now();
    const id = setInterval(() => setS(Math.floor((Date.now() - inicio) / 1000)), 250);
    return () => clearInterval(id);
  }, []);
  const texto = [Math.floor(s / 60), s % 60].map((n) => String(n).padStart(2, "0")).join(":");
  return (
    <p className="cronometro" role="timer" aria-label={texto}>
      {[...texto].map((c, i) => (
        // Cada algarismo ocupa a mesma largura, para o relógio não tremer a cada segundo.
        <span key={i} aria-hidden="true" data-separador={c === ":" || undefined}>
          {c}
        </span>
      ))}
    </p>
  );
}

function saudacao() {
  const h = new Date().getHours();
  return h < 5 ? "Boa madrugada" : h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";
}

function hoje() {
  return new Date().toLocaleDateString("pt-BR", { day: "numeric", month: "long" });
}
