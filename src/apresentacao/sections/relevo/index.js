// Faixas fotográficas de tela cheia "entre páginas": uma pausa entre dois capítulos.
//   bordado: o símbolo bordado em Céu (Figma · ENTRE PAGINAS), logo depois da cena de
//            construção, como na referência da Bullai. Do desenho ao tecido. A foto é uma
//            simulação de acabamento, por isso a legenda diz "simulação".
//   luz:     a luz em vidro, abrindo o capítulo 06 · Elementos. A luz segue o ponteiro.
import './relevo.css';

function faixa({ id, aria, src, srcset, w, h, alt, legenda, texto, luz = false }) {
  return {
    id,
    html: `
<section class="sec relevo relevo--${id}" id="${id}" data-theme="dark" aria-label="${aria}">
  <figure class="relevo__fig">
    <div class="relevo__media">
    <img class="relevo__img"
      src="${src}"${srcset ? `\n      srcset="${srcset}" sizes="100vw"` : ''}
      width="${w}" height="${h}" loading="lazy" decoding="async"
      alt="${alt}">${luz ? '\n      <div class="relevo__luz" aria-hidden="true"><i></i><i></i><i></i></div>' : ''}
    </div>
    <figcaption class="relevo__cap">
      <span class="label">${legenda}</span>
      <span class="relevo__txt">${texto}</span>
    </figcaption>
  </figure>
</section>`,
    init({ root, gsap, reduce }) {
      if (reduce) return;
      const img = root.querySelector('.relevo__img');
      // paralaxe leve: a foto desliza e assenta enquanto a faixa cruza a tela
      gsap.fromTo(img, { yPercent: -7, scale: 1.1 }, {
        yPercent: 7, scale: 1, ease: 'none',
        scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true },
      });
      // a luz atrás do vidro também segue o ponteiro
      if (luz) {
        const media = root.querySelector('.relevo__media');
        media.addEventListener('pointermove', (e) => {
          const r = media.getBoundingClientRect();
          gsap.to(media, { '--px': `${((e.clientX - r.left) / r.width) * 100}%`, duration: 1.2, ease: 'power3.out' });
        });
      }
      // a legenda entra quando ela mesma chega à tela (no desktop fica no pé da foto; no
      // celular, logo abaixo dela): medida pela faixa, a entrada acontecia fora da janela
      const cap = root.querySelector('.relevo__cap');
      gsap.from(cap, {
        autoAlpha: 0, y: 20, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: cap, start: 'top 92%', once: true },
      });
    },
  };
}

export const bordado = faixa({
  id: 'bordado',
  aria: 'Entre páginas: o símbolo bordado',
  src: 'img/entre-bordado.jpg',
  srcset: 'img/entre-bordado-1024.jpg 1024w, img/entre-bordado.jpg 2048w',
  w: 2048, h: 2048,
  alt: 'Símbolo da Blue Ocean bordado em linha Céu sobre moletom Abissal, visto de perto.',
  legenda: 'Simulação de acabamento',
  texto: 'Bordado em Céu sobre moletom Abissal.',
});

export const luz = faixa({
  id: 'luz',
  aria: 'Entre páginas: a luz em vidro',
  src: 'img/luz-em-vidro.jpg',
  w: 1920, h: 1080,
  alt: 'Faixas verticais de luz azul atrás de vidro canelado: a luz em vidro da Blue Ocean.',
  legenda: 'Luz em vidro',
  texto: 'A luz é o nosso grafismo: faixas de Céu atrás de vidro canelado.',
  luz: true,
});

// a prévia isolada (node build.mjs --section relevo) mostra o bordado
export default bordado;
