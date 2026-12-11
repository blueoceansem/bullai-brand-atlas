// "Na rotina de quem analisa": a plataforma em uso, em fotos.
// As cenas foram geradas no Magnific com a tela em verde puro, e as telas são as da seção
// "produto" (src/sections/produto/mockups.js), encaixadas em perspectiva pelo
// tools/compor-tela.mjs: o texto das telas é o renderizado, não desenhado por IA.
// Por isso cada foto leva o selo "Simulação" e a seção repete o aviso de dados fictícios.
import './rotina.css';

const FOTOS = [
  { id: 'notebook', file: 'mock-outdoor', w: 1376, h: 768, legenda: 'Outdoor 9 × 3 m', alt: 'Outdoor da Blue Ocean na rua: luz em vidro, título em Espuma e a assinatura.' },
  { id: 'celular', file: 'mock-abrigo', w: 928, h: 1152, legenda: 'Abrigo de ônibus', alt: 'Abrigo de ônibus com cartaz da Blue Ocean iluminado.' },
  { id: 'tablet', file: 'mock-empena', w: 928, h: 1152, legenda: 'Empena', alt: 'Empena de prédio com a peça da Blue Ocean em grande escala.' },
  { id: 'monitor', file: 'mock-painel-led', w: 1376, h: 768, legenda: 'Painel de LED', alt: 'Painel de LED urbano com a luz em vidro da Blue Ocean.' },
  { id: 'reuniao', file: 'foto-matheus-wide', w: 1920, h: 1080, legenda: 'Logo sobre imagem · sempre em Espuma', alt: 'Retrato escuro de Matheus com luz de contorno, com a assinatura da Blue Ocean em Espuma.' },
];

const figura = (f) => `
    <figure class="rotina__foto rotina__foto--${f.id}" data-reveal>
      <div class="rotina__quadro">
        <img class="rotina__img" src="img/${f.file}.jpg"
          width="${f.w}" height="${f.h}" loading="lazy" decoding="async" alt="${f.alt}">
      </div>
      <figcaption class="rotina__legenda">${f.legenda}</figcaption>
    </figure>`;

export default {
  id: 'rotina',
  html: `
<section class="sec rotina" id="rotina" data-theme="dark" aria-labelledby="rotina-title">
  <div class="sec__inner">
    <header class="sec__head sec__head--split">
      <p class="eyebrow" data-reveal>Mídia exterior</p>
      <h2 class="sec__title" id="rotina-title" data-reveal>A luz sai da <em>tela.</em></h2>
      <p class="sec__lead" data-reveal data-reveal-delay="0.1">Na rua a marca fala com quem passa: outdoor, painel de LED, empena e abrigo. A mesma regra da tela, em escala de cidade: fundo escuro, uma luz e a assinatura em Espuma.</p>
    </header>
    <div class="rotina__grade">${FOTOS.map(figura).join('')}
    </div>
  </div>
</section>`,
  init({ root, gsap, reduce }) {
    if (reduce) return;
    // a foto assenta dentro do quadro enquanto ele cruza a tela (paralaxe curta)
    root.querySelectorAll('.rotina__img').forEach((img) => {
      gsap.fromTo(img, { scale: 1.08, yPercent: -3 }, {
        scale: 1, yPercent: 3, ease: 'none',
        scrollTrigger: { trigger: img.closest('.rotina__quadro'), start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
  },
};
