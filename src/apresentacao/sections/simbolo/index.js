// Seção "simbolo" · Capítulo 02: construção e conceito do símbolo.
//
// Telas largas: uma cena presa. A rolagem desenha a grade, traça o contorno, preenche o
// símbolo e passa pelas três ideias, uma de cada vez.
// Celular, janela baixa e "reduzir movimento": o estado final, sem cena presa.
import './simbolo.css';
import { SYMBOL_PARTS } from '../../logo.js';
import { STAGE, GUIDES, IDEAS, TEXTS } from '../../lib/construction.js';

/* ---------- Desenho ---------- */

const RIGHT = STAGE.x + STAGE.w; // borda direita do desenho: onde terminam as linhas dos rótulos
const guideById = Object.fromEntries(GUIDES.map((g) => [g.id, g]));
const lineLength = (g) => Math.hypot(g.x2 - g.x1, g.y2 - g.y1);

// Colchete que marca a abertura do topo: vai de uma borda do eixo central à outra, um pouco
// acima do símbolo. As bordas vêm das guias do eixo, não são redigitadas.
const BRACKET = { x1: guideById['v-eixo-esq'].x1, x2: guideById['v-eixo-dir'].x1, top: -38, foot: -16 };
const bracketLength = (BRACKET.foot - BRACKET.top) * 2 + (BRACKET.x2 - BRACKET.x1);

const guidesSVG = GUIDES.map((g) =>
  `<line class="simbolo__guide simbolo__guide--${g.kind}" data-guide="${g.id}" x1="${g.x1}" y1="${g.y1}" x2="${g.x2}" y2="${g.y2}"/>`).join('');

const partsSVG = SYMBOL_PARTS.map((p) => `<path class="simbolo__part" data-part="${p.id}" d="${p.d}"/>`).join('');

// Marcador de cada ideia: linha fina do ponto de ancoragem até a borda direita do desenho,
// com um ponto na ponta. A primeira ideia (a abertura) ganha também o colchete.
const marksSVG = IDEAS.map((idea, i) => {
  const [x, y] = idea.anchor;
  const bracket = i === 0
    ? `<path class="simbolo__bracket" d="M${BRACKET.x1} ${BRACKET.foot}V${BRACKET.top}H${BRACKET.x2}V${BRACKET.foot}"/>`
    : '';
  return `<g class="simbolo__mark">${bracket}<line class="simbolo__leader" x1="${x}" y1="${y}" x2="${RIGHT}" y2="${y}"/><circle class="simbolo__dot" cx="${x}" cy="${y}" r="6"/></g>`;
}).join('');

// Cada rótulo fica na altura do seu ponto de ancoragem (em % da altura do desenho).
const ideasHTML = IDEAS.map((idea) => `
          <li class="simbolo__idea" style="--y:${(((idea.anchor[1] - STAGE.y) / STAGE.h) * 100).toFixed(2)}%">
            <h3 class="simbolo__idea-title">${idea.title}</h3>
            <p class="simbolo__idea-text">${idea.text}</p>
          </li>`).join('');

/* ---------- Cena ---------- */

const STEPS = ['Construção', ...IDEAS.map((idea) => idea.title)];

const stepsHTML = STEPS.map((name) => `
        <li><button class="simbolo__step" type="button">${name}</button></li>`).join('');

// A cena só prende quando o texto da coluna esquerda cabe inteiro na janela.
const SCENE_MQ = '(min-width: 1280px) and (min-height: 620px), (min-width: 901px) and (max-width: 1279.98px) and (min-height: 700px)';

// Roteiro, em alturas de janela roladas. A linha do tempo começa um pouco antes de o palco
// prender (as guias verticais se desenham enquanto ele chega) e termina junto com o pin.
const PRE = 0.55; // quanto da janela o palco ainda tem de subir quando o desenho começa
const PIN = 2.8;  // duração do pin
const T = {
  verticais: 0.06,
  diagonais: PRE + 0.01,
  horizontais: 0.88,
  contorno: 1.08,
  preenche: 1.6,
  camera: 1.96, // o desenho recua e abre espaço para os rótulos
  ideias: [2.04, 2.42, 2.78],
  final: 3.12,
  fim: PRE + PIN,
};
const pct = (v) => `${Math.round(v * 100)}%`; // altura de janela -> distância do ScrollTrigger

