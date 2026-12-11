import './styles.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { createIcon } from './icon3d.js';
import { wordmarkMaskDataURI } from './logo.js';
import { SECTIONS } from './sections/index.js';
import { insertSections, initSections } from './lib/sections.js';
import { $, $$, toast, copyText, copyWithToast } from './lib/ui.js';

gsap.registerPlugin(ScrollTrigger);

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

const params = new URLSearchParams(location.search);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = () => window.matchMedia('(max-width: 900px)').matches;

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
function mountIcon() {
  if (iconTried) return;
  iconTried = true;
  try {
    icon = createIcon($('.stage'), S);
  } catch (err) {
    console.warn('3D indisponível neste navegador:', err);
    $('.stage')?.remove();
    document.body.classList.add('no-3d');
  }
}

const POSE_KEYS = ['vx', 'vy', 'size', 'rx', 'ry', 'rz', 'spin', 'glow'];
const HERO_POSE = { vx: 0.745, vy: 0.75, size: 0.27, rx: 0.2, ry: -0.52, rz: 0.07, spin: 0, glow: 0.6 };
const HERO_POSE_M = { vx: 0.5, vy: 0.7, size: 0.2, rx: 0.18, ry: -0.4, rz: 0.05, spin: 0, glow: 0.55 };
const MANIFESTO_POSE = { vx: 0.79, vy: 0.5, size: 0.34, rx: 0.06, ry: 0.3, rz: -0.04, spin: Math.PI * 2, glow: 0.75 };
const heroPose = () => (isMobile() ? HERO_POSE_M : HERO_POSE);

/* ---------- Malha hexagonal (vem do escudo) ---------- */
function hexTile(r, stroke, width) {
  const w = Math.sqrt(3) * r;
  const h = 3 * r;
  const hex = (cx, cy) => {
    let d = '';
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 180) * (60 * i - 90);
      d += (i ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(2) + ' ' + (cy + r * Math.sin(a)).toFixed(2);
    }
    return d + 'Z';
  };
  const d = [hex(w / 2, r), hex(0, 2.5 * r), hex(w, 2.5 * r), hex(0, -0.5 * r), hex(w, -0.5 * r)].join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w.toFixed(2)}" height="${h}" viewBox="0 0 ${w.toFixed(2)} ${h}"><path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}"/></svg>`;
  return { image: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`, size: `${w.toFixed(2)}px ${h}px` };
}
{
  const base = hexTile(34, 'rgba(244,247,246,0.55)', 1);
  const spot = hexTile(34, '#26B99A', 1.25);
  const b = $('.hero__mesh--base');
  const s = $('.hero__mesh--spot');
  b.style.backgroundImage = base.image; b.style.backgroundSize = base.size;
  s.style.backgroundImage = spot.image; s.style.backgroundSize = spot.size;
  const hero = $('.hero');
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', `${e.clientX - r.left}px`);
    hero.style.setProperty('--my', `${e.clientY - r.top}px`);
    hero.classList.add('is-pointer');
  });
  hero.addEventListener('pointerleave', () => hero.classList.remove('is-pointer'));
}

/* ---------- Luz que passa no logotipo ---------- */
$('.hero__sheen').style.setProperty('--wm-mask', wordmarkMaskDataURI());
function startSheen() {
  if (reduce) return;
  gsap.fromTo('.hero__sheen',
    { backgroundPosition: '130% 0', opacity: 0.5 },
    { backgroundPosition: '-30% 0', duration: 2.6, ease: 'power2.inOut', repeat: -1, repeatDelay: 5 });
}

