// Seção "evolucao" · Antes e depois.
// Fecha o capítulo 01 comparando o logo antigo (Bull AI) com o novo (Bullai) num palco com
// divisor arrastável: à esquerda do divisor fica o antes, à direita o depois.
import './evolucao.css';
import { lockupSVG, LOCKUP, WORDMARK_H } from '../../logo.js';
import { oldLogoSVG, OLD_LOGO } from '../../lib/old-logo.js';
import { HEX, MIN_SIZES } from '../../lib/brand.js';
import { clamp, lerp } from '../../lib/ui.js';

/* ---------- Encaixe dos dois logos ----------
   Os dois ficam parados no centro do palco, com a mesma altura óptica (a do símbolo) e o texto
   na mesma linha de base: só o recorte anda. Tudo é expresso em "alturas de símbolo" e vai para
   o CSS como variável: lá, a altura do símbolo é a única medida que muda com a tela. */

// Caixa real do desenho antigo, nas unidades do viewBox dele (medida com getBBox nos vetores
// de lib/old-logo.js): borda esquerda, topo e base do símbolo, e a linha de base do texto.
const OLD_INK = { left: 6, top: 14.1, bottom: 86.69, baseline: 73 };
const OLD_UNIT = 1 / (OLD_INK.bottom - OLD_INK.top); // 1 unidade do antigo, em alturas de símbolo

const minPx = (id) => MIN_SIZES.find((s) => s.id === id).px; // tamanho mínimo digital, do manual

const FIT = {
  // altura do SVG antigo (o viewBox dele tem folga em volta do desenho)
  oldH: OLD_LOGO.h * OLD_UNIT,
  // sobe o antigo o suficiente para as duas linhas de base coincidirem
  oldDy: (LOCKUP.wordmarkY + WORDMARK_H - LOCKUP.h / 2) / LOCKUP.h - (OLD_INK.baseline - OLD_LOGO.h / 2) * OLD_UNIT,
  // do centro até a borda esquerda do desenho antigo (o mais largo dos dois): com isto o CSS
  // garante que a faixa de repouso, à esquerda do divisor, não mostra nenhum pedaço dele
  oldHalf: (OLD_LOGO.w / 2 - OLD_INK.left) * OLD_UNIT,
  // altura de símbolo que deixa o logo novo na largura mínima do manual: daí não passa
  minH: (minPx('logo') * LOCKUP.h) / LOCKUP.w,
};

/* ---------- Luz atrás do logo novo ----------
   Um degradê em CSS só tem 8 bits por canal, e num tom tão escuro cada degrau aparece: no
   Firefox, que não pontilha degradês, a luz vira anéis. Aqui ela é pintada ponto a ponto num
   canvas pequeno, que o CSS estica: a queda é suave até zero e, entre dois níveis vizinhos de
   cor, quem decide é o acaso. Medidas em frações do palco. */
const GLOW = { w: 960, h: 384, alpha: 0.2, rx: 0.42, ry: 0.63 };
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