// Indicador de etapas: quando cada uma começa e quando está completa (é para lá que o clique leva).
const STEP_START = [0, T.camera, T.ideias[1], T.ideias[2]];
const STEP_SETTLE = [1.88, 2.34, 2.71, 3.06];

export default {
  id: 'simbolo',
  html: `
<section class="sec simbolo" id="simbolo" data-theme="dark" aria-labelledby="simbolo-title">
  <div class="simbolo__stage">
    <div class="sec__inner simbolo__grid">
      <header class="sec__head simbolo__head" data-reveal="stagger">
        <p class="eyebrow">02 · Símbolo</p>
        <h2 class="sec__title simbolo__title" id="simbolo-title"><span>Três ideias,</span> <span>um só símbolo.</span></h2>
        <p class="sec__lead simbolo__lead">${TEXTS.conceito}</p>
      </header>

      <div class="simbolo__draw">
        <div class="simbolo__figure">
          <span class="simbolo__glow" aria-hidden="true"></span>
          <svg class="simbolo__svg" viewBox="${STAGE.x} ${STAGE.y} ${STAGE.w} ${STAGE.h}" role="img" aria-label="Símbolo da Bullai sobre a grade de construção: uma coluna clássica dentro de um escudo hexagonal aberto no topo.">
            <g class="simbolo__guides">${guidesSVG}</g>
            <g class="simbolo__parts">${partsSVG}</g>
            <g class="simbolo__marks">${marksSVG}</g>
          </svg>
        </div>
        <ol class="simbolo__ideas" aria-label="As três ideias do símbolo">${ideasHTML}
        </ol>
      </div>

      <div class="simbolo__build" data-reveal>
        <h3 class="label simbolo__build-label">Construção</h3>
        <p class="simbolo__build-text">${TEXTS.construcao}</p>
      </div>

      <ol class="simbolo__steps" aria-label="Etapas do símbolo">${stepsHTML}
      </ol>
    </div>
  </div>
</section>`,

  init({ root, gsap, ScrollTrigger, lenis, reduce }) {
    const $ = (sel) => root.querySelector(sel);
    const $$ = (sel) => [...root.querySelectorAll(sel)];

    const stage = $('.simbolo__stage');
    const draw = $('.simbolo__draw');
    const figure = $('.simbolo__figure');
    const svg = $('.simbolo__svg');
    const glow = $('.simbolo__glow');
    const guides = $$('.simbolo__guide');
    const parts = $$('.simbolo__part');
    const marks = $$('.simbolo__mark');
    const bracket = $('.simbolo__bracket');
    const leaders = $$('.simbolo__leader');
    const dots = $$('.simbolo__dot');
    const ideasList = $('.simbolo__ideas');
    const ideas = $$('.simbolo__idea');
    const stepsList = $('.simbolo__steps');
    const steps = $$('.simbolo__step');

    const guideOf = (el) => guideById[el.dataset.guide];
    const axis = (prefix) => guides.filter((el) => el.dataset.guide.startsWith(`${prefix}-`));
    const primary = guides.filter((el) => guideOf(el).kind === 'primaria');
    const secondary = guides.filter((el) => guideOf(el).kind === 'secundaria');

    /* ---------- Medidas que o CSS não sabe calcular ----------
       --u: unidades do desenho por px de tela (os traços têm espessura em px).
       --simbolo-zoom-max e --simbolo-shift-max: até onde a câmera da cena aproxima e desloca
       o desenho para ele encher a coluna direita enquanto os rótulos ainda não entraram. */
    const measure = () => {
      const w = figure.offsetWidth;
      const h = figure.offsetHeight;
      if (!w || !h) return;
      svg.style.setProperty('--u', (1 / Math.min(w / STAGE.w, h / STAGE.h)).toFixed(4));
      const box = getComputedStyle(stage);
      const room = stage.clientHeight - parseFloat(box.paddingTop) - parseFloat(box.paddingBottom);
      const zoom = Math.max(1, Math.min(draw.clientWidth / w, room / h));
      const shift = draw.offsetLeft + draw.clientWidth / 2 - (figure.offsetLeft + w / 2);
      figure.style.setProperty('--simbolo-zoom-max', zoom.toFixed(4));
      figure.style.setProperty('--simbolo-shift-max', `${shift.toFixed(1)}px`);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(figure);
    observer.observe(stage);

    /* ---------- Traços que se desenham ----------
       Um traço de comprimento `len` fica escondido atrás do vão do dasharray e aparece quando
       o dashoffset volta a zero. A folga no vão evita o pontinho que sobra no começo do traço. */
    const hideStroke = (el, len) => gsap.set(el, { strokeDasharray: `${len + 1} ${len + 4}`, strokeDashoffset: len + 2 });

    // Guias: as contínuas usam o dashoffset. As tracejadas já gastam o dasharray com o
    // tracejado, então crescem pela ponta (x2, y2) e o padrão fica parado no lugar.
    const hideGuide = (el) => {
      const g = guideOf(el);
      if (g.kind === 'primaria') hideStroke(el, lineLength(g));
      else gsap.set(el, { attr: { x2: g.x1, y2: g.y1 } });
    };
    const drawGuide = (tl, el, vars, at) => {
      const g = guideOf(el);
      return g.kind === 'primaria'
        ? tl.to(el, { strokeDashoffset: 0, ...vars }, at)
        : tl.to(el, { attr: { x2: g.x2, y2: g.y2 }, ...vars }, at);
    };
    const restoreGuides = () => {
      for (const el of secondary) {
        el.setAttribute('x2', guideOf(el).x2);
        el.setAttribute('y2', guideOf(el).y2);
      }
    };

    /* ---------- Cena presa ---------- */
    function buildScene() {
      // estado inicial: nada desenhado, câmera próxima
      guides.forEach(hideGuide);
      gsap.set(primary, { strokeOpacity: 0.35 });
      gsap.set(secondary, { strokeOpacity: 0.2 });
      for (const p of parts) hideStroke(p, p.getTotalLength());
      gsap.set(parts, { strokeOpacity: 1, fillOpacity: 0 });
      gsap.set(figure, { '--simbolo-cam': 1 });
      gsap.set(glow, { opacity: 0 });
      gsap.set(marks, { opacity: 0 });
      hideStroke(bracket, bracketLength);
      leaders.forEach((el, i) => hideStroke(el, RIGHT - IDEAS[i].anchor[0]));
      gsap.set(dots, { scale: 0, transformOrigin: '50% 50%' });
      gsap.set(ideas, { opacity: 0, x: 14 });

      // O pin vem primeiro: os gatilhos abaixo medem o próprio palco, e o ScrollTrigger só
      // desfaz um pin para medir quando ele foi criado antes de quem mede.
      ScrollTrigger.create({ trigger: stage, start: 'top top', end: `+=${pct(PIN)}`, pin: stage });

      /* Indicador de etapas: segue a linha do tempo (já suavizada pelo scrub). Num refresh
         (janela redimensionada, cena remontada) o ScrollTrigger acerta a linha do tempo sem
         disparar onUpdate, por isso o indicador também é acertado no onRefresh. */
      const last = STEP_START.length - 1;
      let shown = '';
      function sync() {
        const t = tl.time();
        let current = 0;
        while (current < last && t >= STEP_START[current + 1]) current++;
        const done = t >= T.final;

        // o trilho chega ao nó de cada etapa no instante em que ela começa
        let fill = 1;
        if (current < last) {
          const from = STEP_START[current];
          fill = (current + (t - from) / (STEP_START[current + 1] - from)) / last;
        }
        stepsList.style.setProperty('--simbolo-progress', Math.max(0, fill).toFixed(4));

        const key = `${current}|${done}`;
        if (key === shown) return;
        shown = key;
        steps.forEach((btn, i) => {
          btn.classList.toggle('is-done', done || i < current);
          if (i === current && !done) btn.setAttribute('aria-current', 'step');
          else btn.removeAttribute('aria-current');
        });
      }

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        onUpdate: sync,
        scrollTrigger: { trigger: stage, start: `top ${pct(PRE)}`, end: `+=${pct(PRE + PIN)}`, scrub: 0.8, onRefresh: sync },
      });

      // 1. guias, uma a uma: verticais, diagonais, horizontais
      axis('v').forEach((el, i) => drawGuide(tl, el, { duration: 0.28 }, T.verticais + i * 0.06));
      axis('d').forEach((el, i) => drawGuide(tl, el, { duration: 0.21 }, T.diagonais + i * 0.05));
      axis('h').forEach((el, i) => drawGuide(tl, el, { duration: 0.14 }, T.horizontais + i * 0.04));

      // 2. contorno em jade, peça por peça: escudo, capitel, fuste
      const part = (id) => parts.filter((p) => p.dataset.part.startsWith(id));
      tl.to(part('escudo'), { strokeDashoffset: 0, duration: 0.36, stagger: 0.02 }, T.contorno)
        .to(part('capitel'), { strokeDashoffset: 0, duration: 0.12, stagger: 0.05 }, T.contorno + 0.24)
        .to(part('fuste'), { strokeDashoffset: 0, duration: 0.13 }, T.contorno + 0.35);

      // 3. preenche, o contorno some e as guias recuam
      tl.to(parts, { fillOpacity: 1, duration: 0.15, stagger: 0.012, ease: 'power1.inOut' }, T.preenche)
        .to(parts, { strokeOpacity: 0, duration: 0.09 }, T.preenche + 0.11)
        .to(primary, { strokeOpacity: 0.14, duration: 0.18 }, T.preenche + 0.02)
        .to(secondary, { strokeOpacity: 0.1, duration: 0.18 }, T.preenche + 0.02)
        .to(glow, { opacity: 1, duration: 0.2 }, T.preenche);

      // a câmera recua: o desenho vai para o lugar final e abre espaço para os rótulos
      tl.to(figure, { '--simbolo-cam': 0, duration: 0.2, ease: 'power2.inOut' }, T.camera);

      // 4 a 6. as três ideias: destaca as peças da ideia, acende o rótulo e esmaece o anterior
      IDEAS.forEach((idea, i) => {
        const at = T.ideias[i];
        const lit = parts.filter((p) => idea.parts.includes(p.dataset.part));
        const dim = parts.filter((p) => !idea.parts.includes(p.dataset.part));
        tl.to(dim, { opacity: lit.length ? 0.3 : 0.35, duration: 0.16, ease: 'power1.inOut' }, at);
        if (lit.length) tl.to(lit, { opacity: 1, duration: 0.16, ease: 'power1.inOut' }, at);
        if (i > 0) tl.to([marks[i - 1], ideas[i - 1]], { opacity: 0.45, duration: 0.12 }, at);
        tl.to(marks[i], { opacity: 1, duration: 0.04 }, at + 0.03)
          .to(dots[i], { scale: 1, duration: 0.07, ease: 'power2.out' }, at + 0.03);
        if (i === 0) tl.to(bracket, { strokeDashoffset: 0, duration: 0.1 }, at + 0.04);
        tl.to(leaders[i], { strokeDashoffset: 0, duration: 0.12 }, at + 0.07)
          .to(ideas[i], { opacity: 1, x: 0, duration: 0.1, ease: 'power2.out' }, at + 0.13);
      });

      // 7. final: tudo aceso; segura um pouco antes de soltar
      tl.to(parts, { opacity: 1, duration: 0.09, ease: 'power1.inOut' }, T.final)
        .to([...marks, ...ideas], { opacity: 1, duration: 0.09 }, T.final)
        .set({}, {}, T.fim);

      // o indicador entra por último na coluna, pouco antes de o palco prender (só opacidade:
      // continua ao alcance do teclado e do leitor de tela mesmo antes de aparecer)
      gsap.from(stepsList, {
        opacity: 0, y: 28, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: stepsList, start: 'top 94%', once: true },
      });

      /* Indicador: o clique (ou a seta, com o foco nele) leva à etapa. */
      const goTo = (i) => {
        const st = tl.scrollTrigger;
        lenis.scrollTo(st.start + (st.end - st.start) * (STEP_SETTLE[i] / T.fim), { duration: 1.3 });
      };
      const onClick = (e) => {
        const btn = e.target.closest('.simbolo__step');
        if (btn) goTo(steps.indexOf(btn));
      };
      const onKey = (e) => {
        const from = steps.indexOf(e.target.closest('.simbolo__step'));
        const to = from + (e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0);
        // nas pontas, a seta volta a rolar a página
        if (from < 0 || to === from || !steps[to]) return;
        e.preventDefault();
        steps[to].focus({ preventScroll: true });
        goTo(to);
      };
      stepsList.addEventListener('click', onClick);
      stepsList.addEventListener('keydown', onKey);
      sync();

      return () => {
        stepsList.removeEventListener('click', onClick);
        stepsList.removeEventListener('keydown', onKey);
        stepsList.style.removeProperty('--simbolo-progress');
        for (const btn of steps) {
          btn.classList.remove('is-done');
          btn.removeAttribute('aria-current');
        }
        restoreGuides();
      };
    }

    /* ---------- Sem cena: o estado final, com uma entrada única ---------- */
    function buildStatic(wide) {
      if (reduce) return null; // nada se move: o CSS já mostra o estado final

      guides.forEach(hideGuide);
      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: { trigger: figure, start: 'top 78%', once: true },
      });
      ['v', 'd', 'h'].flatMap(axis).forEach((el, i) => drawGuide(tl, el, { duration: 0.9 }, i * 0.07));
      tl.from(parts, { opacity: 0, duration: 0.8, ease: 'power2.out', stagger: 0.04 }, 0.55)
        .from(glow, { opacity: 0, duration: 1.2, ease: 'power2.out' }, 0.55)
        .from(marks, { opacity: 0, duration: 0.6, ease: 'power2.out', stagger: 0.08 }, 1.05);

      // as ideias entram no ritmo das demais entradas do site; ao lado do desenho, logo depois dele
      const enter = { opacity: 0, y: 28, duration: 0.9, ease: 'power3.out', stagger: 0.08 };
      if (wide) tl.from(ideas, enter, 1.05);
      else gsap.from(ideas, { ...enter, scrollTrigger: { trigger: ideasList, start: 'top 84%', once: true } });

      return restoreGuides;
    }

    /* ---------- Lugar de leitura ----------
       Redimensionar a janela (ou girar o tablet) muda a altura da página, e trocar de arranjo
       muda a desta seção em quase três janelas. O ScrollTrigger devolve a rolagem ao mesmo
       número de px, que passa a cair em outro ponto, às vezes em outra seção. Quem estava
       lendo aqui continua aqui, na mesma altura relativa: `place` é quanto da seção já passou
       pelo meio da janela (0 a 1). */
    let reading = null;   // gatilho que mede `place` no arranjo atual
    let place = 0;
    let keep = null;      // `place` guardado na troca de arranjo, antes de o gatilho novo medir
    let measuredFor = ''; // tamanho da janela para o qual o gatilho foi medido
    const windowSize = () => `${window.innerWidth}x${window.innerHeight}`;
    let lastSize = windowSize();
    ScrollTrigger.addEventListener('refresh', () => {
      const at = keep ?? place;
      keep = null;
      if (windowSize() === lastSize) return; // refresh sem mudança de janela: a rolagem já está certa
      lastSize = windowSize();
      if (!(at > 0 && at < 1)) return;       // a leitura estava em outra seção
      lenis.resize(); // o Lenis só mede a página nova daqui a 250 ms; sem isto ele corta o destino pelo fim antigo
      lenis.scrollTo(reading.start + (reading.end - reading.start) * at, { immediate: true, force: true });
    });

    // Um modo por vez: ao cruzar um dos limites, o GSAP desfaz o modo anterior e monta o novo.
    gsap.matchMedia().add({ scene: SCENE_MQ, wide: '(min-width: 901px)', any: 'all' }, (ctx) => {
      const { scene, wide } = ctx.conditions;
      const live = scene && !reduce;
      root.classList.toggle('is-scene', live);
      const undo = live ? buildScene() : buildStatic(wide);
      // Criado depois do pin: é medido já com o espaço que a cena abre na página. Entre um
      // redimensionamento e o refresh seguinte as posições ainda são as da janela antiga (e o
      // navegador pode mexer na rolagem nesse intervalo): essas leituras não contam.
      reading = ScrollTrigger.create({
        trigger: root, start: 'top center', end: 'bottom center',
        onRefresh: () => { measuredFor = windowSize(); },
        onUpdate: (self) => { if (measuredFor === windowSize()) place = self.progress; },
      });
      return () => {
        keep = place;
        root.classList.remove('is-scene');
        if (undo) undo();
      };
    });
  },
};
