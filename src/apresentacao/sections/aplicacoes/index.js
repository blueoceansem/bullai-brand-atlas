// Capítulo 07 · Aplicações: a marca em uso, em trilhos (tela, redes, comercial, espaço e corpo).
// Tela larga: um palco de 100vh fica preso e a rolagem vertical desliza o trilho de painéis
// para o lado. Celular, janela baixa ou "reduzir movimento": os painéis viram uma pilha vertical.
// Cada trilho é uma seção própria feita por galeria(); o comportamento é o mesmo em todos.
import './aplicacoes.css';
import { $, $$, clamp } from '../../lib/ui.js';
import { DUR as REVEAL_S } from '../../lib/motion.js'; // duração (s) da entrada padrão da casca
import { galeriaHtml, GRUPOS } from './markup.js';

const WIDE = '(min-width: 901px) and (min-height: 560px)';
const NARROW = `not all and ${WIDE}`;

// Respiros do pin, em fração da altura da janela: a cena assenta antes de o trilho andar
// e o último painel descansa antes de a página voltar a rolar.
const HOLD_IN = 0.1;
const HOLD_OUT = 0.3;

// Tempo (ms) para o verso do cartão passar a ser "o que a pessoa está vendo": a virada leva
// 800 ms e a frente só some na metade dela.
const SEEN_MS = 350;

// Duração (s) da ida ao painel vizinho pelas setas do teclado.
const STEP_S = 1;

// Controles (desta ou de outra seção) em que as setas ← e → já têm função própria.
const ARROW_OWNERS = 'input, textarea, select, [contenteditable], [role="slider"], [role="spinbutton"], [role="tablist"], [role="radiogroup"], [role="listbox"], [role="menu"]';

/* ---------- Imagens ---------- */
function wireImages({ root, imgs }, { ScrollTrigger }) {
  // A seção fica presa: as medidas têm de valer depois que cada imagem chega.
  // refresh(true) junta as chamadas próximas e espera a rolagem parar antes de medir de novo.
  const refresh = () => ScrollTrigger.refresh(true);
  for (const im of imgs) if (!im.complete) im.addEventListener('load', refresh, { once: true });

  // As imagens são "lazy", mas só o primeiro painel nasce dentro da janela: os outros ficam à
  // direita. Quando a seção se aproxima, todas passam a carregar, e nenhum painel chega em
  // branco no meio do trilho.
  ScrollTrigger.create({
    trigger: root, start: 'top 300%', once: true,
    onEnter: () => { for (const im of imgs) im.loading = 'eager'; },
  });
}

/* ---------- Leque de posts: o post apontado, focado ou tocado vem para a frente ---------- */
function wireFan({ fan }) {
  if (!fan) return;
  const slots = $$('.aplicacoes__slot', fan);
  const posts = slots.map((s) => $('.aplicacoes__post', s));
  let front = slots.findIndex((s) => s.classList.contains('is-front')); // escolha fixa (clique, toque, Enter)
  let peek = -1;                                                          // espiada (mouse por cima ou foco)

  const render = () => {
    const shown = peek >= 0 ? peek : front;
    slots.forEach((s, i) => s.classList.toggle('is-front', i === shown));
    posts.forEach((b, i) => b.setAttribute('aria-pressed', String(i === front)));
  };

  posts.forEach((post, i) => {
    post.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { peek = i; render(); } });
    post.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { peek = -1; render(); } });
    post.addEventListener('focus', () => { if (post.matches(':focus-visible')) { peek = i; render(); } });
    post.addEventListener('blur', () => { peek = -1; render(); });
    post.addEventListener('click', () => { front = i; render(); });
    // setas ← e →: passam o foco ao post vizinho
    post.addEventListener('keydown', (e) => {
      const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      posts[clamp(i + step, 0, posts.length - 1)].focus();
    });
  });
}

