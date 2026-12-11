// Seção 04 · Cores: paleta em acordeão, proporção de uso, contraste para texto e variáveis CSS.
// Todos os valores vêm de lib/brand.js e lib/kit.js; aqui nenhum HEX é redigitado.
import './cores.css';
import { COLORS, PROPORTION, CONTRAST, HEX, color } from '../../lib/brand.js';
import { CSS_VARS } from '../../lib/kit.js';

/* ---------- Ícones (SVG em linha, traço de 1,75 px) ---------- */
const svg = (cls, d) => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
const iconCopy = (cls) => svg(cls, '<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4h-6A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9"/>');
const iconCheck = (cls) => svg(cls, '<path d="M5 12.5l4.5 4.5L19 7.5"/>');

/* ---------- Bloco 1 · Paleta ---------- */
function columnHTML(c) {
  const rgb = c.rgb.join(', ');
  const cmyk = c.cmyk.join(', ');
  // [formato, o que vai para a área de transferência, o que o aviso mostra antes de "copiado"]
  const formats = [['HEX', c.hex, c.hex], ['RGB', rgb, `RGB ${rgb}`], ['CMYK', cmyk, `CMYK ${cmyk}`]];
  const buttons = formats.map(([key, value, notice]) => (
    `<button class="btn btn--ghost btn--s cores__btn" type="button" data-copy="${value}" data-notice="${notice}" aria-label="Copiar ${key} de ${c.name}: ${value}">Copiar ${key}</button>`
  )).join('');
  // O nome quebra sempre no mesmo ponto: a largura da coluna muda e o texto não pode refluir.
  const name = c.name.replace(' ', ' <br class="cores__quebra">');
  return `
      <li class="cores__col" data-cor="${c.id}" style="--c:${c.hex};--t:${HEX[c.fg]}">
        <button class="cores__hit" type="button" data-copy="${c.hex}" aria-label="${c.name}: copiar HEX ${c.hex}"></button>
        <div class="cores__topo">
          <p class="label cores__papel">${c.role}</p>
          <p class="cores__nome">${name}</p>
          <span class="cores__icone" aria-hidden="true">${iconCopy('cores__icone-copiar')}${iconCheck('cores__icone-feito')}</span>
        </div>
        <div class="cores__base">
          <p class="cores__hex">${c.hex}</p>
          <dl class="cores__specs">
            <div class="cores__spec"><dt>RGB</dt><dd>${rgb}</dd></div>
            <div class="cores__spec"><dt>CMYK</dt><dd>${cmyk}</dd></div>
          </dl>
          <div class="cores__acoes">${buttons}</div>
        </div>
      </li>`;
}

/* ---------- Bloco 2 · Proporção ---------- */
// A barra é só grafismo; quem carrega a informação é a legenda (sobre a barra em tela
// larga, abaixo dela em tela estreita). O número visível conta de 0 até o valor, então
// o leitor de tela recebe o valor final num texto à parte.
const segmentsHTML = PROPORTION.map((p) => `<i class="cores__seg" data-cor="${p.id}" style="--w:${p.pct};--c:${HEX[p.id]}"></i>`).join('');
const legendHTML = PROPORTION.map((p) => {
  const c = color(p.id);
  return `
          <li class="cores__leg" data-cor="${p.id}" style="--w:${p.pct};--c:${c.hex};--t:${HEX[c.fg]}">
            <span class="cores__pct"><span aria-hidden="true" data-count="${p.pct}">${p.pct}%</span><span class="sr-only">${p.pct}%</span></span>
            <span class="cores__leg-nome">${c.name}</span>
          </li>`;
}).join('');

/* ---------- Bloco 3 · Contraste ---------- */
// "Aa" usa a cor de texto do par. A descrição e a razão usam a cor que se lê bem
// sobre o fundo, para o cartão do par reprovado continuar legível.
const pairsHTML = CONTRAST.map((p) => {
  const passes = /^A{2,3}$/.test(p.level); // AA ou AAA; o resto é "só grafismo"
  return `
        <li class="cores__par" data-bg="${p.bg}" style="--c:${HEX[p.bg]};--t:${HEX[color(p.bg).fg]};--a:${HEX[p.fg]}">
          <span class="cores__aa" aria-hidden="true">Aa</span>
          <p class="cores__par-nome">${p.label}</p>
          <p class="cores__par-pe">
            <span class="cores__razao">${p.ratio}</span>
            <span class="cores__selo${passes ? '' : ' cores__selo--erro'}">${p.level}</span>
          </p>
        </li>`;
}).join('');

