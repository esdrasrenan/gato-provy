# Gato do Provy

Um mascote animado em React para o card de estudo do [Provy](https://provyapp.com). Ele dorme quando não há nada para estudar, acorda quando você chega, recebe carinho, abre o notebook durante o foco e comemora de capelo e bandeira quando você termina. O traço, as cores e os objetos do fundo seguem as telas de boas-vindas do app.

**[Abrir a demonstração](https://esdrasrenan.github.io/gato-provy/)** (funciona no celular)

![O gato dorme sobre uma pilha de livros, acorda, recebe carinho, comemora de capelo e estuda no notebook durante o foco](docs/computador.webp)

## No celular

Ele senta na borda de cima do card, no vazio ao lado da saudação. Um morrinho da cor do card nasce atrás dele, o texto e os botões ficam com a largura toda, e o card não cresce por causa disso.

<img src="docs/celular.webp" width="390" alt="No celular, o gato fica sentado na borda do card de estudo e responde ao toque">

## Levar para o seu app

1. Copie a pasta [`src/gato`](src/gato) para o projeto. Ela só precisa do React, sem nenhuma outra biblioteca.
2. Use no card:

```tsx
import { CenaDoGato, Fundo, useGato } from "./gato";

function EstudoDeHoje({ emFoco }: { emFoco: boolean }) {
  const gato = useGato({ estudando: emFoco });

  return (
    <section {...gato.area} style={{ position: "relative" }}>
      <Fundo />
      {/* título e botões */}
      <CenaDoGato
        humor={gato.humor}
        livros={[{ titulo: "Biologia" }, { titulo: "Química" }, { titulo: "Redação" }]}
        aoTocar={gato.comemorar}
      />
    </section>
  );
}
```

Chame `gato.comemorar()` quando algo der certo: uma tarefa concluída, o fim de um foco, a meta do dia.

Para a versão do celular, não passe `livros` e encoste a base da cena na borda de cima do card. O exemplo completo está em [`src/demo/Card.tsx`](src/demo/Card.tsx).

### Pedir para o Claude

> Quero colocar o mascote de https://github.com/esdrasrenan/gato-provy no card de estudo do meu app. Leia o README, a pasta `src/gato` e o exemplo em `src/demo/Card.tsx`. Copie `src/gato` para o projeto e ligue o gato ao que já existe: ele estuda enquanto o cronômetro de foco roda e comemora quando uma tarefa é concluída. No computador, use a pilha com as minhas matérias. No celular, use a versão sem livros, sentada na borda do card. Mantenha as minhas cores e não mude o resto da página.

## Opções

| Em `CenaDoGato` | O que faz |
| --- | --- |
| `humor` | `dormindo`, `acordado`, `estudando` ou `feliz`. O `useGato` escolhe sozinho |
| `pelo` | `provy`, `frajola`, `caramelo`, `siames` ou `cinza` |
| `livros` | Até três, de cima para baixo. Com `aoAbrir`, o livro vira botão |
| `aoTocar` | Clique ou toque no gato |

| Variável de CSS | O que muda |
| --- | --- |
| `--gato-destaque` | O amarelo: olhos, detalhes e fundo do card. Os tons claros saem dele |
| `--gato-acento` | O laranja: livro de cima, base do notebook, mastro da bandeira |
| `--gato-escala` | Tamanho: `1` são 320 px de largura |
| `--gato-fonte` | Fonte dos textos nos livros e nos adesivos |
| `--gato-adesivo` | Cor do contorno em volta das peças, branco por padrão |

Para só o rosto (avatar, ícone de menu, tela vazia), use `RostoGato`. Abaixo de uns 40 px, passe `simples` para tirar as bochechas e a boca.

A animação para quando o gato sai da tela e respeita a preferência de movimento reduzido do sistema.

## Rodar aqui

```sh
bun install
bun run dev
```

## Licença

Código sob [MIT](LICENSE): pode usar, mudar e publicar. A licença vale para o código. O gato, a identidade visual e o nome são do Provy: o desenho daqui foi refeito em SVG a partir das telas do app, e este repositório é uma sugestão, não um projeto oficial.
