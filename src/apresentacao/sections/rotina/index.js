// "Na rotina de quem analisa": a plataforma em uso, em fotos.
// As cenas foram geradas no Magnific com a tela em verde puro, e as telas são as da seção
// "produto" (src/sections/produto/mockups.js), encaixadas em perspectiva pelo
// tools/compor-tela.mjs: o texto das telas é o renderizado, não desenhado por IA.
// Por isso cada foto leva o selo "Simulação" e a seção repete o aviso de dados fictícios.
import './rotina.css';
import { AVISO } from '../../lib/produto.js';

const FOTOS = [
  {
    id: 'notebook', file: 'rotina-notebook', w: 2400, h: 1339, small: [1400, 'rotina-notebook-1400'],
    legenda: 'Notebook · painel de dossiês',
    alt: 'Notebook aberto numa mesa de madeira, num escritório com estantes, mostrando a plataforma Bullai: o dossiê da Empresa Exemplo S.A. concluído, com 10 certidões em 14 minutos.',
  },
  {
    id: 'celular', file: 'rotina-celular', w: 1856, h: 2304, small: [1007, 'rotina-celular-1000'],
    legenda: 'Celular · aviso de dossiê pronto',
    alt: 'Mão segurando um celular com a tela de bloqueio: notificação da Bullai avisando que o dossiê da Empresa Exemplo S.A. ficou pronto em 14 minutos.',
  },
  {
    id: 'tablet', file: 'rotina-tablet', w: 1856, h: 2304, small: [1007, 'rotina-tablet-1000'],
    legenda: 'Tablet · dossiê em PDF',
    alt: 'Tablet sobre uma mesa escura, ao lado de papéis e de uma caneta, mostrando a primeira página do dossiê em PDF da Bullai, com as certidões organizadas por órgão.',
  },
  {
    id: 'monitor', file: 'rotina-monitor', w: 2400, h: 1339, small: [1400, 'rotina-monitor-1400'],
    legenda: 'Mesa de crédito · dossiê em andamento',
    alt: 'Analista de costas diante de um monitor numa mesa de trabalho à noite, com a plataforma Bullai montando um dossiê: parte das certidões já emitidas e outras em andamento.',
  },
  {
    id: 'reuniao', file: 'rotina-reuniao', w: 2400, h: 1339, small: [1400, 'rotina-reuniao-1400'],
    legenda: 'Reunião comercial · a apresentação da Bullai',
    alt: 'Sala de reunião com duas pessoas de costas diante de uma TV na parede, que mostra o slide da Bullai “Due diligence em minutos, não em dias.”',
  },
  {
    id: 'email', file: 'rotina-email', w: 2400, h: 1339, small: [1400, 'rotina-email-1400'],
    legenda: 'Caixa de entrada · dossiê pronto',
    alt: 'Notebook numa mesa de escritório mostrando o e-mail da Bullai “Seu dossiê está pronto: Empresa Exemplo S.A.”, com o resumo das certidões e o botão “Abrir dossiê”.',
  },
];

const figura = (f) => `
    <figure class="rotina__foto rotina__foto--${f.id}" data-reveal>
      <div class="rotina__quadro">
        <img class="rotina__img" src="img/${f.file}.jpg"
          srcset="img/${f.small[1]}.jpg ${f.small[0]}w, img/${f.file}.jpg ${f.w}w"
          sizes="(max-width: 640px) 100vw, 60vw"
          width="${f.w}" height="${f.h}" loading="lazy" decoding="async" alt="${f.alt}">
        <span class="label rotina__selo" aria-hidden="true">Simulação</span>
      </div>
      <figcaption class="rotina__legenda">${f.legenda}</figcaption>
    </figure>`;

export default {
  id: 'rotina',
  html: `
<section class="sec rotina" id="rotina" data-theme="dark" aria-labelledby="rotina-title">
  <div class="sec__inner">
    <header class="sec__head sec__head--split">
      <p class="eyebrow" data-reveal>07 · Aplicações</p>
      <h2 class="sec__title" id="rotina-title" data-reveal>Na rotina de quem analisa.</h2>
      <p class="sec__lead" data-reveal data-reveal-delay="0.1">Do pedido ao dossiê pronto, a marca acompanha o cliente: no notebook, na mesa de crédito, no celular, na caixa de entrada e na reunião em que a Bullai é apresentada.</p>
    </header>
    <div class="rotina__grade">${FOTOS.map(figura).join('')}
      <aside class="rotina__nota" data-reveal>
        <p class="label">Sobre estas imagens</p>
        <p class="rotina__nota-texto">As cenas são simulações. As telas são as da plataforma desenhadas para este manual, com ${AVISO.toLowerCase().replace('telas ilustrativas · ', '')}: a empresa, o CNPJ e os números são de exemplo.</p>
      </aside>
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
