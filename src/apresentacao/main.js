import './styles.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { SECTIONS } from './sections/index.js';
import { insertSections, initSections } from './lib/sections.js';
import { $, $$, toast, copyText, copyWithToast, cssUrl } from './lib/ui.js';

gsap.registerPlugin(ScrollTrigger);

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

const params = new URLSearchParams(location.search);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = () => window.matchMedia('(max-width: 900px)').matches;

/* Texturas do Figma usadas no CSS global (caminho relativo, fora do bundle) */
document.documentElement.style.setProperty('--tx-luz', cssUrl('img/figma/luz-coluna.jpg'));
document.documentElement.style.setProperty('--tx-caus', cssUrl('img/figma/causticas-claro.png'));

/* ---------- Seções: o HTML entra já no carregamento ---------- */
insertSections($('main'), SECTIONS);

/* ---------- Rolagem suave ---------- */
const lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: true });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
lenis.stop();
window.__lenis = lenis;

/* ---------- Ícone 3D ----------
   O estado (S) existe desde já, para as animações poderem mexer nele. A cena 3D em si
   é montada depois do primeiro quadro: preparar o WebGL custa algumas centenas de
   milissegundos e a intro não precisa do ícone nos primeiros 3 segundos. */
const S = { vx: 0.5, vy: 0.5, size: 0, rx: 0, ry: 0, rz: 0, spin: 0, glow: 0, float: 1, parallax: 1 };
if (reduce) { S.float = 0; S.parallax = 0; } // movimento reduzido: sem flutuar nem seguir o ponteiro
window.__icon = S;
let icon = null;
let iconTried = false;
// O ícone 3D saiu: a marca no hero agora é feita de linhas de luz (src/logo.js).
document.body.classList.add('no-3d');
function mountIcon() {}

const POSE_KEYS = ['vx', 'vy', 'size', 'rx', 'ry', 'rz', 'spin', 'glow'];
const HERO_POSE = { vx: 0.745, vy: 0.75, size: 0.27, rx: 0.2, ry: -0.52, rz: 0.07, spin: 0, glow: 0.6 };
const HERO_POSE_M = { vx: 0.5, vy: 0.7, size: 0.2, rx: 0.18, ry: -0.4, rz: 0.05, spin: 0, glow: 0.55 };
const MANIFESTO_POSE = { vx: 0.79, vy: 0.5, size: 0.34, rx: 0.06, ry: 0.3, rz: -0.04, spin: Math.PI * 2, glow: 0.75 };
const heroPose = () => (isMobile() ? HERO_POSE_M : HERO_POSE);

/* ---------- Vídeo do mar ao fundo: some sem erro se o arquivo não existir ---------- */
{
  const v = $('.hero__video');
  const src = v?.querySelector('source');
  const fail = () => v.classList.add('is-off');
  src?.addEventListener('error', fail);
  v?.addEventListener('error', fail);
  v?.addEventListener('playing', () => v.classList.add('is-on'));
  if (v) {
    v.muted = true;
    const tocar = () => v.play?.().catch(() => {});
    tocar();
    v.addEventListener('canplay', tocar, { once: true });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') tocar(); });
    window.addEventListener('pointerdown', tocar, { once: true });
  }
}

/* ---------- Entrada do hero ---------- */
/* A logo nasce de uma linha: a linha se abre, o contorno se desenha a partir dela,
   o preenchimento em Espuma entra e o traço some. Tudo em 1,9 s. */
const hlPaths = Array.from(document.querySelectorAll('.hl path'));
for (const p of hlPaths) {
  const len = p.getTotalLength();
  p.style.strokeDasharray = `${len} ${len}`;
}
function logoIn() {
  const tl = gsap.timeline();
  tl.set(hlPaths, { strokeDashoffset: (i, el) => el.getTotalLength(), fillOpacity: 0, strokeOpacity: 1 })
    .set('.wm-div', { scaleY: 0.006, transformOrigin: '50% 50%' })
    .fromTo('.hl-linha', { scaleX: 0, opacity: 1, transformOrigin: '50% 50%' }, { scaleX: 1, duration: 0.35, ease: 'power3.out' }, 0)
    .to(hlPaths, { strokeDashoffset: 0, duration: 0.85, ease: 'power2.inOut', stagger: 0.025 }, 0.25)
    .to('.hl-linha', { opacity: 0, duration: 0.4, ease: 'power1.out' }, 0.35)
    .to('.wm-div', { scaleY: 1, duration: 0.6, ease: 'expo.out' }, 0.4)
    .to(hlPaths, { fillOpacity: 1, duration: 0.5, ease: 'power2.out', stagger: 0.015 }, 1.05)
    .to(hlPaths, { strokeOpacity: 0, duration: 0.35, ease: 'power1.out' }, 1.55);
  return tl;
}
window.__logoIn = logoIn;

