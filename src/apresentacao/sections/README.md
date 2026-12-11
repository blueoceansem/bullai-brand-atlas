# Seções do site · contrato

O site é uma página só. O hero e o manifesto vivem na casca (`src/index.html`, `src/main.js`).
Todo o resto é uma **seção**: uma pasta em `src/sections/<id>/` com um módulo JS e um CSS.
A ordem das seções está em `src/sections/index.js`.

## 1. Como ver a sua seção

```bash
node build.mjs --section <id>                                   # gera dist/preview-<id>.html
node tools/shot.mjs --section <id> --out <pasta> --strips       # fotos em tiras (desktop 1440×900)
node tools/shot.mjs --section <id> --out <pasta> --strips --mobile
node tools/shot.mjs --section <id> --out <pasta> --strips --reduce   # "reduzir movimento"
```

`shot.mjs` imprime um JSON com `errors` (console, rede), `horizontalOverflowPx` e a lista dos PNG.
Abra os PNG com a ferramenta de leitura de imagem e **olhe** o resultado: é assim que se confere.
Outras opções (`--ys`, `--hover`, `--click`, `--w`, `--h`) estão no cabeçalho do arquivo.
Para testar interação (arrastar, teclado, clique em sequência), escreva um script curto com
`tools/pw.mjs` (`serveDist`, `launch`, `openPage`, `scrollTo`). Há um exemplo no topo dele.

A prévia põe 70vh de espaço antes e depois da seção, então dá para ver ela entrar e sair.

**Dentro da página inteira** (menu fixo, grão, ícone 3D, seções vizinhas), sem mexer no `dist/`
que o servidor de desenvolvimento usa: gere a página numa pasta sua e fotografe a partir dela.

```bash
node build.mjs --out <sua-pasta>/dist                                  # página inteira, só para você
node tools/shot.mjs --dist <sua-pasta>/dist --page "index.html?skip#<id>" --out <pasta> --ys <y1,y2,…>
```

Outros motores (o site tem de funcionar no Safari e no Firefox): `--browser webkit` e
`--browser firefox` no `shot.mjs`, ou `launch({ browser: 'webkit' })` no `tools/pw.mjs`.
Entrada com mais de 1 s: use `--wait 3000`, senão a foto sai no meio da animação.

Não rode `node build.mjs` sem `--out` nem `--dev`: há um servidor de desenvolvimento rodando
e outras pessoas editando as outras seções ao mesmo tempo.

## 2. O módulo

`src/sections/<id>/index.js`:

```js
import './<id>.css';
import { lockupSVG } from '../../logo.js';

export default {
  id: '<id>',                       // igual ao id do elemento raiz
  html: `
<section class="sec" id="<id>" data-theme="dark" aria-labelledby="<id>-title">
  <div class="sec__inner">
    <header class="sec__head">
      <p class="eyebrow" data-reveal>04 · Cores</p>
      <h2 class="sec__title" id="<id>-title" data-reveal>Paleta de cores</h2>
    </header>
    …
  </div>
</section>`,
  init({ root, gsap, ScrollTrigger, lenis, reduce, toast, copyText, copyWithToast }) {
    // root = o <section>. Busque elementos SEMPRE a partir de root, nunca de document.
  },
};
```

- `html`: **um único** elemento raiz `<section class="sec" id="<id>" data-theme="…">`.
- `data-theme`: `dark` (padrão), `light` ou `jade`. Define as cores da seção **e** as do menu
  quando a seção passa por baixo dele.
- `init(ctx)` roda uma vez, depois que a fonte carregou. `ctx.reduce` é `true` quando o
  visitante pediu menos movimento.
- A casca chama `init` das seções na ordem do documento. Dentro da sua seção, crie os
  ScrollTriggers também **de cima para baixo**.
- A casca reordena todos os gatilhos pela posição no documento antes de cada `refresh`
  (`sortTriggersTopDown` em `src/main.js`). Um pin recriado por `gsap.matchMedia()` não
  desalinha mais o menu nem as seções seguintes: a seção não precisa cuidar disso.
- Com `?skip`, movimento reduzido ou âncora, a casca também espera a fonte antes do `init`.

## 3. O que você pode editar

Só a pasta da sua seção: `src/sections/<id>/` (pode criar mais arquivos lá dentro).
Imagens novas vão em `public/img/` com o prefixo da seção (`public/img/<id>-nome.jpg`) e são
referenciadas por caminho **relativo**: `img/<id>-nome.jpg` (o site também abre direto do arquivo).

**Não edite** `src/styles.css`, `src/main.js`, `src/lib/*`, `src/logo.js`, `build.mjs`, `tools/*`
nem a pasta de outra seção. Se faltar algo compartilhado, resolva dentro da sua seção e
avise no seu relatório final o que deveria ir para o compartilhado.

## 4. O que já existe para usar

