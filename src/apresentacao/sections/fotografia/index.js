// Fecho do capítulo 06 · Elementos: fotografia (Figma · 35 e 58).
// Pessoas reais da Blue, luz de contorno em Céu e sombra puxada para o Abissal. A grade
// repete a da lâmina 35; as legendas vêm da 58 (superfície, corrente e profundidade).
// Passar o mouse (ou o foco) numa foto apaga as outras: dá para comparar uma de cada vez.
import './fotografia.css';

const FOTOS = [
  { id: 'matheus', file: 'foto-matheus', w: 1280, h: 1600, tipo: 'Profundidade · autoridade', legenda: 'Retrato escuro, luz de contorno, olhar firme.', alt: 'Retrato de Matheus de braços cruzados, sorrindo, com fundo escuro e luz de contorno azul.' },
  { id: 'tonho', file: 'foto-tonho', w: 1280, h: 1600, tipo: 'Profundidade · autoridade', legenda: 'Mesmo fundo, mesma luz: a série se reconhece.', alt: 'Retrato de Tonho sorrindo, com fundo escuro e faixas de luz azul atrás.' },
  { id: 'palco', file: 'foto-palco-costas', w: 1244, h: 1600, tipo: 'Corrente · entusiasmo', legenda: 'Palco, evento, plateia, movimento.', alt: 'Pessoa de costas no palco com a camiseta CAC lá embaixo e ROI no talo. Bora vender.' },
  { id: 'largo', file: 'foto-tonho-largo', w: 1600, h: 900, tipo: 'Profundidade · autoridade', legenda: 'Fala, opinião, close com sombra puxada para o Abissal.', alt: 'Close de Tonho em formato largo, com o rosto à direita e a sombra ocupando a esquerda.' },
  { id: 'time', file: 'foto-time-2x', w: 1197, h: 1220, tipo: 'Superfície · comunicação', legenda: 'Time, bastidor, gente sorrindo, luz aberta.', alt: 'O time da Blue Ocean reunido no escritório, sorrindo para a câmera.' },
];

const figura = (f) => `
    <figure class="fotografia__foto fotografia__foto--${f.id}" tabindex="0" data-reveal>
      <div class="fotografia__quadro">
        <img class="fotografia__img" src="img/${f.file}.jpg" width="${f.w}" height="${f.h}" loading="lazy" decoding="async" alt="${f.alt}">
      </div>
      <figcaption class="fotografia__legenda"><span class="label">${f.tipo}</span><span>${f.legenda}</span></figcaption>
    </figure>`;

export default {
  id: 'fotografia',
  html: `
<section class="sec fotografia" id="fotografia" data-theme="light" aria-labelledby="fotografia-title">
  <div class="sec__inner">
    <div class="fotografia__grade">
      <header class="fotografia__head">
        <p class="eyebrow" data-reveal>Fotografia</p>
        <h2 class="sec__title" id="fotografia-title" data-reveal>Pessoas reais. Luz azul, <em>sombra profunda.</em></h2>
        <p class="sec__text" data-reveal data-reveal-delay="0.1">Retratos com fundo escuro e luz de contorno em Céu. Pele natural, sombras puxadas para o Abissal. A foto segue a lógica da cor: luz aberta para aproximar, fundo escuro para comprovar.</p>
        <dl class="fotografia__regras" data-reveal data-reveal-delay="0.15">
          <div class="fotografia__regra fotografia__regra--sim"><dt>Sim</dt><dd>Gente real da Blue, pele natural, luz com direção.</dd></div>
          <div class="fotografia__regra fotografia__regra--nao"><dt>Não</dt><dd>Banco de imagem, filtro colorido, fundo poluído.</dd></div>
        </dl>
      </header>${FOTOS.map(figura).join('')}
    </div>
  </div>
</section>`,
  init({ root, gsap, reduce }) {
    if (reduce) return;
    // a foto assenta dentro do quadro enquanto ele cruza a tela (paralaxe curta)
    root.querySelectorAll('.fotografia__img').forEach((img) => {
      gsap.fromTo(img, { scale: 1.08, yPercent: -3 }, {
        scale: 1, yPercent: 3, ease: 'none',
        scrollTrigger: { trigger: img.closest('.fotografia__quadro'), start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
  },
};