function heroIn() {
  const tl = gsap.timeline();
  tl.call(placeOnda, null, 0) // mede de novo na hora em que o hero aparece
    .fromTo('.aurora', { opacity: 0 }, { opacity: 1, duration: 2.4, ease: 'power2.out' }, 0)
    .fromTo('.hero__video', { opacity: 0 }, { opacity: 1, duration: 2.2, ease: 'power1.out' }, 0)
    .add(logoIn(), 0.05)
    .fromTo('.nav', { y: -24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'power3.out' }, 0.55)
    .fromTo('.hero__foot', { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'power3.out' }, 0.85);
  return tl;
}

/* ---------- Intro: o símbolo se desenha ---------- */
function buildIntro() {
  const intro = $('.intro');
  const parts = $$('.intro__symbol path');
  for (const p of parts) {
    const len = p.getTotalLength();
    p.style.strokeDasharray = `${len} ${len}`;
    p.style.strokeDashoffset = `${len}`;
  }
  const part = (id) => parts.find((p) => p.dataset.part === id);
  const halves = [part('onda-1'), part('onda-2')];
  const counter = { v: 0 };
  const countEl = $('.intro__count');

  const tl = gsap.timeline({ paused: true });
  tl.to(counter, {
    v: 100, duration: 2.7, ease: 'power2.inOut',
    onUpdate: () => { countEl.textContent = String(Math.round(counter.v)).padStart(3, '0'); },
  }, 0)
    .to(halves, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut', stagger: 0.18 }, 0.1)
    .to(parts, { fillOpacity: 1, duration: 0.55, ease: 'power2.out', stagger: 0.04 }, 1.6)
    .to(parts, { strokeOpacity: 0, duration: 0.45 }, 1.95)
    .to('.intro__glow', { opacity: 1, scale: 1, duration: 1.1, ease: 'power2.out' }, 1.65)
    .to('.intro__symbol', { scale: 0.9, duration: 0.35, ease: 'power2.in' }, 2.6)
    .to('.intro__meta', { opacity: 0, duration: 0.3 }, 2.65)
    .fromTo(intro, { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.05, ease: 'expo.inOut', immediateRender: false }, 2.85)
    .add(heroIn(), 3.1)
    .add(() => { intro.style.visibility = 'hidden'; }, 3.95)
    // Libera a rolagem assim que o convite "Role para começar" termina de aparecer
    // (as últimas luzes do hero ainda assentam, mas nada que dispute com a rolagem).
    .call(start, null, 5.0);
  return tl;
}

/* ---------- Cenas de rolagem da abertura (hero e manifesto) ---------- */
function buildOpening() {
  const words = $$('.manifesto__title .w');
  if (reduce) {
    gsap.set(words, { opacity: 1 });
    return;
  }
  gsap.to('.hero__title', {
    y: () => -window.innerHeight * 0.14, opacity: 0.12, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to('.hero__foot', {
    autoAlpha: 0, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: '22% top', scrub: true },
  });

  buildManifesto(words);
}

/* Manifesto: as palavras acendem com a rolagem. A cena fica presa (pin) só quando o texto
   inteiro cabe na janela, abaixo do menu. Quando não cabe (celular baixo, celular deitado,
   notebook de tela curta), o pin seguraria a seção com o fim do texto fora da tela enquanto
   ele se revela; aí a mesma leitura acontece com a seção correndo normalmente.
   A medida é refeita a cada refresh do ScrollTrigger (ele já ignora o sobe e desce da barra
   do navegador no celular); se o modo mudar, a cena é desfeita e montada no outro. */
const MANIFESTO_FOLGA = 24; // respiro mínimo entre o fim do texto e a borda de baixo da janela
function buildManifesto(words) {
  const man = $('.manifesto');
  const inner = $('.manifesto__inner');
  const cabe = () => parseFloat(getComputedStyle(man).paddingTop) + inner.offsetHeight + MANIFESTO_FOLGA <= window.innerHeight;
  let ctx = null;
  let preso = null;
  const montar = () => {
    ctx?.revert();
    preso = cabe();
    ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: preso
          ? { trigger: man, start: 'top top', end: '+=150%', pin: true, anticipatePin: 1, scrub: 0.8 }
          : { trigger: inner, start: 'top 85%', end: 'bottom 92%', scrub: 0.8 },
      });
      tl.to(words, { opacity: 1, duration: 0.4, stagger: 0.14, ease: 'none' })
        .fromTo('.manifesto__body', { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.18, ease: 'power2.out' }, '-=0.1')
        .fromTo('.markets li', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.06, ease: 'power2.out' }, '-=0.2');
      if (preso) tl.to({}, { duration: 0.5 }); // a frase pronta fica um pouco na tela antes de soltar
    });
  };
  montar();
  ScrollTrigger.addEventListener('refresh', () => {
    if (cabe() === preso) return;
    // fora do refresh em curso: desfaz, monta no outro modo e mede a página de novo
    requestAnimationFrame(() => {
      if (cabe() === preso) return;
      montar();
      ScrollTrigger.refresh();
    });
  });
}

