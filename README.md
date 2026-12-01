# Caio Lemos: site de nutrição esportiva (React)

Site de uma página para o consultório (fictício) de nutrição esportiva do Caio Lemos, em Volta Redonda (RJ) e online. Visual de placar e pista: títulos condensados enormes, raias, uma abertura "Às suas marcas, prontos, já!" e animações ligadas à rolagem.

Feito em React 19 + Vite, com GSAP (ScrollTrigger, SplitText, Flip, Draggable, MotionPath) e Lenis para a rolagem suave.

## Rodar no computador
Precisa do Node 18 ou mais novo.

```
npm install
npm run dev
```

Abre em http://localhost:5173 e recarrega sozinho quando você salva um arquivo.

## Gerar a versão final
```
npm run build
```

Sai tudo em `dist/`: um `index.html` com o código e as fontes embutidos, mais a pasta `img/`. Esse `index.html` abre com dois cliques, sem servidor, e a pasta `dist/` sobe em qualquer hospedagem estática. Na Vercel, importe o repositório: ela reconhece o Vite sozinha (build `npm run build`, saída `dist`).

## O que trocar antes de publicar
1. `src/config.js`, bloco `CONFIG`: WhatsApp (linha TROCAR), Instagram, endereço, CRN (em `ficha`), placar, modalidades, planos, fases da temporada, passos, bioimpedância, relatos, dúvidas e horários.
2. `index.html`: título, descrição, Open Graph e o JSON-LD (telefone, endereço). Quando tiver domínio, coloque `<link rel="canonical">` e a URL absoluta no `og:image`.
3. `public/img/`: troque as fotos de banco pelas reais, mantendo os nomes (WebP até 250 KB). A seção "Quem atende" usa `pista.webp` provisoriamente: troque pela foto do Caio em `src/secoes/Sobre.jsx`.
4. Logo: `public/img/logo.svg`, `public/favicon.svg` e o SVG em `src/secoes/Topo.jsx` (`Marca`).

## A abertura
Aparece uma vez por sessão (fica salvo no `sessionStorage`). Para ver de novo: aba anônima, ou `sessionStorage.clear()` no console e recarregar. Clique ou qualquer tecla pula. Quem tem "reduzir movimento" ligado no sistema não vê abertura nem animação nenhuma.

## Ética profissional (CFN)
Sem promessa de resultado, sem fotos de antes e depois, sem preço como chamariz e sem indicar marca de suplemento. Os relatos do modelo são ilustrativos: publique só relatos reais, com autorização por escrito. Nome e CRN sempre visíveis no rodapé. Confira a resolução vigente do CFN sobre publicidade antes de publicar.
