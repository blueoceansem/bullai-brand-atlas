# Manual de marca da Bullai

A página inicial do projeto é o manual de marca: um site de rolagem animada, com a abertura
do símbolo, o ícone 3D e um capítulo por seção. É JavaScript puro (GSAP, Lenis e Three.js),
ligado ao React por `src/components/Apresentacao.tsx`.

## Onde mudar cada coisa

| Quero mudar | Onde |
|---|---|
| Cores, versões do logo, tamanhos mínimos, tipografia | `lib/brand.js` (todos os capítulos leem daqui) |
| O desenho do logo | `logo.js` (vetores exportados do Figma) |
| O logo antigo do antes e depois | `lib/old-logo.js` |
| A promessa e o manifesto do começo | `corpo.html` |
| O texto de um capítulo | `sections/<capítulo>/index.js` |
| A ordem dos capítulos | `sections/index.js` |
| Abertura, menu, ícone 3D e rolagem | `main.js`, `icon3d.js`, `styles.css` |
| Telas da plataforma (dados de exemplo) | `lib/produto.js` e `sections/produto/mockups.js` |
| Fotos | `public/img/` (mesmo nome de arquivo) |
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

Telas da plataforma com dados fictícios. Fotos de aplicação geradas com IA (legenda
"Simulação" no site). Textos de conceito e manifesto são propostas a validar com o cliente.