/* ---------- Cartão de visita: vira com o mouse, o foco, o toque e uma vez sozinho ---------- */
function wireCard({ bcard }, { gsap }) {
  if (!bcard) return { autoFlip() {} };
  // pressed = verso fixado (clique, toque, Enter); peek = espiada (mouse ou foco); auto = virada sozinha
  const s = { pressed: false, peek: false, auto: false, touched: false, since: 0 };
  let back = null; // chamada agendada que desfaz a virada automática
  const shown = () => s.pressed || s.peek || s.auto;
  const render = () => {
    const on = shown();
    if (on && bcard.getAttribute('aria-pressed') !== 'true') s.since = performance.now();
    bcard.setAttribute('aria-pressed', String(on));
  };
  const endAuto = () => { back?.kill(); back = null; s.auto = false; };

  bcard.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse') return;
    s.touched = true; s.peek = true; render();
  });
  bcard.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'mouse') return;
    s.peek = false; render();
  });
  bcard.addEventListener('focus', () => {
    if (!bcard.matches(':focus-visible')) return;
    s.touched = true; s.peek = true; render();
  });
  bcard.addEventListener('blur', () => { s.peek = false; render(); });
  // Clique, toque, Enter ou Espaço: mostra a outra face e a mantém. "A outra" em relação ao que a
  // pessoa estava vendo: se o verso mal começou a aparecer (o mouse acabou de chegar), ela ainda
  // via a frente, e o clique fixa o verso em vez de desfazer a virada.
  bcard.addEventListener('click', () => {
    const sawBack = shown() && performance.now() - s.since > SEEN_MS;
    endAuto();
    s.touched = true;
    s.pressed = !sawBack;
    if (sawBack) s.peek = false;
    render();
  });

  return {
    // Mostra o verso e volta: ensina que o cartão vira. Não insiste depois que a pessoa mexeu nele.
    autoFlip() {
      if (s.touched || s.auto || s.pressed) return;
      s.auto = true; render();
      back = gsap.delayedCall(2.4, () => { endAuto(); render(); });
    },
  };
}

/* ---------- Movimento interno de cada peça ----------
   A linha do tempo dura 1 e acompanha a passagem do painel pela janela:
   0 = começa a entrar, perto de 0,5 = em repouso, 1 = acabou de sair.
   `axis` é o eixo da passagem: 'x' no trilho horizontal, 'y' na pilha vertical.

   A geometria mora no CSS: cada peça móvel monta o próprio `transform` a partir de variáveis
   (--aplicacoes-dx, -dy, -rise, -open) e o GSAP só anima esses números. Assim o repouso é o do
   CSS e vários tweens na mesma peça não disputam o `transform` (nem ao reverter). */
