// HTML dos trilhos de aplicações: cabeçalho, painéis e o indicador do trilho.
// O capítulo 07 tem um trilho por frente (tela, redes, comercial, espaço e corpo); todos usam
// o mesmo molde (galeriaHtml) e as mesmas classes .aplicacoes__*. As peças são as lâminas
// do Figma BO 2027 (exportadas em 2x e recortadas sem o rodapé da lâmina).
import { SITE } from '../../lib/brand.js';

const two = (n) => String(n).padStart(2, '0');

const img = ({ file, w, h, alt, cls = '' }) =>
  `<img${cls ? ` class="${cls}"` : ''} src="img/${file}" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async">`;

/* Ícones de interface: traço de 1,5 px, sem biblioteca. */
const ICON_LOCK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3.25" y="7.25" width="9.5" height="6.5" rx="1.6"/><path d="M5.5 7.25V5.4a2.5 2.5 0 0 1 5 0v1.85"/></svg>';

const fig = (file, w, h, alt, cls = '') => img({ file: `figma/${file}`, w, h, alt, cls: `aplicacoes__fig ${cls}`.trim() });

/* Lâmina do Figma: a peça é a própria arte, do tamanho que couber no painel sem distorcer.
   --ar leva a proporção para o CSS (largura máxima = altura do painel × proporção). */
const lamina = (file, w, h, alt) => `
<figure class="aplicacoes__piece aplicacoes__piece--figma aplicacoes__piece--lamina" style="--ar: ${(w / h).toFixed(4)}">
  ${img({ file, w, h, alt, cls: 'aplicacoes__fig' })}
</figure>`;

/* ---------- Peças montadas ---------- */
const piecePalco = `
<figure class="aplicacoes__piece aplicacoes__piece--figma aplicacoes__piece--palco">
  ${fig('telao.jpg', 2752, 1536, 'Telão de evento: Blue Experience 2027, Onde o mercado vira oceano azul, com a luz em vidro em Céu.')}
</figure>`;

const pieceSite = `
<div class="aplicacoes__piece aplicacoes__piece--figma aplicacoes__piece--site">
  <div class="aplicacoes__browser">
    <div class="aplicacoes__browser-bar" aria-hidden="true">
      <span class="aplicacoes__browser-dots"><i></i><i></i><i></i></span>
      <span class="aplicacoes__browser-url">${ICON_LOCK}${SITE.url}</span>
    </div>
    <div class="aplicacoes__browser-view">
      ${img({ file: 'app-site.jpg', w: 1920, h: 1080, cls: 'aplicacoes__browser-page', alt: 'Site da Blue Ocean em fundo escuro, com a luz em vidro e o título em Espuma.' })}
    </div>
  </div>
</div>`;

const pieceFeed = `
<div class="aplicacoes__piece aplicacoes__piece--figma aplicacoes__piece--redes">
  <div class="aplicacoes__fones">
    ${fig('instagram-1.png', 1290, 2790, 'Perfil @blueoceansem no Instagram: grade alternando comunicação, autoridade e entusiasmo.', 'aplicacoes__fone')}
    ${fig('instagram-2.png', 1290, 2790, 'Segunda proposta de grade do perfil @blueoceansem.', 'aplicacoes__fone')}
  </div>
</div>`;

const pieceEventos = `
<div class="aplicacoes__piece aplicacoes__piece--figma aplicacoes__piece--eventos">
  <div class="aplicacoes__evt">
    ${fig('evento-backdrop.jpg', 2752, 1536, 'Backdrop 3 × 2 m com a luz em vidro e a assinatura em Espuma.', 'aplicacoes__evt-a')}
    ${fig('evento-cracha.jpg', 928, 1152, 'Crachá 9 × 13 cm com cáusticas em Céu.', 'aplicacoes__evt-b')}
    ${fig('evento-rollup.jpg', 928, 1152, 'Roll-up 0,85 × 2 m: Navegue onde ninguém mais está.', 'aplicacoes__evt-b')}
    ${fig('evento-ecobag.jpg', 928, 1152, 'Ecobag em silk com o símbolo em Índigo.', 'aplicacoes__evt-b')}
  </div>
</div>`;

/* Vestuário (Figma · 67): a foto de campanha de pé, o kit e o boné ao lado. */
const pieceVestuario = `
<div class="aplicacoes__piece aplicacoes__piece--figma aplicacoes__piece--vestuario">
  <div class="aplicacoes__vest">
    ${img({ file: 'mock-vestuario-hero.jpg', w: 928, h: 1152, cls: 'aplicacoes__vest-a', alt: 'Dois modelos de moletom Abissal e camiseta Espuma, com o símbolo pequeno bordado no peito.' })}
    ${img({ file: 'mock-vestuario-kit.jpg', w: 1200, h: 896, cls: 'aplicacoes__vest-b', alt: 'Kit de vestuário em Abissal e Espuma: camiseta, moletom, boné, garrafa e caderno.' })}
    ${img({ file: 'mock-bone.jpg', w: 1024, h: 1024, cls: 'aplicacoes__vest-b', alt: 'Boné Abissal com o símbolo bordado em Céu.' })}
  </div>
</div>`;

