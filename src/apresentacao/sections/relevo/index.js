// Faixa fotográfica de tela cheia: o símbolo em hot stamping, logo depois da cena
// de construção. Do desenho ao papel. A imagem é uma simulação de acabamento
// (gerada com o logo real como referência), por isso a legenda diz "simulação".
import './relevo.css';

export default {
  id: 'relevo',
  html: `
<section class="sec relevo" id="relevo" data-theme="dark" aria-label="O símbolo aplicado em papel">
  <figure class="relevo__fig">
    <div class="relevo__media">
    <img class="relevo__img"
      src="img/aplicacao-relevo.jpg"
      srcset="img/aplicacao-relevo-1400.jpg 1400w, img/aplicacao-relevo.jpg 2400w"
      sizes="100vw" width="2400" height="1339" loading="lazy" decoding="async"
      alt="Símbolo da Bullai em hot stamping verde jade sobre papel preto de algodão, visto de perto.">
    </div>
    <figcaption class="relevo__cap">
      <span class="label">Simulação de acabamento</span>
      <span class="relevo__txt">Hot stamping verde jade sobre papel preto.</span>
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
    // a legenda entra quando ela mesma chega à tela (no desktop fica no pé da foto; no
    // celular, logo abaixo dela): medida pela faixa, a entrada acontecia fora da janela
    const cap = root.querySelector('.relevo__cap');
    gsap.from(cap, {
      autoAlpha: 0, y: 20, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: cap, start: 'top 92%', once: true },
    });
  },
};