function buildPass(tl, panel, axis) {
  const shift = `--aplicacoes-d${axis}`;
  // Profundidade: o que está atrás atrasa (amount > 0), o que está na frente adianta (amount < 0).
  const drift = (target, amount, unit = 'px') =>
    tl.fromTo(target, { [shift]: `${-amount}${unit}` }, { [shift]: `${amount}${unit}`, duration: 1 }, 0);
  // Assentamento: no trilho horizontal a peça sobe ao lugar enquanto o painel entra
  // (em % da própria altura). Na pilha vertical o eixo y já é o do desvio de profundidade.
  const settle = (target, percent, at = 0.12) => {
    if (axis === 'x') tl.fromTo(target, { '--aplicacoes-rise': `${percent}%` }, { '--aplicacoes-rise': '0%', duration: 0.36, ease: 'power2.out' }, at);
  };

  const foto = $('.aplicacoes__foto', panel);
  if (foto) drift(foto, 3.5, '%');

  // lâmina do Figma e vestuário: a peça sobe ao lugar enquanto o painel entra
  const lamina = $('.aplicacoes__piece--lamina .aplicacoes__fig, .aplicacoes__vest', panel);
  if (lamina) settle(lamina, 5);

  const page = $('.aplicacoes__browser-page', panel);
  if (page) {
    const view = page.parentElement;
    const tab = $('.aplicacoes__tab', panel);
    settle($('.aplicacoes__browser', panel), 6);
    if (tab) { settle(tab, 22, 0.15); drift(tab, -16); }
    // a página do site rola dentro da janela depois que o painel assenta (0,985: esconde o filete do rodapé da captura)
    const travel = () => Math.max(0, page.offsetHeight * 0.985 - view.clientHeight);
    tl.fromTo(page, { '--aplicacoes-dy': '0px' }, { '--aplicacoes-dy': () => `${-travel()}px`, duration: 0.44, ease: 'power1.inOut' }, 0.5);
  }

  const fan = $('.aplicacoes__fan', panel);
  if (fan) {
    const sides = $$('.aplicacoes__slot', fan);
    // o leque abre enquanto o painel entra: os quatro posts saem do monte no centro
    tl.fromTo(sides, { '--aplicacoes-open': 0 }, { '--aplicacoes-open': 1, duration: 0.36, ease: 'power2.out' }, 0.12);
    drift(sides, 10);
  }

  const cartoes = $('.aplicacoes__quadro--cartoes', panel);
  if (cartoes) {
    // a foto dos cartões já desliza dentro do quadro (é uma .aplicacoes__foto); a pasta vem à frente
    const pasta = $('.aplicacoes__quadro--pasta', panel);
    settle(cartoes, 6);
    settle(pasta, 22, 0.15);
    drift(pasta, -16);
  }

  const desk = $('.aplicacoes__desk', panel);
  if (desk) {
    const cardItem = $('.aplicacoes__item--card', desk);
    const mailItem = $('.aplicacoes__item--mail', desk);
    settle(cardItem, 9);
    settle(mailItem, 24, 0.15);
    drift(cardItem, -12);
    drift(mailItem, 10);
  }
}

/* ---------- Tela larga: palco preso e trilho horizontal ---------- */
function horizontal(el, ctx, card) {
  const { gsap, ScrollTrigger } = ctx;
  const { root, stage, viewport, track, panels, hud, fill } = el;
  root.classList.add('aplicacoes--h');

  const edge = () => parseFloat(getComputedStyle(track).paddingLeft) || 0;
  const distance = () => Math.max(0, track.offsetWidth - viewport.clientWidth);
  const holdIn = () => Math.round(window.innerHeight * HOLD_IN);
  const holdOut = () => Math.round(window.innerHeight * HOLD_OUT);

  // O pin dura a largura do trilho (1 px de rolagem = 1 px de trilho) mais os dois respiros.
  const pin = ScrollTrigger.create({
    trigger: stage, pin: true, start: 'top top',
    end: () => `+=${holdIn() + distance() + holdOut()}`,
    anticipatePin: 1, invalidateOnRefresh: true,
    // enquanto o palco está preso, o gesto lateral é desta seção (ver wireStageInput), não do Lenis
    onToggle: (self) => stage.toggleAttribute('data-lenis-prevent-horizontal', self.isActive),
  });

  // Repouso de um painel: encostado na margem esquerda (o último, na direita).
  // `offsetOf` é a posição do painel dentro do trilho e `shiftOf` é quanto o trilho andou até lá.
  const offsetOf = (panel) => panel.getBoundingClientRect().left - track.getBoundingClientRect().left;
  const shiftOf = (panel) => clamp(offsetOf(panel) - edge(), 0, distance());

  // O indicador mostra o painel que está sob o meio da janela. O número sai direto da posição
  // do trilho, e não de um gatilho por painel: um salto grande (âncora, barra de rolagem, tecla
  // End) pode cair no vão entre dois painéis, onde nenhum gatilho estaria ativo, e o número
  // ficaria parado no painel de antes do salto. As medidas são refeitas a cada refresh.
  const hudState = { lefts: [], span: 0, mid: 0, shown: -1 };
  const showIndex = (self) => {
    const x = self.progress * hudState.span + hudState.mid; // meio da janela, em coordenada do trilho
    let i = 0;
    while (i < hudState.lefts.length - 1 && hudState.lefts[i + 1] <= x) i++;
    if (i === hudState.shown) return;
    hudState.shown = i;
    hud.style.setProperty('--aplicacoes-i', String(i));
  };
  const measureHud = (self) => {
    hudState.lefts = panels.map(offsetOf);
    hudState.span = distance();
    hudState.mid = viewport.clientWidth / 2;
    showIndex(self);
  };

  // O trilho anda num tween só, linear e sem respiros: é ele que serve de containerAnimation.
  const range = (callbacks) => ({
    trigger: root,
    start: () => pin.start + holdIn(),
    end: () => pin.start + holdIn() + distance(),
    scrub: true, invalidateOnRefresh: true,
    ...callbacks,
  });
  const slide = gsap.to(track, { x: () => -distance(), ease: 'none', scrollTrigger: range({ onRefresh: measureHud, onUpdate: showIndex }) });
  gsap.fromTo(fill, { scaleX: 1 / panels.length }, { scaleX: 1, ease: 'none', scrollTrigger: range() });
  const restOf = (panel) => slide.scrollTrigger.start + shiftOf(panel); // em px de rolagem

  panels.forEach((panel) => {
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: panel, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true, invalidateOnRefresh: true },
    });
    // o painel que espia na borda direita fica apagado até entrar
    tl.fromTo($$('.aplicacoes__num, .aplicacoes__caption', panel), { opacity: 0.3 }, { opacity: 1, duration: 0.2, ease: 'power1.out' }, 0.03);
    buildPass(tl, panel, 'x');
  });

  // Virada automática do cartão: pouco antes de o painel dele chegar ao repouso.
  const cardPanel = el.bcard && el.bcard.closest('.aplicacoes__panel');
  if (cardPanel) ScrollTrigger.create({
    trigger: cardPanel, containerAnimation: slide,
    start: () => `left ${Math.round(offsetOf(cardPanel) - shiftOf(cardPanel) + viewport.clientWidth * 0.14)}px`,
    onEnter: card.autoFlip,
  });
  const unwire = wireStageInput(el, ctx, { pin, restOf });

  return () => {
    unwire();
    root.classList.remove('aplicacoes--h');
    hud.style.removeProperty('--aplicacoes-i');
  };
}

