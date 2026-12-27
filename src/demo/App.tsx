import { type ReactNode, useEffect, useState } from "react";
import { type Humor, type Pelo, RostoGato } from "../gato";
import { CardDeEstudo } from "./Card";

const REPO = "https://github.com/esdrasrenan/gato-provy";

const HUMORES = [
  { id: "livre", nome: "Livre" },
  { id: "dormindo", nome: "Dormindo" },
  { id: "acordado", nome: "Acordado" },
  { id: "estudando", nome: "Estudando" },
  { id: "feliz", nome: "Comemorando" },
] as const;
const PELOS: { id: Pelo; nome: string }[] = [
  { id: "provy", nome: "Provy" },
  { id: "frajola", nome: "Frajola" },
  { id: "caramelo", nome: "Caramelo" },
  { id: "siames", nome: "Siamês" },
  { id: "cinza", nome: "Cinza" },
];
const CORES = [
  { id: "amarelo", nome: "Amarelo" },
  { id: "rosa", nome: "Rosa" },
  { id: "vermelho", nome: "Vermelho" },
  { id: "azul", nome: "Azul" },
  { id: "verde", nome: "Verde" },
];

export function App() {
  const estreita = useMedia("(max-width: 759px)");
  const [escuro, setEscuro] = useState(() => matchMedia("(prefers-color-scheme: dark)").matches);
  const [cor, setCor] = useState("amarelo");
  const [pelo, setPelo] = useState<Pelo>("provy");
  const [humor, setHumor] = useState<Humor | "livre">("livre");

  useEffect(() => {
    document.documentElement.dataset.tema = escuro ? "escuro" : "claro";
    document.documentElement.dataset.cor = cor;
  }, [escuro, cor]);

  const gato = {
    pelo,
    fixo: humor === "livre" ? undefined : humor,
    aoSoltar: () => setHumor("livre"),
  };

  return (
    <>
      <header className="barra">
        <span className="marca">
          <RostoGato pelo={pelo} simples className="rosto" />
          Gato do Provy
        </span>
        <button type="button" className="discreto" onClick={() => setEscuro(!escuro)}>
          {escuro ? "Tema claro" : "Tema escuro"}
        </button>
        <a className="discreto" href={REPO}>
          Ver código
        </a>
      </header>

      <main>
        <h1>Um gato que estuda junto</h1>
        <p className="abertura">
          {estreita
            ? "Toque nele, faça carinho com o dedo ou comece um foco."
            : "Chegue perto, faça carinho, clique nele ou comece um foco."}
        </p>

        <CardDeEstudo key={estreita ? "celular" : "computador"} compacto={estreita} {...gato} />

        <div className="controles">
          <Escolha titulo="Humor" nome="humor" opcoes={HUMORES} valor={humor} aoMudar={setHumor} />
          <Escolha titulo="Pelo" nome="pelo" opcoes={PELOS} valor={pelo} aoMudar={setPelo}>
            {(id) => <RostoGato pelo={id} simples />}
          </Escolha>
          <Escolha titulo="Cor" nome="cor" opcoes={CORES} valor={cor} aoMudar={setCor}>
            {(id) => <span className="amostra" data-cor={id} />}
          </Escolha>
        </div>

        {!estreita && (
          <section className="celular">
            <div>
              <h2>No celular, ele senta no card</h2>
              <p>
                O gato usa o vazio ao lado da saudação. O texto e os botões ficam com a largura
                toda, e o card não cresce por causa dele.
              </p>
              <p>No toque, ele acorda, recebe carinho com o dedo e comemora do mesmo jeito.</p>
            </div>
            <div className="aparelho">
              <CardDeEstudo compacto {...gato} />
              <div className="tarefas" aria-hidden="true">
                <b>Tarefas de hoje</b>
                <span>Resumir o capítulo de embeddings</span>
                <span>Refazer as questões erradas</span>
                <span>Assistir à aula de ajuste fino</span>
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}

function Escolha<T extends string>({
  titulo,
  nome,
  opcoes,
  valor,
  aoMudar,
  children,
}: {
  titulo: string;
  nome: string;
  opcoes: readonly { id: T; nome: string }[];
  valor: T;
  aoMudar: (v: T) => void;
  /** Desenho no lugar do texto. O nome continua valendo para leitor de tela e como dica. */
  children?: (id: T) => ReactNode;
}) {
  return (
    <fieldset className={children ? "escolha figuras" : "escolha"}>
      <legend>{titulo}</legend>
      <div>
        {opcoes.map((o) => (
          <label key={o.id} title={children && o.nome}>
            <input
              type="radio"
              name={nome}
              checked={valor === o.id}
              onChange={() => aoMudar(o.id)}
              aria-label={o.nome}
            />
            {children ? children(o.id) : o.nome}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function useMedia(consulta: string) {
  const [vale, setVale] = useState(() => matchMedia(consulta).matches);
  useEffect(() => {
    const m = matchMedia(consulta);
    const mudar = () => setVale(m.matches);
    mudar();
    m.addEventListener("change", mudar);
    return () => m.removeEventListener("change", mudar);
  }, [consulta]);
  return vale;
}
