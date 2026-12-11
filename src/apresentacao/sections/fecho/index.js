// Encerramento. Uma tela só, centralizada: o ícone 3D da casca pousa no espaço
// reservado, a frase da marca sobe palavra por palavra e a página termina.
// É o par do hero: a mesma malha, a mesma luz e o mesmo ícone, agora em repouso.
import './fecho.css';
import { iconSVG } from '../../logo.js';
import { HEX, SITE } from '../../lib/brand.js';
import { $, $$ } from '../../lib/ui.js';

// A frase vem de lib/brand.js. O trecho depois da vírgula é o destaque em verde jade.
const virgula = SITE.tagline.indexOf(',') + 1;
const ABERTURA = SITE.tagline.slice(0, virgula); // "Due diligence em minutos,"
const DESTAQUE = SITE.tagline.slice(virgula).trim(); // "não em dias."

// Cada palavra fica numa janela própria (a de fora recorta, a de dentro sobe).
const palavras = (texto) => texto.split(' ').filter(Boolean)
  .map((palavra) => `<span class="fecho__palavra"><span>${palavra}</span></span>`).join(' ');

const SETA_ACIMA = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M8 13V3.25M4 7.25l4-4 4 4"/></svg>';

// Malha hexagonal (vem do escudo), igual à do hero: mesmo raio e mesmos traços.
function malhaHexagonal(raio, cor, traco) {
  const w = Math.sqrt(3) * raio;
  const h = 3 * raio;
  const hex = (cx, cy) => {
    let d = '';
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 180) * (60 * i - 90);
      d += `${i ? 'L' : 'M'}${(cx + raio * Math.cos(a)).toFixed(2)} ${(cy + raio * Math.sin(a)).toFixed(2)}`;
    }
    return `${d}Z`;
  };
  const d = [hex(w / 2, raio), hex(0, 2.5 * raio), hex(w, 2.5 * raio), hex(0, -0.5 * raio), hex(w, -0.5 * raio)].join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w.toFixed(2)}" height="${h}" viewBox="0 0 ${w.toFixed(2)} ${h}"><path d="${d}" fill="none" stroke="${cor}" stroke-width="${traco}"/></svg>`;
  return { imagem: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`, tamanho: `${w.toFixed(2)}px ${h}px` };
}

export default {
  id: 'fecho',
  html: `
<section class="sec fecho" id="fecho" data-theme="dark" aria-labelledby="fecho-title">
  <div class="fecho__malha fecho__malha--base" aria-hidden="true"></div>
  <div class="fecho__foco" aria-hidden="true"><div class="fecho__malha fecho__malha--foco"></div></div>
  <div class="sec__inner fecho__inner">

    <div class="fecho__centro">
      <div class="fecho__palco">
        <span class="fecho__luz" aria-hidden="true"></span>
        <div class="fecho__slot" data-icon-slot aria-hidden="true">${iconSVG({ bg: HEX.jade, fg: HEX.graf, cls: 'fecho__fallback' })}</div>
      </div>
      <h2 class="sec__title fecho__frase" id="fecho-title">
        <span class="sr-only">${SITE.tagline}</span>
        <span aria-hidden="true">${palavras(ABERTURA)} <em>${palavras(DESTAQUE)}</em></span>
      </h2>
      <p class="label fecho__versao"><span>Manual de marca ·</span> <span>${SITE.version} ·</span> <span>${SITE.year}</span></p>
    </div>

    <div class="fecho__pe">
      <a class="fecho__voltar" href="#topo"><span class="fecho__voltar-selo">${SETA_ACIMA}</span>Voltar ao início</a>
      <p class="fecho__site">${SITE.url}</p>
    </div>

  </div>
</section>`,

  init({ root, gsap, ScrollTrigger, reduce }) {
    /* ---------- Malha: base discreta e, em volta do ponteiro, a mesma malha em verde jade ---------- */
    const pintar = (el, malha) => {
      el.style.backgroundImage = malha.imagem;
      el.style.backgroundSize = malha.tamanho;
    };
    const foco = $('.fecho__malha--foco', root);
    pintar($('.fecho__malha--base', root), malhaHexagonal(34, 'rgba(244,247,246,0.55)', 1));
    pintar(foco, malhaHexagonal(34, HEX.jade, 1.25));
    root.addEventListener('pointermove', (evento) => {
      if (evento.pointerType !== 'mouse') return; // no toque não há ponteiro para seguir
      const caixa = root.getBoundingClientRect();
      foco.style.setProperty('--mx', `${evento.clientX - caixa.left}px`);
      foco.style.setProperty('--my', `${evento.clientY - caixa.top}px`);
      root.classList.add('is-pointer');
    });
    root.addEventListener('pointerleave', () => root.classList.remove('is-pointer'));

    if (reduce) return;

    const frase = $('.fecho__frase', root);
    const letras = $$('.fecho__palavra > span', root);
    const versao = $('.fecho__versao', root);
    const pe = $$('.fecho__pe > *', root);
    const luz = $('.fecho__luz', root);

    // A luz acende com a chegada do ícone 3D: termina no mesmo ponto da rolagem em que
    // a casca pousa o ícone no espaço reservado, e ganha força só no trecho final.
    gsap.fromTo(luz, { opacity: 0, scale: 0.72 }, {
      opacity: 1, scale: 1, ease: 'power2.in',
      scrollTrigger: { trigger: root, start: 'top 70%', end: 'bottom bottom', scrub: true },
    });

    // A frase sobe quando as duas linhas já estão na tela; a versão vem logo atrás.
    // `clamp` garante o disparo mesmo que a frase termine acima desse ponto na última tela.
    gsap.set(letras, { yPercent: 115 });
    gsap.set(versao, { autoAlpha: 0, y: 20 });
    ScrollTrigger.create({
      trigger: frase,
      start: 'clamp(top 76%)',
      once: true,
      onEnter: () => {
        gsap.to(letras, { yPercent: 0, duration: 1.15, ease: 'expo.out', stagger: 0.06 });
        gsap.to(versao, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.5 });
      },
    });

    // O rodapé fica no fim da última tela: aparece quando a página está quase no fim.
    gsap.set(pe, { autoAlpha: 0, y: 16 });
    ScrollTrigger.create({
      trigger: root,
      start: 'bottom bottom+=96',
      once: true,
      onEnter: () => gsap.to(pe, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 }),
    });
  },
};