/* ---------- A onda em linhas desce com a página ----------
   No topo ela ocupa o lugar do símbolo na assinatura do hero. Com a rolagem, solta da
   assinatura, cresce e vai para a direita do manifesto, que fica preso; quando o capítulo
   seguinte chega, ela desce e se apaga. */
let iconLive = false;
// Onde a onda mora no topo: o espaço do símbolo na assinatura do hero (.wm-slot).
function ondaHome() {
  const r = $('.wm-slot').getBoundingClientRect();
  return { x: r.left, y: r.top + (lenis.scroll ?? window.scrollY), w: r.width };
}
// A onda é uma camada fixa: sem isso ela fica no canto de cima, no tamanho natural do SVG.
// Por isso ela vai para o lugar antes de o hero aparecer (e não só quando a rolagem é
// liberada, quase 2 s depois). Até lá fica escondida pelo CSS (.onda sem .is-placed).
function placeOnda() {
  const onda = $('.onda');
  if (!onda || !$('.wm-slot')) return;
  const h = ondaHome();
  gsap.set(onda, { width: h.w });
  if ((lenis.scroll ?? window.scrollY) < 2) gsap.set(onda, { x: h.x, y: h.y, scale: 1 });
  onda.classList.add('is-placed');
}
function wireOnda() {
  const onda = $('.onda');
  if (!onda || !$('.wm-slot')) return;
  const home = ondaHome;
  const place = placeOnda;
  place();
  const alvo = () => {
    const h = home();
    const vw = window.innerWidth; const vh = window.innerHeight;
    const w = isMobile() ? vw * 0.7 : Math.min(vw * 0.32, 560);
    const hgt = w * 233 / 424;
    const cx = isMobile() ? vw * 0.5 : vw * 0.74;
    const cy = isMobile() ? vh * 0.3 : vh * 0.52;
    return { s: w / h.w, x: cx - w / 2, y: cy - hgt / 2 };
  };
  const ida = gsap.timeline({
    scrollTrigger: { trigger: '.hero', start: 'top top', endTrigger: '.manifesto', end: 'top top', scrub: 1, invalidateOnRefresh: true, onRefresh: place },
  });
  ida.fromTo(onda, { x: () => home().x, y: () => home().y, scale: 1 }, { x: () => alvo().x, y: () => alvo().y, scale: () => alvo().s, transformOrigin: '0 0', ease: 'power2.inOut', immediateRender: false }, 0)
    .to(onda, { opacity: isMobile() ? 0.35 : 1, ease: 'none' }, 0);
  const prox = $('#oceano') || $('#evolucao') || $('.sec');
  gsap.timeline({ scrollTrigger: { trigger: prox, start: 'top 98%', end: 'top 62%', scrub: 1, invalidateOnRefresh: true } })
    .to(onda, { y: () => alvo().y + window.innerHeight * 0.45, opacity: 0, ease: 'power1.in' });
  // respiração lenta dos ecos (a água nunca para)
}

/* ---------- Menu: tema, link ativo e progresso ---------- */
// Seção → link do menu que fica aceso. O valor é a âncora do link (o capítulo começa nela):
// o capítulo 07 Aplicações abre na visão geral (#visao) e segue nos trilhos e na rua.
const NAV_GROUP = {
  essencia: 'essencia', oceano: 'essencia', evolucao: 'essencia',
  plataforma: 'plataforma', metodo: 'plataforma', arquetipo: 'plataforma', publico: 'plataforma', voz: 'plataforma',
  simbolo: 'simbolo', bordado: 'simbolo', logotipo: 'simbolo', regras: 'simbolo', arquitetura: 'simbolo',
  cores: 'cores', tipografia: 'tipografia',
  luz: 'elementos', elementos: 'elementos', fotografia: 'elementos',
  visao: 'visao', tela: 'visao', redes: 'visao', reuniao: 'visao', rotina: 'visao', espaco: 'visao',
  kit: 'kit',
};

