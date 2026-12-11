// Seção "regras": área de proteção, tamanho mínimo e usos incorretos.
// Fecha o capítulo do logotipo. A assinatura da seção é o palco da área de proteção:
// um controle escala a marca e toda a construção (área, módulos e cota) acompanha.
import './regras.css';
import { LOCKUP, SYMBOL_W, SYMBOL_H, WORDMARK_W, WORDMARK_LETTERS, lockupSVG, symbolSVG, iconSVG } from '../../logo.js';
import { HEX, MIN_SIZES, MISUSES } from '../../lib/brand.js';
import { $, $$, clamp } from '../../lib/ui.js';

/* ---------- Medidas do manual ---------- */

// Caixa do "u" no desenho do logotipo (unidades do viewBox do logotipo, 1217×425).
// A altura dela é a medida x: 305,4 unidades, ou 44,65% da altura da assinatura.
const U = { left: 332.5, top: 118.776, bottom: 424.201 };
const X = U.bottom - U.top;
// Área protegida = a assinatura mais x de cada lado.
const ZONE = { w: LOCKUP.w + 2 * X, h: LOCKUP.h + 2 * X };

// Controle de tamanho, em % do espaço disponível no palco. Em palco estreito (celular)
// a marca começa maior: pelo menos `startPx` de largura, para o desenho abrir legível.
const SIZE = { min: 35, max: 100, start: 72, startPx: 210 };
// O palco nunca mostra a assinatura abaixo do mínimo que o próprio manual define.
const MIN_LOGO_PX = MIN_SIZES.find((m) => m.id === 'logo').px;
// O "x" minúsculo da Manrope Bold em relação ao corpo (altura e largura da letra):
// centra a legenda pela forma, não pela caixa de texto.
const X_GLYPH = { h: 0.54, w: 0.554 };
// Tracejado da área protegida, em px da tela (não escala com a marca): traço, intervalo e espessura.
const DASH = { on: 7, gap: 6, width: 1.5 };

/* ---------- Bloco 1: palco ---------- */

const stageSVG = `
<svg class="regras__svg" role="img" aria-label="Assinatura Bullai dentro da área de proteção: uma margem de medida x em cada lado. A medida x é a altura da letra u do logotipo.">
  <defs>
    <mask id="regras-zone-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
      <path class="regras__zone-reveal"/>
    </mask>
  </defs>
  <g aria-hidden="true">
    <rect class="regras__bounds"/>
    ${'<g class="regras__mod"><rect/><text text-anchor="middle">x</text></g>'.repeat(4)}
    <g class="regras__zone" mask="url(#regras-zone-mask)" stroke-width="${DASH.width}">${'<line/>'.repeat(4)}</g>
    <line class="regras__guide"/><line class="regras__guide"/>
    ${lockupSVG({ cls: 'regras__lockup' })}
    <g class="regras__cota"><line/><circle/><circle/><text text-anchor="middle">x</text></g>
  </g>
</svg>`;

/* ---------- Bloco 2: tamanho mínimo ---------- */

// Cada marca no tamanho mínimo REAL, em px de CSS (MIN_SIZES diz o valor e o eixo).
const MIN_ART = {
  logo: { svg: () => lockupSVG(), ratio: LOCKUP.w / LOCKUP.h },
  simbolo: { svg: () => symbolSVG({ cls: 'regras__symbol' }), ratio: SYMBOL_W / SYMBOL_H },
  icone: { svg: () => iconSVG(), ratio: 1 },
};