/* ---------- Entrada do hero ---------- */
function heroIn() {
  const tl = gsap.timeline();
  tl.fromTo('.aurora', { opacity: 0 }, { opacity: 1, duration: 2.4, ease: 'power2.out' }, 0)
    .fromTo('.wm-letter', { y: 560 }, { y: 0, duration: 1.4, ease: 'expo.out', stagger: 0.07 }, 0.05)
    .fromTo('.hero__mesh--base', { opacity: 0 }, { opacity: 0.12, duration: 1.8, ease: 'power1.out' }, 0.5)
    .fromTo('.nav', { y: -24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'power3.out' }, 0.55)
    .fromTo('.hero__foot', { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'power3.out' }, 0.85);
  const pose = heroPose();
  tl.fromTo(S, { ...pose, size: 0, spin: -Math.PI * 1.25, glow: 0 }, { ...pose, duration: 1.9, ease: 'expo.out' }, 0.3);
  tl.add(startSheen, 1.7);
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
  const halves = [part('escudo-esq'), part('escudo-dir')];
  const bars = [part('capitel-1'), part('capitel-2')];
  const shaft = part('fuste');
  const counter = { v: 0 };
  const countEl = $('.intro__count');

  const tl = gsap.timeline({ paused: true });
  tl.to(counter, {
    v: 100, duration: 2.7, ease: 'power2.inOut',
    onUpdate: () => { countEl.textContent = String(Math.round(counter.v)).padStart(3, '0'); },
  }, 0)
    .to(halves, { strokeDashoffset: 0, duration: 1.25, ease: 'power2.inOut', stagger: 0.06 }, 0.1)
    .to(bars, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.out', stagger: 0.12 }, 0.75)
    .to(shaft, { strokeDashoffset: 0, duration: 0.75, ease: 'power2.out' }, 1.0)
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

/* ---------- Ícone 3D ao longo da página ----------
   Um único controlador decide a pose a partir da posição de rolagem (paradas
   interpoladas). Evita vários tweens escovados disputando as mesmas propriedades. */
let iconLive = false;
let iconStops = [];
const scratch = {};

function poseAt(y) {
  const st = iconStops;
  if (!st.length) return null;
  if (y <= st[0].y) return st[0].p;
  for (let i = 1; i < st.length; i++) {
    if (y <= st[i].y) {
      const a = st[i - 1];
      const b = st[i];
      const t = (y - a.y) / Math.max(1, b.y - a.y);
      const e = t * t * (3 - 2 * t);
      for (const k of POSE_KEYS) scratch[k] = a.p[k] + (b.p[k] - a.p[k]) * e;
      return scratch;
    }
  }
  return st[st.length - 1].p;
}

function wireIcon() {
  const fecho = $('#fecho');
  const slot = fecho ? $('[data-icon-slot]', fecho) : null;
  const evolucao = $('#evolucao');

  const stIn = ScrollTrigger.create({ trigger: '.manifesto', start: 'top bottom', end: () => (isMobile() ? 'top 35%' : 'top top') });
  const stOut = evolucao ? ScrollTrigger.create({ trigger: evolucao, start: 'top 95%', end: 'top 45%' }) : null;
  const stBack = slot ? ScrollTrigger.create({ trigger: fecho, start: 'top 42%', end: 'bottom bottom' }) : null;

  const fechoPose = () => {
    const vh = window.innerHeight;
    const s = slot.getBoundingClientRect();
    const f = fecho.getBoundingClientRect();
    const inside = s.top - f.top + s.height / 2; // centro do espaço reservado, dentro da seção
    const yEnd = vh - f.height + inside;         // com a seção encostada no fim da página
    return { vx: (s.left + s.width / 2) / window.innerWidth, vy: yEnd / vh, size: s.height / vh, rx: 0.14, ry: -0.42, rz: 0.04, spin: Math.PI * 4, glow: 0.7 };
  };

  const compute = () => {
    const hero = heroPose();
    const man = isMobile() ? { ...HERO_POSE_M, size: 0, glow: 0, spin: Math.PI } : MANIFESTO_POSE;
    const gone = { ...man, size: 0, glow: 0 };
    const stops = [{ y: stIn.start, p: hero }, { y: stIn.end, p: man }];
    if (stOut) stops.push({ y: stOut.start, p: man }, { y: stOut.end, p: gone });
    if (stBack) {
      const f = fechoPose();
      // volta "abrindo de frente": menos de um quarto de volta, sem passar de perfil no meio
      stops.push({ y: stBack.start, p: { ...f, size: 0, glow: 0, spin: f.spin - Math.PI * 0.45, vy: f.vy + 0.1 } }, { y: stBack.end, p: f });
    }
    for (let i = 1; i < stops.length; i++) stops[i].y = Math.max(stops[i].y, stops[i - 1].y + 1);
    iconStops = stops;
  };
  ScrollTrigger.addEventListener('refresh', compute);
  compute();

  let last = performance.now();
  gsap.ticker.add(() => {
    const now = performance.now();
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (!iconLive) return;
    const target = poseAt(lenis.scroll ?? window.scrollY);
    if (!target) return;
    const a = reduce ? 1 : 1 - Math.exp(-dt * 6.5);
    for (const k of POSE_KEYS) S[k] += (target[k] - S[k]) * a;
  });
}

/* ---------- Menu: tema, link ativo e progresso ---------- */
// Seção → link do menu que fica aceso. O valor é a âncora do link (o capítulo começa nela):
// o capítulo 07 Aplicações abre na plataforma (#produto) e segue na rotina e na galeria.
const NAV_GROUP = {
  essencia: 'essencia', evolucao: 'essencia', simbolo: 'simbolo', relevo: 'simbolo',
  logotipo: 'logotipo', regras: 'logotipo', cores: 'cores', tipografia: 'tipografia', elementos: 'elementos',
  produto: 'produto', rotina: 'produto', aplicacoes: 'produto', kit: 'kit',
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
  wireIcon();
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
  intro.seek(parseFloat(seek) || 0).pause();
  window.__ready = true;
} else if (reduce || params.has('skip') || location.hash.length > 1) {
  // sem intro, mas ainda assim só depois da fonte: as seções medem texto no init
  (document.fonts?.ready ?? Promise.resolve()).then(() => { mountIcon(); intro.progress(1); });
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