// O tema do menu é o da seção que passa por baixo dele; com o menu de tela cheia
// aberto, é sempre escuro.
const navState = { theme: 'dark', menuOpen: false };
function paintNav() {
  $('.nav').dataset.theme = navState.menuOpen ? 'dark' : navState.theme;
}

function wireNav() {
  const nav = $('.nav');
  const links = $$('.nav__links a');
  const setActive = (group) => {
    for (const a of links) {
      if (a.getAttribute('href') === `#${group}`) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
  };
  const blocks = [
    { el: $('.hero'), theme: 'dark', group: null },
    { el: $('.manifesto'), theme: 'dark', group: 'essencia' },
    ...SECTIONS.map((s) => {
      const el = document.getElementById(s.id);
      return el ? { el, theme: el.dataset.theme || 'dark', group: NAV_GROUP[s.id] || null } : null;
    }).filter(Boolean),
  ].map((b, i) => ({ ...b, i }));
  const byEl = new Map(blocks.map((b) => [b.el, b]));

  // Qual bloco cobre uma linha horizontal da janela? Um IntersectionObserver com a raiz
  // reduzida a essa linha responde direto do layout, rolando para baixo ou para cima,
  // sem depender das posições que o ScrollTrigger guarda (que mudam com cada cena presa).
  const watchLine = (lineY, onChange) => {
    const inside = new Set();
    const below = Math.max(0, window.innerHeight - lineY);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) inside.add(e.target);
        else inside.delete(e.target);
      }
      let best = null;
      for (const el of inside) {
        const b = byEl.get(el);
        if (!best || b.i > best.i) best = b; // na divisa entre dois blocos, vale o de baixo
      }
      if (best) onChange(best);
    }, { rootMargin: `-${lineY}px 0px -${below}px 0px`, threshold: 0 });
    for (const b of blocks) io.observe(b.el);
    return io;
  };
  let observers = [];
  const watch = () => {
    observers.forEach((io) => io.disconnect());
    observers = [
      watchLine(44, (b) => { navState.theme = b.theme; paintNav(); }),           // meio do menu
      watchLine(Math.round(window.innerHeight / 2), (b) => setActive(b.group)), // meio da janela
    ];
  };
  watch();
  let resizeTimer = 0;
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(watch, 150); });

  ScrollTrigger.create({
    start: () => window.innerHeight * 0.85, end: 'max',
    onToggle: (self) => nav.classList.toggle('is-scrolled', self.isActive),
  });
  gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
}

/* ---------- Ordem dos gatilhos ----------
   O ScrollTrigger recalcula as posições na ordem da sua lista interna, e cada cena
   presa (pin) só abre o seu espaço na página quando chega a vez dela. Um gatilho
   medido antes de um pin que fica acima (ou dentro) do seu elemento sai errado.
   Quando uma seção recria um pin (por exemplo ao cruzar um ponto de quebra do
   matchMedia), ele vai para o fim da lista. Por isso, antes de cada refresh:
   primeiro todos os pins, de cima para baixo; depois os demais, na ordem em que já
   estavam (só os pins mudam o layout, então os outros podem ser medidos depois). */
function sortTriggersTopDown() {
  ScrollTrigger.sort((a, b) => {
    const prio = (b.vars.refreshPriority || 0) - (a.vars.refreshPriority || 0);
    if (prio) return prio;
    const pa = Boolean(a.pin);
    const pb = Boolean(b.pin);
    if (pa !== pb) return pa ? -1 : 1;
    if (!pa || a.pin === b.pin) return 0;
    const rel = a.pin.compareDocumentPosition(b.pin);
    if (rel & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
    if (rel & Node.DOCUMENT_POSITION_PRECEDING) return 1;
    return 0;
  });
}
ScrollTrigger.addEventListener('refreshInit', sortTriggersTopDown);

/* ---------- Menu em tela cheia (telas estreitas) ---------- */
function wireMenu() {
  const btn = $('.nav__menu');
  const menu = $('.menu');
  if (!btn || !menu) return;
  const isOpen = () => btn.getAttribute('aria-expanded') === 'true';
  const set = (open) => {
    if (open === isOpen()) return;
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('.sr-only').textContent = open ? 'Fechar menu' : 'Abrir menu';
    menu.classList.toggle('is-open', open);
    menu.inert = !open;
    $('main').inert = open;
    navState.menuOpen = open;
    paintNav();
    if (open) lenis.stop();
    else lenis.start();
  };
  btn.addEventListener('click', () => set(!isOpen()));
  // fecha ao escolher uma seção; a rolagem até a âncora fica por conta do Lenis
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) { set(false); btn.focus(); }
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', (m) => { if (m.matches) set(false); });
}

