# Instruções para agentes de IA

React 19 + Vite 8, JavaScript (JSX), sem TypeScript e sem framework de CSS. `npm run dev` para desenvolver, `npm run build` gera `dist/index.html` único (vite-plugin-singlefile, `base: './'`) que abre via file:// e sobe em hospedagem estática. Fotos ficam em `public/img/` e são referenciadas como `img/arquivo.webp`.

Animação: GSAP 3.15 (plugins registrados em `src/lib/movimento.js`: ScrollTrigger, SplitText, Flip, Draggable, InertiaPlugin, MotionPathPlugin) com `useGSAP` em cada seção, sempre com `scope` para a limpeza funcionar. Rolagem suave com Lenis em `src/lib/rolagem.js` (sincronizado com o ScrollTrigger; links `#secao` passam por ele). Fontes locais no topo de `src/estilo.css`, só o subconjunto latino: Big Shoulders Display (títulos, `--f-titulo`) e Archivo com eixo de largura (texto, `--f-texto`; `font-stretch: 118%` nos rótulos e 125% nas palavras de destaque).

## Onde fica cada coisa
- `index.html`: SEO, JSON-LD `MedicalBusiness` e o script do `<head>` que põe `js`, `calmo` (prefers-reduced-motion) e `abrindo` (abertura, 1x por sessão via `sessionStorage.largada`; some em 4 s se o JS não subir).
- `src/config.js`: todo o conteúdo editável (`CONFIG`) e `linkWa(msg)`.
- `src/App.jsx`: ordem das seções, Lenis e botões magnéticos (`src/lib/magnetico.js`).
- `src/secoes/*.jsx`: uma seção por arquivo, cada uma com as próprias animações.
- `src/estilo.css`: tokens no `:root` (`--giz`, `--nanquim`, `--cobalto`, `--brasa`, `--cinza`); o bloco "React + GSAP: peças novas" no fim tem o que é específico das animações.

## Mapa das seções e do movimento
| Seção | Arquivo | Movimento |
|---|---|---|
| Abertura | `Largada.jsx` | luzes de largada, "Às suas marcas / Prontos / Já!", raias disparam, cortina sai; libera `largadaPronta` junto com a cortina, para o hero já ir entrando |
| Topo | `Topo.jsx` | some ao descer, volta ao subir, barra de progresso da página |
| Hero | `Hero.jsx` | linhas do título sobem, raias se desenham, foto revela, placar conta; na rolagem as linhas correm em sentidos opostos |
| Faixa | `Faixa.jsx` | loop que acelera, inverte e inclina com a velocidade da rolagem |
| Modalidades | `Modalidades.jsx` | >=1024 px: seção presa e cartões correm na horizontal; filtro com Flip; celular: entrada em lote |
| Temporada | `Temporada.jsx` | presa; a rolagem passa pelas 4 fases (com snap), nomes gigantes das fases correm no fundo, barras mudam com mola e mostram quanto subiram ou desceram, texto reescreve palavra por palavra; o cursor rola até a fase |
| Como funciona | `Voltas.jsx` | >=961 px: presa, ponto dá a volta na pista oval e acende cada passo; celular: lista com linha |
| Bioimpedância | `Bio.jsx` | foto abre em clip-path com a rolagem, barra cresce em partes |
| Planos | `Planos.jsx` | cartões entram girando, barra de distância de cada plano enche |
| Relatos | `Relatos.jsx` | arrastar com inércia (Draggable) ou setas |
| Quem atende | `Sobre.jsx` | foto abre de cima para baixo |
| Dúvidas | `Duvidas.jsx` | acordeão com altura animada |
| Contato | `Contato.jsx` | cartão azul abre até as bordas, título palavra por palavra |
| Rodapé | `Rodape.jsx` | nome gigante letra por letra e deslizando |

## Regras
1. Responsivo: confira em 390, 768 e 1440 px, sem rolagem horizontal. Seções presas usam `gsap.matchMedia`.
2. Acessibilidade: skip link, `aria-labelledby` nas seções, `aria-pressed` nos filtros, nas fases e na composição, `role="radiogroup"` no formato, `aria-expanded` no menu e nas dúvidas, foco visível, alvos de 44 px, alt em toda foto com conteúdo. Com `html.calmo`, nenhuma animação roda e tudo aparece no estado final.
3. Toda animação de entrada usa `from` ou `fromTo`: o estado final é o do CSS/React.
4. Não anime com GSAP um texto que o React também escreve (o React perde o nó). Para números que mudam com estado, anime um objeto e escreva no `onUpdate`.
5. Imagens novas: WebP até 250 KB, com `width`/`height` e `loading="lazy"` fora da primeira dobra. Ícones só em SVG; nada de emoji.
6. Ética do CFN: sem promessa de resultado, sem antes e depois, sem preço como chamariz, sem marca de suplemento, relatos só reais e autorizados. Nome e CRN no rodapé.
7. WhatsApp só no `CONFIG` de `src/config.js`.
