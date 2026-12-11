// Abertura do capítulo 07 · Aplicações: a visão geral (Figma · 29). A marca inteira numa tela:
// retrato, assinatura, ícone, símbolo em vidro, o time e a frase. A lâmina entra pequena e
// abre até a largura da página enquanto a seção cruza a tela; o ponteiro acende a luz por cima.
import './visao.css';

export default {
  id: 'visao',
  html: `
<section class="sec visao" id="visao" data-theme="dark" aria-labelledby="visao-title">
  <div class="sec__inner">
    <header class="sec__head sec__head--split">
      <p class="eyebrow" data-reveal>07 · Aplicações</p>
      <h2 class="sec__title" id="visao-title" data-reveal>A marca em <em>uso.</em></h2>
      <p class="sec__lead" data-reveal data-reveal-delay="0.1">Antes das peças, a marca inteira numa tela. Tudo o que vem a seguir, do site ao boné, sai deste quadro.</p>
    </header>
    <figure class="visao__fig">
      <div class="visao__quadro">
        <img class="visao__img" src="img/visao-geral.jpg" width="2880" height="1620" loading="lazy" decoding="async"
          alt="Visão geral da marca: retrato de Matheus sobre a luz em vidro, a assinatura em Espuma, o ícone do aplicativo, o símbolo em vidro, Estratégia antes da mídia em Céu, 2027, o time reunido, o símbolo ampliado e Navegue onde ninguém mais está.">
        <span class="visao__luz" aria-hidden="true"></span>
      </div>
      <figcaption class="visao__cap"><span class="label">Visão geral</span><span class="label">BO 2027 · lâmina 29</span></figcaption>
    </figure>
  </div>
</section>`,
  init({ root, gsap, reduce }) {
    const quadro = root.querySelector('.visao__quadro');
    // a luz por cima segue o ponteiro (também com movimento reduzido: é resposta ao gesto)
    quadro.addEventListener('pointermove', (e) => {
      const r = quadro.getBoundingClientRect();
      quadro.style.setProperty('--vx', `${((e.clientX - r.left) / r.width) * 100}%`);
      quadro.style.setProperty('--vy', `${((e.clientY - r.top) / r.height) * 100}%`);
    });
    if (reduce) return;
    // a lâmina abre enquanto chega: começa recolhida e termina na largura da página
    gsap.fromTo(quadro, { '--visao-in': 0 }, {
      '--visao-in': 1, ease: 'none',
      scrollTrigger: { trigger: quadro, start: 'top 95%', end: 'top 30%', scrub: true },
    });
  },
};