function minCard(m) {
  const art = MIN_ART[m.id];
  const w = m.axis === 'w' ? m.px : Math.round(m.px * art.ratio);
  const h = m.axis === 'w' ? Math.round(m.px / art.ratio) : m.px;
  // distância da cota: na assinatura ela fica fora da área de proteção (x nesse tamanho, mais 2 px)
  const gap = m.id === 'logo' ? Math.ceil((m.px * X) / LOCKUP.w) + 2 : 12;
  return `
      <li class="regras__min card">
        <div class="regras__min-art">
          <p class="label regras__tag">Tamanho real</p>
          <div class="regras__fig regras__fig--${m.axis}" style="width:${w}px;height:${h}px;--regras-dim-gap:${gap}px">
            ${art.svg()}
            <span class="regras__dim" aria-hidden="true"><span class="regras__dim-line"></span><span class="regras__dim-val">${m.px} px</span></span>
          </div>
        </div>
        <div class="regras__min-body">
          <h4 class="regras__min-name">${m.name}</h4>
          <dl class="regras__specs">
            <div><dt class="label">Digital</dt><dd class="regras__spec">${m.digital}</dd></div>
            <div><dt class="label">Impresso</dt><dd class="regras__spec">${m.print}</dd></div>
          </dl>
        </div>
      </li>`;
}

/* ---------- Bloco 3: usos incorretos ---------- */

// Assinatura com uma segunda camada do nome em degradê por cima (só no card "efeitos").
// A camada some quando o card mostra o uso correto.
function gradientLockupSVG() {
  const letters = WORDMARK_LETTERS.map((l) => `<path d="${l.d}"/>`).join('');
  const layer = `<defs><linearGradient id="regras-grad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${WORDMARK_W}" y2="0"><stop offset="0" stop-color="${HEX.off}"/><stop offset="0.45" style="stop-color:var(--jade-light)"/><stop offset="1" stop-color="${HEX.jade}"/></linearGradient></defs><g class="regras__no-grad" fill="url(#regras-grad)" transform="translate(${LOCKUP.wordmarkX} ${LOCKUP.wordmarkY})">${letters}</g>`;
  return lockupSVG().replace('</svg>', `${layer}</svg>`);
}

// Selo do card: "×" (incorreto) que vira "✓" (correto).
const SEAL = `<span class="regras__seal"><svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path class="regras__seal-x" d="M4 4l6 6M10 4l-6 6"/><path class="regras__seal-ok" d="M3 7.4l2.6 2.6L11 4.4"/></svg></span>`;

function misuseCard(m) {
  return `
      <li class="regras__no-item">
        <button class="regras__no card" type="button" data-id="${m.id}" aria-pressed="false">
          <span class="regras__no-art" aria-hidden="true"><span class="regras__no-logo">${m.id === 'efeitos' ? gradientLockupSVG() : lockupSVG()}</span></span>
          <span class="regras__no-cap">${SEAL}<span class="regras__no-text">${m.text}</span></span>
        </button>
      </li>`;
}

/* ---------- Comportamento ---------- */