/* ---------- Bloco 4 · Para o código ---------- */
// O <pre> leva exatamente o texto que o botão copia, com as mesmas quebras de linha: quem
// seleciona o código à mão copia a mesma coisa. A bolinha antes de cada HEX é só visual.
const codeHTML = CSS_VARS.trimEnd().split('\n').map((line) => {
  const m = line.match(/^(\s*--[\w-]+:\s*)(#[0-9a-f]{6})(;)$/i);
  if (!m) return line;
  const [, name, hex, end] = m;
  return `<span class="cores__var">${name}</span><span class="cores__val"><i class="cores__dot" style="--c:${hex}"></i>${hex}${end}</span>`;
}).join('\n');

export default {
  id: 'cores',
  html: `
<section class="sec cores" id="cores" data-theme="dark" aria-labelledby="cores-title">
  <div class="sec__inner">
    <header class="sec__head sec__head--split">
      <p class="eyebrow" data-reveal>04 · Cores</p>
      <h2 class="sec__title" id="cores-title" data-reveal>Cinco cores. <em>Uma luz.</em></h2>
      <p class="sec__lead" data-reveal data-reveal-delay="0.08">Cada cor é uma profundidade. Abissal e Índigo dão peso, Céu é a luz que destaca o dado, Espuma é a superfície onde se conversa e Areia é só tipografia: uma palavra por peça.</p>
    </header>

    <ul class="cores__paleta" role="list" aria-label="Cores da marca">${COLORS.map(columnHTML).join('')}
    </ul>

    <div class="cores__bloco">
      <div class="cores__bloco-head" data-reveal="stagger">
        <h3 class="label cores__rotulo" id="cores-proporcao">Proporção recomendada</h3>
        <p class="sec__text">Quanto mais fundo, mais autoridade. Quanto mais perto da superfície, mais conversa. A paleta é um mergulho, não uma lista.</p>
      </div>
      <div class="cores__prop">
        <div class="cores__barra" aria-hidden="true">${segmentsHTML}</div>
        <ul class="cores__legenda" role="list" aria-labelledby="cores-proporcao">${legendHTML}
        </ul>
      </div>
    </div>

    <div class="cores__bloco">
      <div class="cores__bloco-head" data-reveal="stagger">
        <h3 class="label cores__rotulo" id="cores-contraste">Contraste para texto (WCAG 2.2)</h3>
      </div>
      <ul class="cores__pares" role="list" aria-labelledby="cores-contraste" data-reveal="stagger">${pairsHTML}
      </ul>
    </div>

    <div class="cores__bloco">
      <div class="cores__bloco-head" data-reveal="stagger">
        <h3 class="label cores__rotulo">Para o código</h3>
      </div>
      <div class="cores__codigo" data-reveal>
        <pre class="cores__pre"><code>${codeHTML}</code></pre>
        <button class="btn cores__copiar-css" type="button">${iconCopy('cores__btn-icone')}Copiar variáveis CSS</button>
      </div>
    </div>
  </div>
</section>`,

  init({ root, gsap, ScrollTrigger, reduce, copyWithToast }) {
    const paleta = root.querySelector('.cores__paleta');
    const cols = [...paleta.querySelectorAll('.cores__col')];

    /* ---------- Acordeão: uma coluna aberta por vez ----------
       Vale o gesto mais recente: mouse sobre a coluna, foco do teclado dentro dela
       ou toque. O CSS só reage à classe .is-open. */
    let openCol = null;
    const open = (col) => {
      if (col === openCol) return;
      openCol = col;
      for (const c of cols) c.classList.toggle('is-open', c === col);
    };
    // Foco que veio de clique não segura a coluna aberta; foco de teclado, sim.
    const keyboardCol = () => {
      const el = document.activeElement;
      return el && paleta.contains(el) && el.matches(':focus-visible') ? el.closest('.cores__col') : null;
    };

    // Só movimento de verdade abre (pointermove, e não pointerenter): quando a página rola
    // por baixo do mouse parado, as colunas não ficam abrindo e fechando sozinhas.
    // O Safari, depois de rolar, ainda dispara um pointermove "fantasma" no lugar onde o
    // mouse já estava. Por isso a última posição do ponteiro é guardada (na janela inteira,
    // não só na paleta) e um evento que chega nas mesmas coordenadas não conta como movimento.
    let lastX = NaN;
    let lastY = NaN;
    const rememberPointer = (e) => { lastX = e.clientX; lastY = e.clientY; };
    window.addEventListener('pointermove', rememberPointer, { passive: true });
    // Quem rola sem nunca ter mexido o mouse: o primeiro evento de entrada já dá a posição.
    window.addEventListener('pointerover', rememberPointer, { passive: true, capture: true, once: true });

    // Mouse e caneta pairam; o dedo não (no toque, quem abre é o clique, mais abaixo).
    let hoveredCol = null;
    paleta.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      if (e.clientX === lastX && e.clientY === lastY) return; // a página andou, o ponteiro não
      const col = e.target.closest('.cores__col');
      if (!col) return; // na calha entre duas colunas continua valendo a última
      hoveredCol = col;
      open(col);
    });
    paleta.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'touch') return;
      hoveredCol = null;
      open(keyboardCol());
    });
    paleta.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) open(e.target.closest('.cores__col')); });
    paleta.addEventListener('focusout', (e) => { if (!paleta.contains(e.relatedTarget)) open(hoveredCol); });

    // Setas esquerda e direita passam o foco de uma cor para a outra.
    paleta.addEventListener('keydown', (e) => {
      if (!e.target.classList.contains('cores__hit')) return;
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      const next = step && cols[cols.indexOf(e.target.parentElement) + step];
      if (!next) return;
      e.preventDefault();
      next.querySelector('.cores__hit').focus();
    });

    /* ---------- Copiar ---------- */
    const copiedTimers = new WeakMap();
    const flashCopied = (col) => {
      col.classList.add('is-copied');
      clearTimeout(copiedTimers.get(col));
      copiedTimers.set(col, setTimeout(() => col.classList.remove('is-copied'), 1600));
    };
    paleta.addEventListener('click', async (e) => {
      const target = e.target.closest('[data-copy]');
      if (!target) return;
      const col = target.closest('.cores__col');
      open(col); // no toque não existe "mouse em cima": é o clique que abre
      const ok = await copyWithToast(target.dataset.copy, target.dataset.notice || target.dataset.copy);
      if (ok) flashCopied(col); // o "feito" só aparece se a cópia deu certo
    });
    root.querySelector('.cores__copiar-css').addEventListener('click', () => {
      copyWithToast(CSS_VARS, 'Variáveis CSS', 'Variáveis CSS copiadas');
    });

    // Coluna dos valores alinhada sem fonte monoespaçada: todos os nomes ficam com a largura
    // do mais comprido. Em "em" (arredondado para cima), para acompanhar o tamanho fluido da letra.
    const pre = root.querySelector('.cores__pre');
    const widest = Math.max(...[...pre.querySelectorAll('.cores__var')].map((el) => el.getBoundingClientRect().width));
    const widestEm = Math.ceil((widest / parseFloat(getComputedStyle(pre).fontSize)) * 100) / 100;
    pre.style.setProperty('--cores-var-w', `${widestEm}em`);

    if (reduce) return; // sem movimento: tudo já está no estado final

    // Recorte retangular com o mesmo raio dos painéis: `top` e `right` em % escondidos.
    const radius = getComputedStyle(cols[0]).borderTopLeftRadius;
    const clip = (top, right) => `inset(${top}% ${right}% 0% 0% round ${radius})`;

    /* ---------- Entrada da paleta: as colunas sobem em cascata ----------
       Um gatilho por coluna, agrupados: na fileira entram as quatro juntas;
       empilhadas (celular), cada faixa entra quando chega na tela. */
    gsap.set(cols, { clipPath: clip(100, 0), y: 48 });
    ScrollTrigger.batch(cols, {
      start: 'top 86%',
      once: true,
      // clearProps devolve a coluna ao CSS: o recorte esconderia o anel de foco
      onEnter: (batch) => gsap.to(batch, { clipPath: clip(0, 0), y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1, clearProps: 'clipPath,transform' }),
    });

    /* ---------- Entrada da proporção: a barra enche e os números contam ----------
       Um único recorte varre a barra da esquerda para a direita. Cada número começa
       a contar no instante em que a frente do recorte chega ao seu segmento. */
    const prop = root.querySelector('.cores__prop');
    const bar = prop.querySelector('.cores__barra');
    const legs = [...prop.querySelectorAll('.cores__leg')];
    const counters = legs.map((li) => li.querySelector('[data-count]'));
    const fill = 1.3; // duração da varredura (power3.out)
    // power3.out invertida: em que instante a frente chega à fração `f` da largura
    const arrival = (f) => fill * (1 - Math.cbrt(1 - f));
    gsap.set(bar, { clipPath: clip(0, 100) });
    // Só opacidade, como a entrada padrão da casca: a legenda continua na árvore de
    // acessibilidade (com o valor final) antes de aparecer.
    gsap.set(legs, { opacity: 0 });
    // Enquanto conta, o número vive numa caixa da largura do valor final: o "%" não anda
    // a cada algarismo e a fonte não precisa de algarismos tabulares (que afastam o "1").
    const digits = counters.map((el) => {
      el.innerHTML = '<span class="cores__num">0</span>%';
      return el.firstElementChild;
    });
    ScrollTrigger.create({
      trigger: prop,
      start: 'top 86%',
      once: true,
      onEnter: () => {
        const finals = counters.map((el) => Number(el.dataset.count));
        const widths = digits.map((d, i) => { d.textContent = finals[i]; return d.getBoundingClientRect().width; });
        digits.forEach((d, i) => { d.textContent = '0'; d.style.width = `${widths[i]}px`; });
        const tl = gsap.timeline();
        tl.to(bar, { clipPath: clip(0, 0), duration: fill, ease: 'power3.out', clearProps: 'clipPath' }, 0);
        let before = 0; // soma das porcentagens dos segmentos à esquerda
        finals.forEach((pct, i) => {
          const at = arrival(before / 100);
          const count = { v: 0 };
          tl.to(legs[i], { opacity: 1, duration: 0.5, ease: 'power2.out', clearProps: 'opacity' }, at)
            .to(count, {
              v: pct, duration: 1.1, ease: 'power3.out',
              onUpdate: () => { digits[i].textContent = Math.round(count.v); },
              onComplete: () => { counters[i].textContent = `${pct}%`; }, // volta a ser texto corrido
            }, at);
          before += pct;
        });
      },
    });
  },
};