**Marca** (`src/logo.js`), sempre os vetores reais:
`symbolSVG({ fill, cls, parts })`, `wordmarkSVG({ fill, cls })`, `lockupSVG({ symbol, word, cls })`,
`iconSVG({ bg, fg, cls })`. Todos aceitam `label` (vira `role="img"`); sem ele são decorativos.
- `lockupSVG()` sem cores usa as variáveis CSS `--logo-symbol` e `--logo-word`: recolora pelo CSS
  do contêiner (`.x { --logo-word: var(--ink); }`) e anime com `transition: fill`.
- `iconSVG()` sem cores usa `--icon-bg` e `--icon-fg`.
- `symbolSVG({ parts: true })` separa as peças em `<path data-part="…">`:
  `escudo-esq`, `escudo-dir`, `capitel-1`, `capitel-2`, `fuste`.
- Constantes: `SYMBOL_W/H` (626×684), `WORDMARK_W/H` (1217×425), `LOCKUP`, `ICON`, `SYMBOL_PARTS`,
  `WORDMARK_LETTERS`.

**Dados** (`src/lib/brand.js`): `HEX`, `COLORS`, `PROPORTION`, `CONTRAST`, `LOGO_VERSIONS`,
`ICON_VERSIONS`, `ICON_SCALE`, `MIN_SIZES`, `MISUSES`, `FONT`, `WEIGHTS`, `HIERARCHY`, `SITE`.
**Nunca redigite um HEX, um número ou uma regra: leia daqui.**
Outros: `src/lib/construction.js` (grade do símbolo), `src/lib/old-logo.js` (logo antigo),
`src/lib/kit.js` (arquivos do kit).

**Interface** (`src/lib/ui.js`): `$`, `$$`, `toast(msg)`, `copyText(txt)`, `copyWithToast(txt, rótulo)`,
`clamp`, `lerp`, `formatBytes`.

**CSS compartilhado** (`src/styles.css`, leia a parte "Base compartilhada das seções"):

| Classe | Uso |
|---|---|
| `.sec`, `.sec__inner` | raiz da seção (fundo, cor, respiro) e largura máxima |
| `.sec__head`, `.sec__head--split` | cabeçalho; `--split` põe título à esquerda e texto à direita |
| `.eyebrow` | rótulo do capítulo ("04 · Cores") |
| `.sec__title`, `.sec__title--s` | título grande e título de bloco |
| `.sec__lead`, `.sec__text` | texto de apoio grande e texto corrido |
| `.label` | legenda pequena em caixa alta |
| `.card` | superfície com borda e raio |
| `.btn`, `.btn--ink`, `.btn--ghost`, `.btn--s` | botões |
| `.chip` | pílula informativa |

Variáveis de tema (mudam sozinhas com `data-theme`): `--bg`, `--fg`, `--fg-muted`, `--fg-faint`,
`--rule`, `--surface`, `--surface-2`, `--accent` (grafismo), `--accent-text` (texto de destaque).
Fixas: `--ink`, `--graf`, `--jade`, `--jade-light`, `--off`, `--red`, `--on-red`, `--pad`,
`--r-s/m/l`, `--s-1…--s-9`, `--fs-title`, `--fs-title-s`, `--fs-h3`, `--fs-lead`, `--fs-body`,
`--fs-small`, `--fs-label`, `--ease-out`, `--ease-in-out`, `--nav-h` (82 px, altura do menu fixo)
e `--nav-safe` (118 px, onde acaba o véu do menu: use como respiro de cima em cena presa).

Contraste já resolvido nos tokens: `--fg-faint` passa de 4,5:1 nos três temas (serve a texto de
12 px) e `.eyebrow` usa cor com alfa. Texto sobre `--red` usa `--on-red` (preto suave, 5,9:1);
branco sobre o vermelho dá 3:1 e só serve a ícone. Não redefina esses valores na seção.

Classes próprias: prefixe com o id (`.cores__coluna`). Nada de seletor solto (`h3 {}`, `.title {}`).

## 5. Regras da marca que valem para o próprio site

- Cores: só as quatro da marca e suas transparências. `--red` só para "uso incorreto"/erro.
- **Verde jade sobre branco suave = 2,3:1.** Nunca em texto; só em grafismo. Em tema `light`,
  texto de destaque é `--accent-text` (preto suave).
- O logotipo e o símbolo nunca recebem sombra, brilho, degradê, contorno, rotação ou distorção
  (exceto no bloco que mostra exatamente o que **não** fazer).
- Ícone: só as quatro combinações de `ICON_VERSIONS`. O ícone verde jade leva símbolo
  **grafite** (não branco). O ícone 3D da casca segue essa versão.
- Fonte: só Manrope (variável, 200 a 800). Pesos por `font-weight` ou `font-variation-settings`.
- Ícones de interface (setas, copiar, baixar): SVG em linha, traço de 1,5 a 2 px. Nada de emoji.

## 6. Movimento

- Entrada padrão: `data-reveal` no elemento (ou `data-reveal="stagger"` no pai para os filhos
  entrarem em cascata). A casca cuida do resto. Não use em algo que você anima à mão.
  A entrada anima só opacidade e posição (o conteúdo fica na árvore de acessibilidade e na
  ordem do Tab desde o início), limpa os estilos em linha no fim e põe a classe `.is-revealed`
  no elemento, para a seção encadear o que quiser.
