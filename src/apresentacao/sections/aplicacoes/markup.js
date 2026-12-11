// HTML da seção "aplicacoes": cabeçalho, os seis painéis e o indicador do trilho.
// As peças de papelaria são montadas com os vetores reais da marca (src/logo.js).
import { lockupSVG, symbolSVG, iconSVG } from '../../logo.js';
import { SITE, HEX, ICON_VERSIONS } from '../../lib/brand.js';

const two = (n) => String(n).padStart(2, '0');

const img = ({ file, w, h, alt, cls = '', srcset = '', sizes = '' }) =>
  `<img${cls ? ` class="${cls}"` : ''} src="img/${file}"${srcset ? ` srcset="${srcset}" sizes="${sizes}"` : ''} width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async">`;

// Fotos de 2400 × 1339 com uma versão de 1400 px ao lado (public/img/<nome>-1400.jpg).
// `sizes` é a largura com que a foto é DESENHADA (ela cobre a moldura pela altura, então passa
// da largura da moldura): é o que o navegador usa para escolher entre as duas.
const foto = ({ name, alt, cls, sizes }) => img({
  file: `${name}.jpg`, w: 2400, h: 1339, cls, alt, sizes,
  srcset: `img/${name}-1400.jpg 1400w, img/${name}.jpg 2400w`,
});

// Selo das fotos de simulação: imagens ilustrativas, geradas com o logo real como referência
// (README, 7.1). É a legenda da figura, então também chega a quem usa leitor de tela.
const SELO = '<figcaption class="label aplicacoes__selo">Simulação</figcaption>';

/* Ícones de interface: traço de 1,5 px, sem biblioteca. */
const ICON_LOCK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3.25" y="7.25" width="9.5" height="6.5" rx="1.6"/><path d="M5.5 7.25V5.4a2.5 2.5 0 0 1 5 0v1.85"/></svg>';
const ICON_FLIP = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3.6 8.4a6.6 6.6 0 0 1 11.7-2.6"/><path d="M16.2 2.6v3.6h-3.6"/><path d="M16.4 11.6a6.6 6.6 0 0 1-11.7 2.6"/><path d="M3.8 17.4v-3.6h3.6"/></svg>';

/* ---------- 01 · Ícone em uso ---------- */
const SIZES_PECA_INTEIRA = '(max-width: 900px) 130vw, 80vw';

const pieceIcone = `
<figure class="aplicacoes__piece aplicacoes__piece--foto">
  ${foto({
    name: 'aplicacao-icone-mao', cls: 'aplicacoes__foto', sizes: SIZES_PECA_INTEIRA,
    alt: 'Mão segurando o ícone da Bullai, iluminado em verde jade, sobre fundo escuro.',
  })}
</figure>`;

/* ---------- 02 · Site (a plataforma tem a seção "produto") ---------- */
const pieceSite = `
<div class="aplicacoes__piece aplicacoes__piece--cena aplicacoes__piece--site">
  <div class="aplicacoes__browser">
    <div class="aplicacoes__browser-bar" aria-hidden="true">
      <span class="aplicacoes__browser-dots"><i></i><i></i><i></i></span>
      <span class="aplicacoes__browser-url">${ICON_LOCK}${SITE.url}</span>
    </div>
    <div class="aplicacoes__browser-view">
      ${img({ file: 'aplicacao-site.jpg', w: 2000, h: 1604, cls: 'aplicacoes__browser-page', alt: 'Página inicial da Bullai em fundo claro com degradê verde jade: logotipo, o título “Due diligence em minutos, não em dias”, botões e um vídeo de apresentação.' })}
    </div>
  </div>
  <div class="aplicacoes__tab">
    ${img({ file: 'aplicacao-aba-navegador.png', w: 1633, h: 947, alt: 'Aba do navegador com o ícone da Bullai como favicon, ao lado do nome Bullai.' })}
  </div>
</div>`;

/* ---------- 03 · Redes sociais ----------
   Os quatro posts de feed do designer (exportados do Figma, slide "Redes sociais" do deck).
   `lado` é a posição no leque, simétrica em torno do centro: -1,5 e 1,5 nas pontas,
   -0,5 e 0,5 no miolo. O post verde jade dos números começa na frente. */
const POSTS = [
  { id: 'gestores', file: 'post-gestores.jpg', lado: -1.5, alt: 'Post de fundo escuro com a foto de um executivo sorrindo: “Gestores financeiros e contábeis: certidão manual não escala.” e o botão “Teste grátis por 14 dias”.' },
  { id: 'numeros', file: 'post-numeros.jpg', lado: -0.5, alt: 'Post verde jade com os números da operação: mais de 120 mil certidões emitidas, mais de 25 mil due diligences concluídas, 200 empresas usando a plataforma e 1.300 portais federais, estaduais e municipais.' },
  { id: 'produto', file: 'post-produto.jpg', lado: 0.5, alt: 'Post de fundo claro com a foto de um homem usando um tablet: “Automatize a coleta de certidões da sua due diligence.” e o botão “Testar grátis com até 400 certidões”.' },
  { id: 'fidcs', file: 'post-fidcs.jpg', lado: 1.5, alt: 'Post de fundo escuro com a foto de duas pessoas diante de um notebook: “FIDCs e securitizadoras: automatizem a coleta de certidões da esteira de crédito.” e o botão “Testar na operação”.' },
];
const FRONT = 1; // o post dos números começa na frente