function wireStage({ root, gsap, ScrollTrigger, reduce }) {
  const canvas = $('.regras__canvas', root);
  const range = $('.regras__range', root);
  const el = {
    lockup: $('.regras__lockup', canvas),
    bounds: $('.regras__bounds', canvas),
    zone: $('.regras__zone', canvas),
    sides: $$('.regras__zone line', canvas),
    reveal: $('.regras__zone-reveal', canvas),
    mods: $$('.regras__mod', canvas),
    guides: $$('.regras__guide', canvas),
    cota: $('.regras__cota', canvas),
    outW: $('[data-out="w"]', root),
    outX: $('[data-out="x"]', root),
  };
  const [cotaLine, dotA, dotB, cotaText] = el.cota.children;

  // Estado único: tudo que o palco desenha sai destes números.
  // W, H = tamanho do palco; kMax = px por unidade do desenho com a marca em 100%;
  // sized = o tamanho inicial já foi escolhido; pct = tamanho da marca;
  // draw, mods, guide e cota = progresso da entrada (0 a 1).
  const done = reduce ? 1 : 0;
  const S = { W: 0, H: 0, kMax: 0, sized: false, pct: range.valueAsNumber, draw: done, guide: done, cota: done };
  const mods = el.mods.map(() => ({ v: done }));
  let sizing = null; // tween do tamanho em andamento
  if (reduce) el.zone.removeAttribute('mask');

  const attrs = (node, map) => { for (const key in map) node.setAttribute(key, map[key]); };
  const snap = (v) => Math.round(v) + 0.5; // linha de 1 px nítida
  // largura da assinatura e valor de x, em px, para um tamanho do controle
  const sizeAt = (pct) => {
    const k = (S.kMax * pct) / 100;
    return { w: Math.round(LOCKUP.w * k), x: Math.round(X * k) };
  };

  function render() {
    const k = (S.kMax * S.pct) / 100; // px na tela por unidade do desenho
    const lw = LOCKUP.w * k;
    const lh = LOCKUP.h * k;
    const x = X * k;
    const ox = (S.W - lw) / 2;
    const oy = (S.H - lh) / 2;
    attrs(el.lockup, { x: ox, y: oy, width: lw, height: lh });

    // arestas da área protegida (0) e da assinatura (1)
    const l0 = snap(ox - x), l1 = snap(ox), r1 = snap(ox + lw), r0 = snap(ox + lw + x);
    const t0 = snap(oy - x), t1 = snap(oy), b1 = snap(oy + lh), b0 = snap(oy + lh + x);
    attrs(el.bounds, { x: l1, y: t1, width: r1 - l1, height: b1 - t1 });

    // Área protegida: quatro lados (sentido horário, a partir do canto superior esquerdo).
    // Cada lado recebe um número inteiro de traços e começa e termina num traço cheio, para
    // os quatro cantos fecharem iguais em qualquer tamanho. `ext` estende o lado em meia
    // espessura: os traços dos dois lados se encontram no canto sem deixar dente.
    const ext = DASH.width / 2;
    const sides = [[l0 - ext, t0, r0 + ext, t0], [r0, t0 - ext, r0, b0 + ext], [r0 + ext, b0, l0 - ext, b0], [l0, b0 + ext, l0, t0 - ext]];
    el.sides.forEach((line, i) => {
      const [x1, y1, x2, y2] = sides[i];
      const len = Math.abs(x2 - x1) + Math.abs(y2 - y1);
      const n = Math.max(2, Math.round((len + DASH.gap) / (DASH.on + DASH.gap)));
      const unit = len / (n * DASH.on + (n - 1) * DASH.gap);
      attrs(line, { x1, y1, x2, y2, 'stroke-dasharray': `${DASH.on * unit} ${DASH.gap * unit}` });
    });
    // O tracejado fica parado; quem "desenha" é a máscara: duas metades (cima + direita,
    // baixo + esquerda), cada uma com um traço cheio que avança a partir do seu canto.
    const half = r0 - l0 + (b0 - t0) + 2 * ext;
    attrs(el.reveal, {
      d: `M${l0 - ext} ${t0}H${r0}V${b0 + ext}M${r0 + ext} ${b0}H${l0}V${t0 - ext}`,
      'stroke-dasharray': half,
      'stroke-dashoffset': half * (1 - S.draw),
    });

    // Módulos x nos quatro cantos (sentido horário, a partir do canto superior esquerdo).
    const fs = clamp(x * 0.3, 9, 17);
    const corners = [[l0, t0, l1, t1], [r1, t0, r0, t1], [r1, b1, r0, b0], [l0, b1, l1, b0]];
    el.mods.forEach((g, i) => {
      const [xa, ya, xb, yb] = corners[i];
      const v = mods[i].v;
      const s = 0.6 + 0.4 * v; // cresce a partir do centro
      const cx = (xa + xb) / 2;
      const cy = (ya + yb) / 2;
      const w = (xb - xa) * s;
      const h = (yb - ya) * s;
      attrs(g.firstElementChild, { x: cx - w / 2, y: cy - h / 2, width: w, height: h });
      attrs(g.lastElementChild, { x: cx, y: cy + (fs * X_GLYPH.h) / 2, 'font-size': fs });
      g.style.opacity = v;
    });

    // Cota: duas guias saem do topo e da base do "u" e levam a medida para a margem direita.
    // O "x" da cota fica no eixo do "x" dos módulos da direita (o meio da margem); o traço
    // da cota vem antes dele, sem nunca encostar na assinatura.
    const gy0 = snap(oy + (LOCKUP.wordmarkY + U.top) * k);
    const gy1 = snap(oy + (LOCKUP.wordmarkY + U.bottom) * k);
    const gx0 = ox + (LOCKUP.wordmarkX + U.left) * k - clamp(x * 0.05, 2, 5);
    const lx = (r1 + r0) / 2;
    const dot = clamp(x * 0.06, 1.5, 2.5); // raio das pontas da cota
    const dx = snap(Math.max(r1 + dot + 2, lx - (fs * X_GLYPH.w) / 2 - clamp(x * 0.12, 3, 9)));
    const gx1 = gx0 + (dx + clamp(x * 0.08, 2, 6) - gx0) * S.guide;
    attrs(el.guides[0], { x1: gx0, y1: gy0, x2: gx1, y2: gy0 });
    attrs(el.guides[1], { x1: gx0, y1: gy1, x2: gx1, y2: gy1 });
    attrs(cotaLine, { x1: dx, y1: gy0, x2: dx, y2: gy1 });
    attrs(dotA, { cx: dx, cy: gy0, r: dot });
    attrs(dotB, { cx: dx, cy: gy1, r: dot });
    attrs(cotaText, { x: lx, y: (gy0 + gy1) / 2 + (fs * X_GLYPH.h) / 2, 'font-size': fs });
    el.cota.style.opacity = S.cota;

    el.outW.textContent = Math.round(lw);
    el.outX.textContent = Math.round(x);
  }

  // Posição do botão do controle (para pintar o trecho preenchido) e leitura para leitores de tela.
  function syncRange() {
    const min = Number(range.min);
    const v = range.valueAsNumber;
    range.style.setProperty('--p', ((v - min) / (SIZE.max - min || 1)).toFixed(4));
    const now = sizeAt(v);
    range.setAttribute('aria-valuetext', `Assinatura com ${now.w} px de largura. x igual a ${now.x} px.`);
  }

  function measure() {
    const cs = getComputedStyle(canvas);
    S.W = canvas.clientWidth;
    S.H = canvas.clientHeight;
    const availW = S.W - 2 * (parseFloat(cs.getPropertyValue('--regras-pad-x')) || 0);
    const availH = S.H - 2 * (parseFloat(cs.getPropertyValue('--regras-pad-y')) || 0);
    S.kMax = Math.max(0, Math.min(availW / ZONE.w, availH / ZONE.h));
    // em palco estreito, o mínimo do controle sobe até a assinatura caber no tamanho mínimo do manual
    const floor = S.kMax ? Math.ceil((MIN_LOGO_PX / (LOCKUP.w * S.kMax)) * 100) : SIZE.min;
    range.min = String(clamp(floor, SIZE.min, SIZE.max));
    if (!S.sized && S.kMax) {
      range.value = String(clamp(Math.ceil((SIZE.startPx / (LOCKUP.w * S.kMax)) * 100), SIZE.start, SIZE.max));
      S.sized = true;
    }
    sizing?.kill();
    S.pct = range.valueAsNumber; // o navegador já limita o valor ao novo mínimo
    syncRange();
    render();
  }

  range.addEventListener('input', () => {
    syncRange();
    sizing?.kill();
    if (reduce) {
      S.pct = range.valueAsNumber;
      render();
    } else {
      sizing = gsap.to(S, { pct: range.valueAsNumber, duration: 0.5, ease: 'expo.out', onUpdate: render });
    }
  });

  new ResizeObserver(measure).observe(canvas);
  measure();
  if (reduce) return;

  // Entrada: a área se desenha a partir de dois cantos opostos; cada módulo aparece quando
  // o traço chega ao seu canto; por fim, a cota explica de onde vem o x.
  const [topLeft, topRight, bottomRight, bottomLeft] = mods;
  const pop = () => ({ v: 1, duration: 0.7, ease: 'expo.out' });
  const tl = gsap.timeline({ paused: true, onUpdate: render, onComplete: () => el.zone.removeAttribute('mask') });
  tl.to(S, { draw: 1, duration: 1.2, ease: 'power2.inOut' }, 0)
    .to([topLeft, bottomRight], pop(), 0.05)
    .to([topRight, bottomLeft], pop(), 0.62)
    .to(S, { guide: 1, duration: 0.8, ease: 'power3.out' }, 0.95)
    .to(S, { cota: 1, duration: 0.5, ease: 'power2.out' }, 1.4);
  // Começa com o palco quase inteiro na tela, para o traço ser visto desde os dois cantos
  // de partida. Em 80% a chegada direta pelo endereço (#regras) já dispara o desenho.
  ScrollTrigger.create({ trigger: canvas, start: 'center 80%', once: true, onEnter: () => tl.play() });
}