function paintGlow(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return; // sem canvas, fica o preto suave da camada
  const { w, h, alpha, rx, ry } = GLOW;
  const from = rgb(HEX.ink);
  const to = rgb(HEX.jade);
  const img = ctx.createImageData(w, h);
  const px = img.data;
  for (let y = 0, i = 0; y < h; y++) {
    const dy = ((y + 0.5) / h - 0.5) / ry;
    for (let x = 0; x < w; x++, i += 4) {
      const dx = ((x + 0.5) / w - 0.5) / rx;
      const t = Math.min(1, Math.sqrt(dx * dx + dy * dy));
      const a = alpha * (1 - t * t * (3 - 2 * t)); // 1 − smoothstep: sem quina no centro nem na borda
      const dither = Math.random();               // o mesmo sorteio nos três canais: ruído sem cor
      for (let c = 0; c < 3; c++) px[i + c] = Math.floor(from[c] + (to[c] - from[c]) * a + dither);
      px[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}

/* ---------- A história ----------
   O palco entra com o logo antigo inteiro, segura um instante e a linha varre revelando o
   novo. O divisor descansa na faixa do rótulo "Antes": o logo novo fica inteiro e limpo, e
   o botão continua à vista, com um pedaço do antes atrás dele. */
const START = 100;                                     // divisor no extremo direito: tudo "antes"
const HOLD = 0.4;                                      // s com o logo antigo inteiro antes da varredura
const ENTER = 0.5;                                     // s até o palco estar visível, se ele ainda está entrando
const SWEEP = { duration: 1.4, ease: 'power3.inOut' }; // dá para ver a linha cruzar os logos

const KEY_STEP = { ArrowRight: 4, ArrowUp: 4, ArrowLeft: -4, ArrowDown: -4 };
const KEY_JUMP = { Home: 0, End: 100 };
// Um rótulo some antes de o divisor encostar nele. Distâncias em recuos do rótulo: no repouso
// o divisor fica a 1 recuo do "Antes", que por isso está inteiro.
const TAG_FADE = { from: 0.3, to: 0.9 };
const DRAG_SLOP = 6; // px até um gesto no painel virar arrasto

const valueText = (p) => `${100 - p}% do logo novo`;

const ICON_ARROWS = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8.5 6.5L3 12l5.5 5.5M15.5 6.5L21 12l-5.5 5.5"/></svg>';
const ICON_DRAG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 8l-4 4 4 4M17 8l4 4-4 4M3 12h18"/></svg>';

// Texto do manual, sem mexer nos caracteres: onde a linha não pode quebrar, um <span> resolve.
const nowrap = (text) => `<span class="evolucao__nowrap">${text}</span>`;

const POINTS = [
  { title: 'Mais presença', text: `O símbolo ganhou peso: continua nítido de um outdoor a um favicon de ${nowrap(`${minPx('icone')} px`)}.` },
  { title: 'Mais personalidade', text: 'Logotipo desenhado sob medida, com cortes retos que conversam com o escudo.' },
  { title: 'Mais autoridade', text: 'Paleta escura com o verde como ponto de luz: a língua do mercado financeiro.' },
];

const fitStyle = `--evolucao-old-h:${FIT.oldH.toFixed(4)};--evolucao-old-dy:${FIT.oldDy.toFixed(4)};--evolucao-old-half:${FIT.oldHalf.toFixed(4)};--evolucao-min-h:${FIT.minH.toFixed(2)}px`;

export default {
  id: 'evolucao',
  html: `
<section class="sec" id="evolucao" data-theme="dark" aria-labelledby="evolucao-title">
  <div class="sec__inner">
    <header class="sec__head">
      <p class="eyebrow" data-reveal>Evolução</p>
      <h2 class="sec__title" id="evolucao-title" data-reveal>De ${nowrap('Bull AI')} para <em>Bullai.</em></h2>
    </header>

    <div class="evolucao__compare" data-reveal>
      <div class="evolucao__stage" role="group" aria-label="Antes e depois do logo" style="${fitStyle}">
        <div class="evolucao__layer evolucao__layer--antes">
          <p class="label evolucao__tag evolucao__tag--antes">Antes</p>
          ${oldLogoSVG({ cls: 'evolucao__logo evolucao__logo--antigo', label: 'Logo antigo, Bull AI' })}
        </div>
        <div class="evolucao__layer evolucao__layer--depois">
          <canvas class="evolucao__glow" width="${GLOW.w}" height="${GLOW.h}" aria-hidden="true"></canvas>
          <p class="label evolucao__tag evolucao__tag--depois">Depois</p>
          ${lockupSVG({ cls: 'evolucao__logo evolucao__logo--novo', label: 'Logo novo, Bullai' })}
        </div>
        <div class="evolucao__track">
          <div class="evolucao__divider">
            <span class="evolucao__line"></span>
            <div class="evolucao__handle" role="slider" tabindex="0" aria-label="Comparar logo antigo e novo" aria-orientation="horizontal" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${START}" aria-valuetext="${valueText(START)}">${ICON_ARROWS}</div>
          </div>
        </div>
      </div>
      <p class="label evolucao__hint">${ICON_DRAG}Arraste para comparar</p>
    </div>

    <ul class="evolucao__cols" role="list" data-reveal="stagger">
      ${POINTS.map((p) => `<li class="evolucao__col">
        <h3 class="evolucao__col-title">${p.title}</h3>
        <p class="evolucao__col-text">${p.text}</p>
      </li>`).join('\n      ')}
    </ul>
  </div>
</section>`,

  init({ root, gsap, ScrollTrigger, reduce }) {
    const compare = root.querySelector('.evolucao__compare'); // palco + dica: entram juntos
    const stage = root.querySelector('.evolucao__stage');
    const track = root.querySelector('.evolucao__track');
    const handle = root.querySelector('.evolucao__handle');
    const tagAntes = root.querySelector('.evolucao__tag--antes');
    const tagDepois = root.querySelector('.evolucao__tag--depois');

    // A luz custa uns 10 ms para pintar: fica para quando o palco estiver a uma tela de distância.
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      paintGlow(root.querySelector('.evolucao__glow'));
    }, { rootMargin: '100% 0px' });
    near.observe(stage);

    const state = { p: START };       // posição desenhada do divisor (0 = tudo novo, 100 = tudo antigo)
    let goal = START;                 // posição pedida: é a que o leitor de tela anuncia
    // Enquanto ninguém mexe, a posição sai da história: k vai de 0 (tudo "antes") a 1 (repouso)
    // e `begun` diz se a varredura já foi disparada. Com movimento reduzido o palco já nasce
    // no repouso.
    const story = { k: reduce ? 1 : 0, begun: reduce };
    let auto = true;                  // ninguém mexeu ainda
    let sweep = null;                 // varredura de entrada, enquanto estiver tocando (ou esperando)
    let drag = null;                  // gesto em andamento

    /* ---------- Desenho ---------- */
    // Medidas em px relativas ao palco (refeitas quando ele muda de tamanho).
    let box = null;
    const measure = () => {
      const s = stage.getBoundingClientRect();
      const t = track.getBoundingClientRect();
      const a = tagAntes.getBoundingClientRect();
      const left = t.left - s.left;
      const inset = a.left - s.left;
      // Faixa de repouso: o rótulo "Antes" com a mesma folga dos dois lados. A distância até o
      // começo do trilho é arredondada: o divisor anda por translate, e só com um número inteiro
      // de px a linha de 2 px sai nítida no Chrome e no Safari. O CSS recebe a medida e segura
      // o tamanho dos logos para o antigo, escondido atrás do "depois", começar depois da faixa.
      const peek = left + Math.round(a.right - s.left + inset - left);
      stage.style.setProperty('--evolucao-peek', `${peek}px`);
      box = {
        left,
        width: t.width,
        inset,
        antesEnd: a.right - s.left,
        depoisStart: tagDepois.getBoundingClientRect().left - s.left,
        rest: ((peek - left) / t.width) * 100,
      };
    };
    const fade = { antes: -1, depois: -1 };
    const setFade = (key, el, distance) => {
      const t = (distance / box.inset - TAG_FADE.from) / (TAG_FADE.to - TAG_FADE.from);
      const v = Math.round(clamp(t, 0, 1) * 100) / 100;
      if (fade[key] === v) return;
      fade[key] = v;
      el.style.opacity = v;
    };
    const render = () => {
      // o CSS recorta a camada "depois" e move o divisor a partir desta variável
      stage.style.setProperty('--evolucao-p', state.p.toFixed(3));
      const x = box.left + (box.width * state.p) / 100;
      setFade('antes', tagAntes, x - box.antesEnd);
      setFade('depois', tagDepois, box.depoisStart - x);
    };

    const setGoal = (p) => {
      goal = clamp(p, 0, 100);
      const now = Math.round(goal);
      if (Number(handle.getAttribute('aria-valuenow')) === now) return;
      handle.setAttribute('aria-valuenow', now);
      handle.setAttribute('aria-valuetext', valueText(now));
    };
    // Posição ditada pela história. O repouso depende das medidas, então isto roda de novo a
    // cada quadro da varredura e a cada mudança de tamanho, até alguém mexer.
    const follow = () => {
      if (!auto) return;
      state.p = lerp(START, box.rest, story.k);
      setGoal(story.begun ? box.rest : START); // disparada a varredura, o que se anuncia é o destino
    };
    // Leva o divisor até `p`. Sem duração (ou com movimento reduzido) ele vai direto.
    const moveTo = (p, duration = 0, ease = 'expo.out') => {
      setGoal(p);
      if (reduce || !duration) {
        gsap.killTweensOf(state);
        state.p = goal;
        render();
        return;
      }
      gsap.to(state, { p: goal, duration, ease, overwrite: true, onUpdate: render });
    };
    // A pessoa assumiu o controle: a história sai de cena e o divisor fica onde ela puser.
    const takeOver = () => {
      if (!auto) return;
      auto = false;
      if (sweep) { sweep.kill(); sweep = null; }
      setGoal(state.p); // no meio da varredura, as setas partem de onde o divisor está
    };

    /* ---------- Mouse e toque ----------
       Pelo botão, o divisor acompanha o ponteiro 1:1. No painel, o mouse leva o divisor até o
       ponto clicado e, se continuar arrastando, o divisor persegue o ponteiro. O toque no painel
       espera virar arrasto horizontal ou toque parado: pode ser só o começo de uma rolagem. */
    const pointerToP = (clientX) => ((clientX - drag.rect.left - drag.grab) / drag.rect.width) * 100;
    const engage = () => {
      takeOver();
      stage.classList.add('is-dragging');
    };

    stage.addEventListener('pointerdown', (e) => {
      if (drag || (e.pointerType === 'mouse' && e.button !== 0)) return;
      const rect = track.getBoundingClientRect();
      const onHandle = handle.contains(e.target);
      drag = {
        id: e.pointerId, rect, x0: e.clientX,
        // pelo botão, guarda onde ele foi pego para o divisor não saltar para o ponteiro
        grab: onHandle ? e.clientX - (rect.left + (rect.width * state.p) / 100) : 0,
        mode: onHandle ? 'direct' : e.pointerType === 'touch' ? 'wait' : 'jump',
      };
      stage.setPointerCapture(e.pointerId);
      if (drag.mode === 'wait') return;
      engage();
      if (drag.mode === 'jump') moveTo(pointerToP(e.clientX), 0.6);
    });
    stage.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (drag.mode === 'direct') { moveTo(pointerToP(e.clientX)); return; }
      if (drag.mode !== 'chase') {
        if (Math.abs(e.clientX - drag.x0) <= DRAG_SLOP) return;
        if (drag.mode === 'wait') engage();
        drag.mode = 'chase';
      }
      moveTo(pointerToP(e.clientX), 0.3, 'power3.out');
    });
    const endDrag = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const released = e.type === 'pointerup';
      const tapped = released && drag.mode === 'wait';
      const used = tapped || drag.mode !== 'wait';
      if (tapped) { takeOver(); moveTo(pointerToP(e.clientX), 0.6); } // toque parado: vai até lá
      drag = null;
      stage.classList.remove('is-dragging');
      // Como num controle nativo: depois de mexer com o ponteiro o foco fica no botão (as setas
      // já funcionam), mas sem anel. O anel de foco volta quando uma tecla move o divisor.
      if (used && released) {
        handle.classList.add('is-quiet');
        handle.focus({ preventScroll: true });
      }
    };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
    stage.addEventListener('lostpointercapture', endDrag); // captura perdida sem pointerup

    /* ---------- Teclado ---------- */
    handle.addEventListener('blur', () => handle.classList.remove('is-quiet'));
    handle.addEventListener('keydown', (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return; // atalhos do navegador (voltar, avançar) seguem valendo
      const step = KEY_STEP[e.key];
      const jump = KEY_JUMP[e.key];
      if (step === undefined && jump === undefined) return;
      e.preventDefault();
      handle.classList.remove('is-quiet');
      takeOver();
      if (jump !== undefined) moveTo(jump, 0.6);
      else moveTo(goal + step, 0.3, 'power3.out');
    });

    const layout = () => { measure(); follow(); render(); };
    layout();
    new ResizeObserver(layout).observe(stage);

    if (reduce) return; // movimento reduzido: o palco fica no repouso, sem varredura

    /* ---------- Entrada ----------
       A história toca uma vez, na primeira vez em que o palco aparece inteiro na tela (venha a
       pessoa de cima, de baixo ou por âncora): é para ser vista do começo ao fim. O trecho vai
       da base do palco entrando na tela até o topo encostar no menu; num visor baixo demais
       para o palco caber, vale um trecho mínimo. */
    const navH = parseFloat(getComputedStyle(root).getPropertyValue('--nav-h')) || 0;
    ScrollTrigger.create({
      trigger: stage, start: 'bottom bottom',
      end: () => `+=${Math.max(120, window.innerHeight - stage.offsetHeight - navH)}`,
      onToggle: (self) => {
        if (!self.isActive) return;
        self.kill();
        if (!auto) return;
        story.begun = true;
        follow();
        // Se o palco ainda está surgindo (chegada por âncora, rolagem rápida), a espera cobre
        // também a entrada: o logo antigo precisa ser visto inteiro antes de a linha andar.
        const entering = Number(getComputedStyle(compare).opacity) < 0.8;
        sweep = gsap.to(story, {
          k: 1, delay: HOLD + (entering ? ENTER : 0), duration: SWEEP.duration, ease: SWEEP.ease,
          onUpdate: () => { follow(); render(); },
          onComplete: () => { sweep = null; stage.classList.add('is-landed'); },
        });
      },
    });
  },
};