- Animação própria: `gsap` e `ScrollTrigger` vêm do `ctx` (não importe de novo). Curvas da casa:
  `power3.out` / `expo.out` para entradas, `none` em cena escovada. Duração de 0,6 a 1,2 s.
- Cena presa (pin): só em telas largas, dentro de `gsap.matchMedia()` com `(min-width: 901px)`.
  Em tela estreita a seção vira uma pilha vertical simples. Prefira prender um elemento
  **interno** de altura `100vh` (`pin: elemento`), não a raiz. Tudo o que a cena revela
  precisa caber na janela, abaixo do menu: um pin com conteúdo mais alto que a tela esconde o
  fim enquanto ele aparece. A única cena presa também no celular é o manifesto (casca, em
  `src/main.js`), e ela mede se o texto cabe; quando não cabe, a leitura acontece sem pin.
- `ctx.reduce === true`: sem cena presa, sem escovação, sem laço infinito. Mostre o estado final.
- Canvas e laços (`requestAnimationFrame`): só rodam com a seção na tela
  (`ScrollTrigger.create({ trigger: root, onToggle })`) e com `devicePixelRatio` limitado a 2.
- Nada pode estourar a largura: `horizontalOverflowPx` tem de ser 0 no desktop e no celular.

## 7. Acessibilidade

- Um `<h2>` por seção (`.sec__title`), `<h3>` nos blocos. Ordem de leitura = ordem visual.
- Tudo que se clica é `<button>` ou `<a>`; tudo funciona pelo teclado e mostra foco.
- Controle personalizado tem papel e estado ARIA (`role="slider"` + `aria-valuenow`,
  `aria-pressed`, `aria-selected`…). Prefira o elemento nativo (`<input type="range">`).
- Imagem informativa tem `alt`; decorativa tem `alt=""`. Imagem com `width`/`height` e
  `loading="lazy" decoding="async"`.
- Área de toque mínima de 44×44 px no celular.

## 7.1 Imagens em `public/img/`

| Arquivo | Dono | O que é |
|---|---|---|
| `aplicacao-icone-mao.jpg` (2400×1339) e `-1400` | aplicacoes | mão segurando o ícone iluminado, já com o símbolo definitivo |
| `aplicacao-site.jpg`, `aplicacao-aba-navegador.png` | aplicacoes | landing page e aba do navegador |
| `post-numeros.jpg`, `post-gestores.jpg`, `post-produto.jpg`, `post-fidcs.jpg` | aplicacoes | os quatro posts do designer (exportados do Figma, slide "Redes sociais") |
| `post-escuro.jpg`, `post-jade.png`, `post-claro.png` | (nenhum) | posts da primeira versão, fora de uso; ficam até alguém aprovar apagar |
| `aplicacao-evento.jpg` e `-1400` | aplicacoes | simulação: estande de feira com a assinatura principal |
| `rotina-notebook`, `-monitor`, `-email`, `-reuniao` (`.jpg` 2400 e `-1400`) | rotina | simulações: a plataforma em uso, com a tela real encaixada (`tools/compor-tela.mjs`) |
| `rotina-celular`, `rotina-tablet` (`.jpg` 1856×2304 e `-1000`) | rotina | simulações de pé: celular na mão e tablet sobre a mesa |
| `aplicacao-cartoes.jpg` e `-1400` | aplicacoes | simulação: cartões de visita pretos sobre pedra |
| `aplicacao-pasta.jpg` e `-1400` | aplicacoes | simulação: pasta institucional preta sobre mesa de madeira |
| `aplicacao-recepcao.jpg` e `-1400` | aplicacoes | simulação: assinatura em letra-caixa iluminada numa recepção |
| `aplicacao-relevo.jpg` e `-1400` | relevo | simulação: símbolo em hot stamping, bem de perto |

As "simulações" foram geradas com o logo real como referência e conferidas contra o vetor (as
da rotina: cena com a tela em verde puro, e a tela da seção produto encaixada por cima). São
ilustrativas: a legenda ou o selo tem de dizer "simulação". Use `srcset` com as duas larguras.

Aberto direto do arquivo (`file://`), o navegador ignora o atributo `download` em SVG, PNG,
CSS, JSON e TXT (abre em outra aba); só o `.zip` baixa.

## 8. Texto

Português do Brasil. Use o texto do briefing como está: os números e as regras vêm do manual
aprovado. Não invente dado, depoimento, cliente nem resultado. Frases curtas e diretas, sem
travessão, sem emoji, sem "No mundo de hoje…". Rótulos de botão dizem o que acontece
("Copiar HEX", "Baixar SVG").

## 9. Antes de entregar

1. `node build.mjs --section <id>` sem erro.
2. Fotos em tiras no desktop, no celular e com `--reduce`: você abriu e olhou cada uma.
3. `errors` vazio e `horizontalOverflowPx` 0 nos três.
4. Interações testadas de verdade (mouse, teclado e toque quando houver).
5. Nenhum arquivo fora da sua pasta foi alterado (além de imagens novas em `public/img/`).