/* ---------- Palco preso: foco, setas e gesto lateral ----------
   A rolagem da página é vertical, mas a galeria anda para o lado. Estas três entradas
   deixam o trilho responder também a quem navega "de lado". */
function wireStageInput({ root, stage, panels }, { lenis }, { pin, restOf }) {
  // Teclado: o foco pode cair num painel que ainda está fora da janela. Leva a rolagem até ele.
  const onFocusIn = (e) => {
    if (!(e.target instanceof Element) || !e.target.matches(':focus-visible')) return;
    const panel = e.target.closest('.aplicacoes__panel');
    if (panel) lenis.scrollTo(restOf(panel), { duration: 0.9 });
  };

  // Setas ← e →: com o palco preso, vão ao painel vizinho (cômodo para apresentar em reunião).
  // O leque usa as mesmas setas entre os posts e avisa com preventDefault.
  const goal = { y: 0, until: 0 }; // destino da última seta, enquanto a rolagem está a caminho
  const onKeyDown = (e) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step || !pin.isActive || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    // se o foco está num controle que já usa as setas (campo, controle deslizante, abas), elas são dele
    if (e.target instanceof Element && e.target.closest(ARROW_OWNERS)) return;
    const stops = panels.map(restOf);
    // parte do destino ainda em curso: duas setas seguidas avançam dois painéis
    const now = performance.now();
    const from = clamp(now < goal.until ? goal.y : window.scrollY, stops[0], stops[stops.length - 1]);
    const to = step > 0 ? stops.find((s) => s > from + 2) : [...stops].reverse().find((s) => s < from - 2);
    if (to === undefined) return;
    e.preventDefault();
    goal.y = to;
    goal.until = now + STEP_S * 1000;
    lenis.scrollTo(to, { duration: STEP_S });
  };

  // Trackpad e Shift + roda: o gesto lateral também anda o trilho, só dentro do pin. Sem isto
  // o gesto não faria nada (ou viraria o "voltar página" do navegador). A conta é a mesma que
  // o Lenis faz para a roda vertical, para a rolagem sair com a mesma suavidade.
  const onWheel = (e) => {
    if (!pin.isActive || e.ctrlKey || Math.abs(e.deltaX) < Math.abs(e.deltaY)) return;
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 100 / 6 : e.deltaMode === 2 ? window.innerWidth : 1; // linhas e páginas em px
    const { lerp, duration, easing } = lenis.options;
    // 1px para dentro das pontas: o pin segue ativo e o gesto continua valendo na volta
    const to = clamp(lenis.targetScroll + e.deltaX * unit, pin.start + 1, pin.end - 1);
    lenis.scrollTo(to, { programmatic: false, lerp, duration, easing });
  };

  root.addEventListener('focusin', onFocusIn);
  window.addEventListener('keydown', onKeyDown);
  stage.addEventListener('wheel', onWheel, { passive: false });
  return () => {
    root.removeEventListener('focusin', onFocusIn);
    window.removeEventListener('keydown', onKeyDown);
    stage.removeEventListener('wheel', onWheel);
    stage.removeAttribute('data-lenis-prevent-horizontal');
  };
}