const pieceRedes = `
<div class="aplicacoes__piece aplicacoes__piece--cena aplicacoes__piece--redes">
  <div class="aplicacoes__fan" role="group" aria-label="Posts de feed da Bullai">
    ${POSTS.map((p, i) => `
    <div class="aplicacoes__slot aplicacoes__slot--${p.id}${Math.abs(p.lado) > 1 ? ' aplicacoes__slot--ponta' : ''}${i === FRONT ? ' is-front' : ''}" style="--aplicacoes-lado:${p.lado}">
      <button type="button" class="aplicacoes__post" aria-pressed="${i === FRONT}">
        <span class="sr-only">Trazer para a frente: </span>
        ${img({ file: p.file, w: 1080, h: 1350, alt: p.alt })}
      </button>
    </div>`).join('')}
  </div>
</div>`;

/* ---------- 04 · Papelaria ----------
   Nome, cargo, e-mail e telefone são campos de exemplo do manual. */
// Ícone da assinatura de e-mail: a versão oficial "Verde jade" (quadrado jade, símbolo grafite).
const ICONE_JADE = ICON_VERSIONS.find((v) => v.id === 'jade');

const piecePapelaria = `
<div class="aplicacoes__piece aplicacoes__piece--cena aplicacoes__piece--papelaria">
  <div class="aplicacoes__desk">
    <div class="aplicacoes__item aplicacoes__item--card">
      <p class="label aplicacoes__item-label">Cartão de visita<span class="aplicacoes__item-hint">${ICON_FLIP}</span></p>
      <button type="button" class="aplicacoes__bcard" aria-label="Virar cartão de visita" aria-pressed="false" aria-describedby="aplicacoes-bcard-desc">
        <span class="aplicacoes__bcard-in">
          <span class="aplicacoes__face aplicacoes__face--front">
            ${lockupSVG({ cls: 'aplicacoes__face-logo' })}
          </span>
          <span class="aplicacoes__face aplicacoes__face--back">
            ${symbolSVG({ cls: 'aplicacoes__face-symbol' })}
            <span class="aplicacoes__face-lines">
              <span class="aplicacoes__face-name">Nome Sobrenome</span>
              <span class="aplicacoes__face-role">Cargo</span>
              <span>nome@${SITE.url}</span>
              <span>+55 00 00000-0000 · ${SITE.url}</span>
            </span>
            <span class="aplicacoes__colunata"><i></i><i></i><i></i></span>
          </span>
        </span>
      </button>
      <p class="sr-only" id="aplicacoes-bcard-desc">Frente em preto suave com a assinatura principal. Verso em branco suave com o símbolo, Nome Sobrenome, Cargo, nome@${SITE.url}, +55 00 00000-0000 e ${SITE.url}.</p>
    </div>
    <div class="aplicacoes__item aplicacoes__item--mail">
      <p class="label aplicacoes__item-label">Assinatura de e-mail</p>
      <div class="aplicacoes__sig">
        <div class="aplicacoes__sig-body" aria-hidden="true"><i></i><i></i></div>
        <div class="aplicacoes__sig-row">
          ${iconSVG({ bg: HEX[ICONE_JADE.bg], fg: HEX[ICONE_JADE.fg], cls: 'aplicacoes__sig-icon' })}
          <span class="aplicacoes__sig-rule"></span>
          <p class="aplicacoes__sig-lines">
            <span class="aplicacoes__sig-name">Nome Sobrenome</span>
            <span>Cargo · Bullai</span>
            <span>nome@${SITE.url} · ${SITE.url}</span>
          </p>
        </div>
      </div>
    </div>
  </div>
</div>`;

/* ---------- 05 · Impressos ----------
   Duas fotos de simulação: os cartões são a imagem principal e a pasta entra como um cartão
   menor por cima do canto, na mesma lógica da aba do navegador no painel 02. */
const pieceImpressos = `
<div class="aplicacoes__piece aplicacoes__piece--cena aplicacoes__piece--impressos">
  <figure class="aplicacoes__quadro aplicacoes__quadro--cartoes">
    ${foto({
      name: 'aplicacao-cartoes', cls: 'aplicacoes__foto', sizes: '(max-width: 900px) 120vw, 56vw',
      alt: 'Cartões de visita em papel preto suave sobre pedra escura: uma pilha e um cartão apoiado nela, com a assinatura principal impressa em verde jade e branco suave.',
    })}
    ${SELO}
  </figure>
  <figure class="aplicacoes__quadro aplicacoes__quadro--pasta">
    ${foto({
      name: 'aplicacao-pasta', cls: 'aplicacoes__quadro-img', sizes: '(max-width: 900px) 100vw, 46vw',
      alt: 'Pasta institucional preta vista de cima, sobre mesa de madeira, com a assinatura principal no centro da capa e uma caneta ao lado.',
    })}
    ${SELO}
  </figure>
</div>`;