/* ---------- Os trilhos do capítulo 07, na ordem do Figma ---------- */
export const GRUPOS = {
  tela: {
    id: 'tela',
    eyebrow: 'Digital',
    title: 'A mesma luz em <em>cada tela.</em>',
    lead: 'Site, landing page, plataforma e aplicativo: Fundo como base, Céu como luz e o número sempre à vista.',
    panels: [
      { id: 'site', title: 'Site', text: 'Na web a marca vive no escuro: Fundo como base, Céu como luz e uma única palavra em Areia por tela.', piece: pieceSite },
      { id: 'landing', title: 'Landing page', text: 'Uma página, uma promessa: o título com um número, a prova logo abaixo e um formulário de quatro campos para falar com um estrategista.', piece: lamina('apl-landing.jpg', 2400, 1280, 'Landing page de diagnóstico: Seu CAC pode cair. Sem cortar mídia., ao lado do card 3,6× e do formulário Fale com um estrategista.') },
      { id: 'software', title: 'Software', text: 'A plataforma de resultados segue a escala da marca: Fundo na base, Abissal nos cards e Céu só no dado que importa.', piece: lamina('apl-software.jpg', 2400, 1235, 'Plataforma de resultados em fundo escuro: visão geral com receita, ROAS e CAC, gráfico de receita por investimento e tabela de campanhas.') },
      { id: 'aplicativo', title: 'Aplicativo', text: 'Abertura escura com a luz em vidro, telas de trabalho em Espuma e os números sempre em destaque.', piece: lamina('apl-aplicativo.jpg', 2400, 1278, 'Três telas do aplicativo: abertura com o símbolo sobre a luz em vidro, painel Bom dia com receita do mês e relatório de ROAS por canal.') },
    ],
  },
  redes: {
    id: 'redes',
    eyebrow: 'Redes sociais',
    title: 'Mesma luz, <em>mesma voz.</em>',
    lead: 'Feed, stories e LinkedIn alternam comunicação, autoridade e entusiasmo sem trocar de marca.',
    panels: [
      { id: 'perfil', title: 'Instagram', text: 'O perfil abre com o símbolo e uma grade que alterna as três marés. Posts em 4:5, 1080 × 1350.', piece: lamina('apl-instagram-perfil.jpg', 2400, 1260, 'Perfil blueoceansem no Instagram ao lado de dois posts: a citação Mídia sem estratégia é só custo bem distribuído e o card 3,6×.') },
      { id: 'feed', title: 'Feed', text: 'O feed alterna a maré: comunicação em Espuma e Céu, autoridade em Índigo e Abissal, entusiasmo nos dois.', piece: pieceFeed },
      { id: 'posts', title: 'Nove posts, três marés', text: 'Arquivos em 1080 × 1350 prontos para editar: três de comunicação, três de autoridade e três de entusiasmo.', piece: lamina('apl-instagram-pecas.jpg', 2400, 1586, 'Nove posts da Blue Ocean em três colunas: comunicação, autoridade e entusiasmo, com os destaques 3 sinais de que seu CAC vai subir, 3,6× e Seu concorrente não é o problema.') },
      { id: 'stories', title: 'Stories', text: 'Em 1080 × 1920: o convite para a live, a enquete em Céu e o resultado com um número grande.', piece: lamina('apl-stories.jpg', 2400, 1228, 'Três stories: Ao vivo hoje, 19h com retrato; enquete Qual é o seu CAC hoje? em fundo Céu; resultado −32% de CAC.') },
      { id: 'linkedin', title: 'LinkedIn', text: 'Para quem decide: a capa com a promessa, o símbolo como avatar e posts com um dado só.', piece: lamina('apl-linkedin.jpg', 2400, 1240, 'Página da Blue Ocean no LinkedIn: capa Crescimento previsível para empresas SaaS, avatar com o símbolo e post com o dado 3,6×.') },
    ],
  },
  reuniao: {
    id: 'reuniao',
    eyebrow: 'Comercial',
    title: 'A proposta fala <em>como marca.</em>',
    lead: 'Capa escura com luz em vidro, miolo claro em Espuma e uma ideia por lâmina.',
    panels: [
      { id: 'apresentacao', title: 'Apresentação', text: 'Seis lâminas-modelo em 16:9: capa, agenda, divisor, número, citação e gráfico.', piece: lamina('apl-apresentacao.jpg', 2400, 1135, 'Seis lâminas de apresentação: capa Do oceano vermelho ao azul, agenda, divisor Diagnóstico, número 3,6×, citação com retrato e gráfico de receita mensal.') },
      { id: 'slide', title: 'Slide de dado', text: 'Um número grande, uma frase que explica e o gráfico em escala de azul. Nada mais na lâmina.', piece: lamina('apl-slide-dado.jpg', 2400, 1293, 'Slide em destaque: 3,6× mais faturamento em quatro meses, com o mesmo investimento, e quatro barras em azul crescente.') },
      { id: 'deck', title: 'Deck comercial', text: 'Na TV da sala, no notebook e impresso em A4 paisagem com wire-o: capa escura, miolo em Espuma.', piece: lamina('apl-deck.jpg', 2328, 1640, 'Deck comercial Crescimento previsível para [Cliente] numa TV de sala de reunião, num notebook e impresso com espiral.') },
      { id: 'email', title: 'Assinatura de e-mail', text: 'Símbolo em Índigo, nome em Inter, contatos em Plex Mono e uma faixa de campanha que muda por trimestre.', piece: lamina('apl-email.jpg', 2328, 1640, 'Assinatura de e-mail da Blue Ocean no notebook e no celular, com o símbolo em Índigo e a faixa de campanha.') },
      { id: 'cartao', title: 'Cartão de visita', text: '85 × 55 mm em couché fosco 300 g: luz em vidro na frente, Espuma e Plex Mono no verso.', piece: lamina('apl-cartao.jpg', 2400, 1573, 'Cartão de visita: frente com a luz em vidro e a assinatura, verso em Espuma com nome, cargo e contatos.') },
    ],
  },
  espaco: {
    id: 'espaco',
    eyebrow: 'Espaço e corpo',
    title: 'Onde a marca <em>vira lugar.</em>',
    lead: 'No palco, no evento, na parede e no corpo. O logo uma vez por peça, sempre com área de respiro.',
    panels: [
      { id: 'palco', title: 'Palco', text: 'No telão, a luz em vidro abre o evento e a assinatura em Espuma fecha a cena. Uma fonte de luz, sempre com função.', piece: piecePalco },
      { id: 'eventos', title: 'Eventos', text: 'Luz em vidro no palco, cáusticas nos detalhes. Backdrop, crachá, roll-up e ecobag falam a mesma língua.', piece: pieceEventos },
      { id: 'cartazes', title: 'Cartazes', text: 'Em 2:3: o retrato com luz de contorno, o símbolo ampliado e cortado pela borda, a frase em Plex Mono.', piece: lamina('apl-cartazes.jpg', 2400, 1133, 'Três cartazes: retrato com Estratégia antes da mídia., símbolo ampliado em Índigo sobre Céu e Navegue onde ninguém mais está. sobre a luz em vidro.') },
      { id: 'sinalizacao', title: 'Sinalização', text: 'Placas em Abissal e Índigo, texto em Espuma, setas simples. Legível a cinco metros.', piece: lamina('apl-sinalizacao.jpg', 2400, 1200, 'Sinalização interna: placa de direção, placa de sala Oceano Azul, placas Café e 1º Comercial e o diretório vertical dos andares.') },
      { id: 'vestuario', title: 'Vestuário', text: 'Quem veste, navega junto. Peças em Abissal e Espuma, símbolo pequeno bordado: Céu sobre o escuro, Índigo sobre o claro.', piece: pieceVestuario },
      { id: 'brindes', title: 'Brindes', text: 'Peças sóbrias: uma cor de base, o símbolo em uma cor e nenhum excesso. Camiseta, ecobag, caderno, caneca e boné.', piece: lamina('apl-brindes.jpg', 2400, 1737, 'Brindes: camiseta Abissal, ecobag Espuma sobre Céu, caderno Índigo, caneca Abissal e boné Índigo, todos com o símbolo.') },
    ],
  },
};

