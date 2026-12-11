# Manual de identidade da Blue Ocean 2027

A página inicial do projeto é o manual de identidade: um site de rolagem animada, com a abertura
do símbolo, a onda que desce com a página e um capítulo por seção. É JavaScript puro (GSAP, Lenis e Three.js),
ligado ao React por `src/components/Apresentacao.tsx`.

## Onde mudar cada coisa

| Quero mudar | Onde |
|---|---|
| Cores, versões do logo, tamanhos mínimos, tipografia | `lib/brand.js` (todos os capítulos leem daqui) |
| O desenho do logo | `logo.js` (vetores exportados do Figma) |
| O logo antigo do antes e depois | `lib/old-logo.js` |
| O hero e o manifesto do começo | `corpo.html` |
| O texto de um capítulo | `sections/<capítulo>/index.js` |
| A ordem dos capítulos | `sections/index.js` |
| Abertura, menu, onda do hero e rolagem | `main.js`, `logo.js`, `styles.css` |
| Faixas de foto "entre páginas" e trilhos de aplicações | `sections/relevo/` e `sections/aplicacoes/` (um molde para várias seções) |
| Fotos e lâminas do Figma | `public/img/` (mesmo nome de arquivo) |
| Vídeo do mar no hero | `public/video/mar.mp4` |
| Arquivos do kit para baixar | `public/kit/` (e a lista em `lib/kit.js`) |

As regras que todo capítulo segue (estrutura, animações, o que fica preso na tela) estão em
`sections/README.md`.

## Três cuidados

- **Não converta para componentes React.** A apresentação depende da ordem em que a página é
  montada e das animações ligadas à rolagem. O `Apresentacao.tsx` só coloca a marcação na tela e
  importa o `main.js`.
- **O `package.json` marca esta pasta em `sideEffects`.** Sem isso, a compilação de publicação
  descarta o `main.js` (ele não exporta nada) e a página fica parada na abertura. No modo de
  edição o problema não aparece.
- **O `src/styles.css` não carrega o preflight do Tailwind.** A base do manual (fundo, cor do
  texto, entrelinha) fica em `styles.css` desta pasta. Com o preflight, o fundo do manifesto fica
  branco e o texto muda de altura.

## Conteúdo

As aplicações são as lâminas do Figma "BLUE OCEAN" (página BO 2027) exportadas em 2x. A foto
do bordado entre os capítulos é simulação de acabamento (legenda no site).