// Tamanho mínimo: as cotas se abrem a partir do centro quando os cards entram.
// O recorte mora no CSS e fecha os dois lados com o mesmo número (--regras-dim-cut,
// de 50% a 0%); aqui só se anima esse número. Animar o clip-path inteiro não serve: o
// navegador devolve "inset(0% 50%)" abreviado e a interpolação abre um lado só.
function wireMinSizes({ root, gsap, ScrollTrigger, reduce }) {
  if (reduce) return;
  const list = $('.regras__mins', root);
  const lines = $$('.regras__dim-line', list);
  const values = $$('.regras__dim-val', list);
  gsap.set(lines, { '--regras-dim-cut': '50%' });
  gsap.set(values, { autoAlpha: 0 });
  ScrollTrigger.create({
    trigger: list,
    start: 'top 78%',
    once: true,
    onEnter: () => {
      gsap.to(lines, { '--regras-dim-cut': '0%', duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 0.35, clearProps: '--regras-dim-cut' });
      gsap.to(values, { autoAlpha: 1, duration: 0.6, ease: 'power2.out', stagger: 0.1, delay: 0.7, clearProps: 'opacity,visibility' });
    },
  });
}

// Cards de uso incorreto: aria-pressed="true" = o card mostra o uso correto.
// O CSS faz toda a troca a partir desse atributo; aqui só decidimos quando ele liga.
function wireMisuses(root) {
  const cards = $$('.regras__no', root);
  const hovered = new Set(); // cards com o mouse em cima
  // "passar por cima" só existe onde algum ponteiro paira (mouse ou trackpad); num aparelho
  // só de toque, um evento de mouse é eco do último toque e não conta
  const canHover = window.matchMedia('(any-hover: hover)');
  const isOn = (btn) => btn.getAttribute('aria-pressed') === 'true';
  const set = (btn, on) => btn.setAttribute('aria-pressed', String(on));
  // há alguém "em cima" do card: o mouse ou o foco do teclado
  const held = (btn) => hovered.has(btn) || btn.matches(':focus-visible');
  // devolve ao erro todo card que só estava corrigido por toque ou por Enter
  const release = (list) => { for (const btn of list) if (!held(btn)) set(btn, false); };

  for (const btn of cards) {
    btn.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || !canHover.matches) return;
      hovered.add(btn);
      set(btn, true);
    });
    btn.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse' || !hovered.delete(btn)) return; // só conta a saída de quem entrou
      set(btn, btn.matches(':focus-visible'));
    });
    btn.addEventListener('focus', () => { if (btn.matches(':focus-visible')) set(btn, true); });
    btn.addEventListener('blur', () => { if (!hovered.has(btn)) set(btn, false); });
    // Toque e teclado (Enter/Espaço) alternam. Com o mouse em cima o card já está corrigido.
    btn.addEventListener('click', () => {
      if (hovered.has(btn)) return;
      const next = !isOn(btn);
      if (next) release(cards.filter((other) => other !== btn));
      set(btn, next);
    });
  }

  // "Sair" no toque. No iPhone o botão não ganha foco ao ser tocado, então nunca chega
  // um blur: tocar em qualquer ponto fora dos cards devolve o erro...
  root.ownerDocument.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') hovered.clear(); // quem toca na tela não está com o mouse em cima de nada
    if (!e.target.closest?.('.regras__no')) release(cards);
  }, { passive: true });
  // ...e rolar até o card sair da tela também.
  const gone = new IntersectionObserver((entries) => {
    release(entries.filter((entry) => !entry.isIntersecting).map((entry) => entry.target));
  });
  for (const btn of cards) gone.observe(btn);
}