/* ---------- Orquestração ---------- */
const intro = buildIntro();
let started = false;
function start() {
  if (started) return;
  started = true;
  document.body.classList.remove('is-loading');
  mountIcon();
  lenis.start();
  // ordem do documento: abertura, seções, depois os gatilhos globais
  buildOpening();
  initSections(SECTIONS, { gsap, ScrollTrigger, lenis, reduce, toast, copyText, copyWithToast });
  wireOnda();
  wireNav();
  wireMenu();
  ScrollTrigger.refresh();
  iconLive = true;
  if (location.hash.length > 1) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) lenis.scrollTo(target, { immediate: true, force: true });
  }
  window.__ready = true;
}
intro.eventCallback('onComplete', start);
window.addEventListener('load', () => { if (started) ScrollTrigger.refresh(); });
// Até a rolagem ser liberada nenhum ScrollTrigger cuida da onda: se a janela mudar de
// tamanho durante a abertura, ela acompanha o símbolo daqui.
window.addEventListener('resize', () => { if (!started) placeOnda(); });

// Rede de segurança para a hora da reunião: se por qualquer motivo a abertura não
// chegar ao fim (aba em segundo plano, erro num navegador antigo), a página destrava
// sozinha em vez de ficar parada na tela de abertura.
function unlockAnyway() {
  if (started) return;
  try { intro.progress(1); } catch (err) { console.error('abertura interrompida', err); }
  if (!started) {
    try { start(); } catch (err) { console.error('início interrompido', err); }
  }
  document.body.classList.remove('is-loading');
  const el = $('.intro');
  if (el) el.style.visibility = 'hidden';
}

const seek = params.get('seek');
if (seek !== null) {
  // Modo de inspeção: congela a intro num instante (ex.: ?seek=1.4).
  mountIcon();
  placeOnda();
  intro.seek(parseFloat(seek) || 0).pause();
  window.__ready = true;
} else if (reduce || params.has('skip') || location.hash.length > 1) {
  // sem intro, mas ainda assim só depois da fonte: as seções medem texto no init
  (document.fonts?.ready ?? Promise.resolve()).then(() => { mountIcon(); placeOnda(); intro.progress(1); logoIn(); });
} else {
  // Pular a abertura: clique, ou uma tecla de "seguir em frente". Atalhos com Cmd, Ctrl
  // ou Alt não contam (senão entrar em tela cheia com Cmd+Ctrl+F pularia a abertura).
  const SKIP_KEYS = new Set(['Escape', 'Enter', ' ', 'ArrowDown', 'ArrowRight', 'PageDown']);
  const skip = () => { if (intro.progress() < 1) intro.progress(1); };
  const onKey = (e) => {
    if (started) { window.removeEventListener('keydown', onKey); return; }
    if (e.metaKey || e.ctrlKey || e.altKey || !SKIP_KEYS.has(e.key)) return;
    e.preventDefault();
    skip();
  };
  $('.intro').addEventListener('click', skip);
  window.addEventListener('keydown', onKey);

  // A abertura só começa com a aba à vista: quem abre o link em segundo plano e troca
  // para a aba na hora de apresentar vê a abertura desde o começo.
  const whenVisible = (fn) => {
    if (document.visibilityState === 'visible') { fn(); return; }
    const on = () => {
      if (document.visibilityState !== 'visible') return;
      document.removeEventListener('visibilitychange', on);
      fn();
    };
    document.addEventListener('visibilitychange', on);
  };
  (document.fonts?.ready ?? Promise.resolve()).then(() => whenVisible(() => {
    // O 3D é preparado antes, com a tela de abertura parada: assim nenhum quadro da
    // animação engasga. Dois quadros depois o relógio do GSAP já está em dia.
    mountIcon();
    placeOnda();
    requestAnimationFrame(() => requestAnimationFrame(() => intro.play()));
  }));
}
if (seek === null) {
  // conta só o tempo com a aba visível: em segundo plano o navegador pausa as animações
  let visibleMs = 0;
  let lastTick = performance.now();
  const guard = setInterval(() => {
    const now = performance.now();
    if (document.visibilityState === 'visible') visibleMs += now - lastTick;
    lastTick = now;
    if (started) clearInterval(guard);
    else if (visibleMs > 12000) { clearInterval(guard); unlockAnyway(); }
  }, 500);
}

if (typeof __DEV__ !== 'undefined' && __DEV__ && location.protocol.startsWith('http')) {
  new EventSource('/esbuild').addEventListener('change', () => location.reload());
}