const panel = (sid) => (p, i) => `
<article class="aplicacoes__panel aplicacoes__panel--${p.id}" aria-labelledby="${sid}-${p.id}" data-reveal="stagger">
  <div class="aplicacoes__text">
    <p class="aplicacoes__num">${two(i + 1)}</p>
    <div class="aplicacoes__caption">
      <h3 class="aplicacoes__title" id="${sid}-${p.id}">${p.title}</h3>
      <p class="sec__text">${p.text}</p>
    </div>
  </div>
  ${p.piece}
</article>`;

export const galeriaHtml = ({ id, eyebrow, title, lead, panels }) => `
<section class="sec aplicacoes" id="${id}" data-theme="dark" aria-labelledby="${id}-title">
  <div class="sec__inner aplicacoes__stage">
    <header class="sec__head sec__head--split aplicacoes__head">
      <p class="eyebrow" data-reveal>${eyebrow}</p>
      <h2 class="sec__title" id="${id}-title" data-reveal>${title}</h2>
      <p class="sec__lead" data-reveal data-reveal-delay="0.1">${lead}</p>
    </header>
    <div class="aplicacoes__viewport">
      <div class="aplicacoes__track">${panels.map(panel(id)).join('')}
      </div>
    </div>
    <div class="aplicacoes__hud" aria-hidden="true" style="--aplicacoes-n:${panels.length}">
      <p class="aplicacoes__count">
        <span class="aplicacoes__count-now"><span class="aplicacoes__count-strip">${panels.map((_, i) => `<span>${two(i + 1)}</span>`).join('')}</span></span>
        <span>/</span>
        <span>${two(panels.length)}</span>
      </p>
      <div class="aplicacoes__bar"><span class="aplicacoes__bar-fill"></span>${panels.slice(1).map((_, i) => `<i style="--aplicacoes-k:${i + 1}"></i>`).join('')}</div>
    </div>
  </div>
</section>`;
