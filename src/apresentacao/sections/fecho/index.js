// Encerramento. Uma tela só, centralizada: o ícone 3D da casca pousa no espaço
// reservado, a frase da marca sobe palavra por palavra e a página termina.
// É o par do hero: a mesma malha, a mesma luz e o mesmo ícone, agora em repouso.
import './fecho.css';
import { iconSVG } from '../../logo.js';
import { HEX, SITE } from '../../lib/brand.js';
import { $, $$ } from '../../lib/ui.js';
import { causticTile } from '../../lib/causticas.js';

// Frase de fecho: "ninguém mais" é a única palavra em Areia.
const FRASE = ['Navegue onde', 'ninguém mais', 'está.'];

// Cada palavra fica numa janela própria (a de fora recorta, a de dentro sobe).
const palavras = (texto) => texto.split(' ').filter(Boolean)
  .map((palavra) => `<span class="fecho__palavra"><span>${palavra}</span></span>`).join(' ');

const SETA_ACIMA = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M8 13V3.25M4 7.25l4-4 4 4"/></svg>';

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
        <div class="fecho__slot" data-icon-slot aria-hidden="true">${iconSVG({ bg: HEX.indigo, fg: HEX.off, cls: 'fecho__fallback' })}</div>
      </div>
      <h2 class="sec__title fecho__frase" id="fecho-title">
        <span class="sr-only">${FRASE.join(' ')}</span>
        <span aria-hidden="true">${palavras(FRASE[0])} <em class="fecho__areia">${palavras(FRASE[1])}</em> ${palavras(FRASE[2])}</span>
      </h2>
      <p class="label fecho__versao"><span>Manual de identidade ·</span> <span>${SITE.version} ·</span> <span>${SITE.year}</span></p>
    </div>

    <div class="fecho__pe">
      <a class="fecho__voltar" href="#topo"><span class="fecho__voltar-selo">${SETA_ACIMA}</span>Voltar ao início</a>
      <p class="fecho__site">${SITE.url}</p>
    </div>

  </div>
</section>`,

  init({ root, gsap, ScrollTrigger, reduce }) {
    /* ---------- Malha: base discreta e, em volta do ponteiro, a mesma malha em Céu ---------- */
    const pintar = (el, malha) => {
      el.style.backgroundImage = malha.image;
      el.style.backgroundSize = malha.size;
    };
    const foco = $('.fecho__malha--foco', root);
    pintar($('.fecho__malha--base', root), causticTile({ stroke: '#76A7FE', width: 1.1, opacity: 0.9 }));
    pintar(foco, causticTile({ stroke: '#BFD5FF', width: 1.6 }));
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