/* ---------- Celular: pilha vertical, com o mesmo movimento interno seguindo a rolagem ---------- */
function stacked(el, { gsap, ScrollTrigger }, card) {
  el.panels.forEach((panel) => {
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: $('.aplicacoes__piece', panel), start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
    });
    buildPass(tl, panel, 'y');
  });

  // Virada automática: uma vez, e só depois que o cartão assentou. Numa rolagem rápida ele
  // cruza a linha com a entrada padrão do painel ainda em curso; sem a espera, a virada
  // começaria com a peça meio transparente e a frente mal seria vista. Se o cartão sair da
  // faixa antes disso, a virada fica para a próxima passagem (vindo de cima ou de baixo).
  let wait = null;
  const cancel = () => { wait?.kill(); wait = null; };
  const arm = (self) => {
    cancel();
    wait = gsap.delayedCall(REVEAL_S, () => { card.autoFlip(); self.kill(); });
  };
  if (el.bcard) ScrollTrigger.create({
    trigger: el.bcard, start: 'top 68%', end: 'bottom 20%', // a faixa em que o cartão está inteiro na janela
    onEnter: arm, onEnterBack: arm, onLeave: cancel, onLeaveBack: cancel,
  });
  return cancel;
}

function galeria(grupo) {
  return {
    id: grupo.id,
    html: galeriaHtml(grupo),
    init(ctx) {
      const { root, gsap, reduce } = ctx;
      const el = {
        root,
        stage: $('.aplicacoes__stage', root),
        viewport: $('.aplicacoes__viewport', root),
        track: $('.aplicacoes__track', root),
        panels: $$('.aplicacoes__panel', root),
        hud: $('.aplicacoes__hud', root),
        fill: $('.aplicacoes__bar-fill', root),
        fan: $('.aplicacoes__fan', root),
        bcard: $('.aplicacoes__bcard', root),
        imgs: $$('img', root),
      };

      wireImages(el, ctx);
      wireFan(el);
      const card = wireCard(el, ctx);

      // Movimento reduzido: sem cena presa nem escovação. A pilha já mostra o estado final.
      if (reduce) return;

      // Ao cruzar o ponto de quebra, o matchMedia recria os gatilhos no fim da lista do
      // ScrollTrigger. Quem os devolve à ordem da página, antes de cada refresh, é a casca
      // (sortTriggersTopDown em src/main.js).
      const mm = gsap.matchMedia();
      mm.add(WIDE, () => horizontal(el, ctx, card));
      mm.add(NARROW, () => stacked(el, ctx, card));
    },
  };
}

export const tela = galeria(GRUPOS.tela);
export const redes = galeria(GRUPOS.redes);
export const reuniao = galeria(GRUPOS.reuniao);
export const espaco = galeria(GRUPOS.espaco);

// a prévia isolada (node build.mjs --section aplicacoes) mostra o primeiro trilho
export default tela;