/* ---------- 06 · Sinalização ---------- */
const pieceSinalizacao = `
<figure class="aplicacoes__piece aplicacoes__piece--foto aplicacoes__piece--recepcao">
  ${foto({
    name: 'aplicacao-recepcao', cls: 'aplicacoes__foto', sizes: SIZES_PECA_INTEIRA,
    alt: 'Recepção com parede de pedra e balcão preto: a assinatura principal em letra-caixa com luz por trás, o símbolo em verde jade e o nome em branco suave.',
  })}
  ${SELO}
</figure>`;

/* ---------- 07 · Eventos ----------
   Estande em feira do mercado (foto de simulação gerada com o logo real como referência). */
const pieceEvento = `
<figure class="aplicacoes__piece aplicacoes__piece--foto aplicacoes__piece--evento">
  ${foto({
    name: 'aplicacao-evento', cls: 'aplicacoes__foto', sizes: SIZES_PECA_INTEIRA,
    alt: 'Estande da Bullai numa feira do mercado financeiro: parede preta com a assinatura principal, o símbolo em verde jade e o nome em branco suave, luz verde vinda de baixo e visitantes passando.',
  })}
  ${SELO}
</figure>`;

const PANELS = [
  {
    id: 'icone',
    title: 'Ícone em uso',
    text: 'O símbolo no quadrado arredondado vira o atalho da marca: reconhecível na tela do celular, na aba do navegador e no avatar das redes.',
    piece: pieceIcone,
  },
  {
    id: 'site',
    title: 'Site',
    text: 'Na web a marca trabalha no claro: o verde jade aparece no degradê de fundo e nos botões, e o símbolo assina a navegação.',
    piece: pieceSite,
  },
  {
    id: 'redes',
    title: 'Redes sociais',
    text: 'Uma voz em todo formato: os números da operação, a promessa do produto e a dor de cada público.',
    piece: pieceRedes,
  },
  {
    id: 'papelaria',
    title: 'Papelaria',
    text: 'Cartão de visita e assinatura de <span class="aplicacoes__nb">e-mail</span> seguem a mesma lógica: escuro na frente, claro no verso e o verde só onde precisa aparecer.',
    piece: piecePapelaria,
  },
  {
    id: 'impressos',
    title: 'Impressos',
    text: 'Cartões de visita e pasta institucional em papel preto suave, com a assinatura principal impressa em verde jade e branco suave.',
    piece: pieceImpressos,
  },
  {
    id: 'sinalizacao',
    title: 'Sinalização',
    text: 'Na recepção, a assinatura principal em <span class="aplicacoes__nb">letra-caixa</span> com luz por trás. O verde jade segue como ponto de luz do ambiente.',
    piece: pieceSinalizacao,
  },
  {
    id: 'evento',
    title: 'Eventos',
    text: 'Nas feiras do mercado, o estande repete a lógica da recepção: fundo escuro, assinatura principal e o verde jade como luz.',
    piece: pieceEvento,
  },
];

const panel = (p, i) => `
<article class="aplicacoes__panel aplicacoes__panel--${p.id}" aria-labelledby="aplicacoes-${p.id}" data-reveal="stagger">
  <div class="aplicacoes__text">
    <p class="aplicacoes__num">${two(i + 1)}</p>
    <div class="aplicacoes__caption">
      <h3 class="aplicacoes__title" id="aplicacoes-${p.id}">${p.title}</h3>
      <p class="sec__text">${p.text}</p>
    </div>
  </div>
  ${p.piece}
</article>`;

export const PANEL_COUNT = PANELS.length;

export const html = `
<section class="sec aplicacoes" id="aplicacoes" data-theme="dark" aria-labelledby="aplicacoes-title">
  <div class="sec__inner aplicacoes__stage">
    <header class="sec__head sec__head--split aplicacoes__head">
      <p class="eyebrow" data-reveal>07 · Aplicações</p>
      <h2 class="sec__title" id="aplicacoes-title" data-reveal>A marca em uso.</h2>
      <p class="sec__lead" data-reveal data-reveal-delay="0.1">Na tela, nas redes, no papel e no espaço.</p>
    </header>
    <div class="aplicacoes__viewport">
      <div class="aplicacoes__track">${PANELS.map(panel).join('')}
      </div>
    </div>
    <div class="aplicacoes__hud" aria-hidden="true" style="--aplicacoes-n:${PANELS.length}">
      <p class="aplicacoes__count">
        <span class="aplicacoes__count-now"><span class="aplicacoes__count-strip">${PANELS.map((_, i) => `<span>${two(i + 1)}</span>`).join('')}</span></span>
        <span>/</span>
        <span>${two(PANELS.length)}</span>
      </p>
      <div class="aplicacoes__bar"><span class="aplicacoes__bar-fill"></span>${PANELS.slice(1).map((_, i) => `<i style="--aplicacoes-k:${i + 1}"></i>`).join('')}</div>
    </div>
  </div>
</section>`;