export default {
  id: 'regras',
  html: `
<section class="sec regras" id="regras" data-theme="dark" aria-labelledby="regras-title" style="--regras-min-logo:${MIN_LOGO_PX}px;--regras-word-x:${LOCKUP.wordmarkX}px;--regras-word-y:${LOCKUP.wordmarkY}px;--regras-swap-x:${LOCKUP.w - SYMBOL_W}px">
  <div class="sec__inner">
    <header class="sec__head sec__head--split">
      <p class="eyebrow" data-reveal>Regras de uso</p>
      <h2 class="sec__title" id="regras-title" data-reveal>Espaço para respirar.</h2>
      <p class="sec__lead regras__copy" data-reveal data-reveal-delay="0.1">Nenhum elemento pode invadir a área ao redor da marca. A medida <span class="regras__x">x</span> equivale à altura do “u” do logotipo e acompanha a marca em qualquer tamanho.</p>
    </header>

    <div class="regras__stage card" data-reveal>
      <div class="regras__canvas">
        <h3 class="label regras__tag">Área de proteção</h3>
        <p class="regras__key"><span class="regras__x">x</span> = altura do “u”</p>
        ${stageSVG}
      </div>
      <div class="regras__panel">
        <div class="regras__control">
          <label class="label" for="regras-size">Tamanho da marca</label>
          <input class="regras__range" id="regras-size" type="range" min="${SIZE.min}" max="${SIZE.max}" step="1" value="${SIZE.start}">
        </div>
        <dl class="regras__readout">
          <div class="regras__metric">
            <dt class="label">Largura da assinatura</dt>
            <dd class="regras__value"><span data-out="w">0</span><span class="regras__unit">px</span></dd>
          </div>
          <div class="regras__metric">
            <dt class="label">Valor de <span class="regras__lower">x</span></dt>
            <dd class="regras__value"><span data-out="x">0</span><span class="regras__unit">px</span></dd>
          </div>
        </dl>
      </div>
    </div>

    <div class="regras__block">
      <header class="regras__head">
        <div class="regras__head-main">
          <p class="label regras__kicker" data-reveal>Tamanho mínimo</p>
          <h3 class="sec__title sec__title--s" id="regras-mins-title" data-reveal>Pequeno, mas legível.</h3>
        </div>
        <p class="sec__text regras__copy" data-reveal data-reveal-delay="0.1">Abaixo destes tamanhos a marca perde leitura. Quando o espaço for menor que o mínimo do logotipo, use o símbolo isolado ou o ícone.</p>
      </header>
      <ul class="regras__mins" aria-labelledby="regras-mins-title" data-reveal="stagger">${MIN_SIZES.map(minCard).join('')}
      </ul>
    </div>

    <div class="regras__block">
      <header class="regras__head">
        <div class="regras__head-main">
          <p class="label regras__kicker" data-reveal>Usos incorretos</p>
          <h3 class="sec__title sec__title--s" id="regras-nos-title" data-reveal>O que não fazer</h3>
        </div>
        <p class="sec__text regras__copy" data-reveal data-reveal-delay="0.1">A marca só é reconhecida se for sempre a mesma. Estas alterações estão proibidas em qualquer peça.</p>
      </header>
      <p class="regras__hint" id="regras-hint" data-reveal>
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 2.5l3.9 10.6 1.7-4.5 4.5-1.7z"/></svg>
        Passe o mouse ou toque para ver o correto.
      </p>
      <ul class="regras__nos" aria-labelledby="regras-nos-title" aria-describedby="regras-hint" data-reveal="stagger">${MISUSES.map(misuseCard).join('')}
      </ul>
    </div>
  </div>
</section>`,
  init(ctx) {
    // gatilhos de rolagem criados de cima para baixo: palco, depois tamanho mínimo
    wireStage(ctx);
    wireMinSizes(ctx);
    wireMisuses(ctx.root);
  },
};
