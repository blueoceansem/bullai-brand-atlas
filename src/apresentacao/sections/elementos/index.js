// Capítulo 06 · Elementos: o que está no Figma BO 2027 (lâminas 17, 18, 56, 57, 68 e 69).
// Luz em vidro (autoridade, fundos escuros) e cáusticas (proximidade, fundos claros),
// luz como dado, elementos de apoio e a regra de quando usar cada pattern.
import './elementos.css';
import { cssUrl } from '../../lib/ui.js';

const f = (file, w, h, alt, cls = '') => `<img class="${cls}" src="img/figma/${file}" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async">`;

const APOIO = [
  { k: 'Ondas', t: 'O supergráfico corta a peça e dá movimento.', img: 'apoio-ondas.png' },
  { k: 'Profundidade', t: 'Faixas na ordem da paleta: da superfície ao fundo.', img: 'apoio-profundidade.png' },
  { k: 'Camadas', t: 'Cards sobrepostos, como o mar em planos.', img: 'apoio-camadas.png' },
  { k: 'Iconografia', t: 'Traço único de 1,5, cantos vivos, sem preenchimento.', img: 'apoio-icones.png' },
];
const USO = {
  vidro: ['Palco, backdrop e telão', 'Capa de deck e proposta', 'Anúncio high ticket e cases', 'Abertura de vídeo e evento', 'Site e materiais institucionais'],
  caus: ['Posts de bastidor e cultura', 'Carrossel educativo', 'Crachá, ecobag e vestuário', 'Convites e comunidade', 'Fundo de stories e e-mail'],
};
const REGRAS = [
  'Um pattern por peça. Nunca os dois juntos no mesmo fundo.',
  'Na dúvida: a peça vende? Luz em vidro. A peça conversa? Cáusticas.',
  'A luz em vidro pede o logo. As cáusticas podem viver sem ele.',
];
const two = (n) => String(n).padStart(2, '0');

export default {
  id: 'elementos',
  html: `
<section class="sec elm" style="--img-luz:${cssUrl('img/figma/luz-coluna.jpg')};--img-caus-claro:${cssUrl('img/figma/causticas-claro.png')};--img-caus-palco:${cssUrl('img/figma/causticas-palco.png')}" id="elementos" data-theme="dark" aria-labelledby="elementos-title">
  <div class="sec__inner">
    <header class="sec__head sec__head--split">
      <p class="eyebrow" data-reveal>06 · Elementos</p>
      <h2 class="sec__title" id="elementos-title" data-reveal>Uma luz, <em>duas distâncias.</em></h2>
      <p class="sec__lead" data-reveal data-reveal-delay="0.1">A mesma luz do oceano, vista de dois lugares: de longe, atravessando o vidro; de perto, desenhada no fundo do mar.</p>
    </header>
  </div>

  <div class="elm-duas" data-reveal>
    <article class="elm-duas__lado elm-duas__lado--vidro">
      <div class="elm-luz" aria-hidden="true"><i></i><i></i></div>
      <div class="elm-duas__txt">
        <p class="label">01 · Luz em vidro</p>
        <h3 class="elm-duas__t">Autoridade.</h3>
        <p class="sec__text">A luz que atravessa o vidro, como numa tela. Fala de tecnologia, precisão e escala: é a Blue vista de longe, a empresa que conduz o mercado.</p>
        <p class="label elm-duas__usos">Palco · Capa · Anúncio · Institucional</p>
      </div>
    </article>
    <article class="elm-duas__lado elm-duas__lado--caus">
      <div class="elm-caus" aria-hidden="true"></div>
      <div class="elm-duas__txt">
        <p class="label">02 · Cáusticas</p>
        <h3 class="elm-duas__t">Proximidade.</h3>
        <p class="sec__text">A mesma luz, vista do fundo do mar. Fala de personalidade e convivência: é a Blue de perto, que mergulha junto com o cliente.</p>
        <p class="label elm-duas__usos">Cultura · Bastidor · Conteúdo · Brindes</p>
      </div>
    </article>
  </div>

  <div class="sec__inner">
    <div class="elm-bloco elm-vidro">
      <div class="elm-vidro__txt" data-reveal="stagger">
        <p class="eyebrow">Grafismo</p>
        <h3 class="sec__title sec__title--s">A luz é o nosso <em>grafismo.</em></h3>
        <p class="sec__text">Faixas de luz azul atrás de vidro canelado. É o mesmo princípio do Scale 360.</p>
        <ol class="elm-lista" role="list">
          <li><span class="label">01</span>Faixas verticais de 30 a 46 px</li>
          <li><span class="label">02</span>Uma fonte de luz por peça, sempre com função</li>
          <li><span class="label">03</span>A luz desenha uma forma, um número ou o símbolo</li>
          <li><span class="label">04</span>Areia é tipografia, nunca luz</li>
        </ol>
      </div>
      <figure class="elm-vidro__img elm-paralaxe">${f('luz-coluna.jpg', 2560, 1440, 'Faixas verticais de luz Céu atrás de vidro canelado, sobre o Fundo.')}<i class="elm-varredura" aria-hidden="true"></i></figure>
    </div>

    <div class="elm-bloco elm-dado">
      <figure class="elm-dado__img elm-paralaxe">
        ${f('luz-dados.jpg', 2560, 1280, 'Três colunas de luz em alturas crescentes, como um gráfico de barras.')}
      </figure>
      <div class="elm-dado__txt" data-reveal="stagger">
        <p class="eyebrow">Luz como dado</p>
        <p class="elm-dado__num"><span data-conta="3.6">3,6</span><em>×</em></p>
        <p class="sec__text">A luz também é gráfico: cada barra representa um valor real.</p>
      </div>
    </div>

    <div class="elm-bloco elm-pattern">
      <div class="elm-pattern__txt" data-reveal="stagger">
        <p class="eyebrow">Pattern</p>
        <h3 class="sec__title sec__title--s">A luz no <em>fundo do mar.</em></h3>
        <p class="sec__text">Cáusticas: a rede que a luz desenha no fundo da água quando atravessa as ondas. É o oceano da marca sem precisar do logo, em palco, crachá, capa ou post.</p>
        <p class="label">Luz → água → fundo</p>
        <ol class="elm-lista elm-lista--3" role="list">
          <li><span class="label">01</span><b>Linha</b><span>Céu sobre o escuro, Índigo sobre o claro</span></li>
          <li><span class="label">02</span><b>Escala</b><span>Células grandes, linha fina, nunca uniforme</span></li>
          <li><span class="label">03</span><b>Corte</b><span>Sangra pela borda e some no Fundo</span></li>
        </ol>
      </div>
      <div class="elm-pattern__imgs">
        <figure class="elm-pattern__a elm-paralaxe">${f('causticas-palco.png', 1240, 1560, 'Cáusticas em Céu sobre Abissal, para palco e capa.')}<figcaption class="label">Abissal + Céu · palco e capa</figcaption></figure>
        <figure class="elm-pattern__b" data-reveal>${f('causticas-claro.png', 800, 760, 'Cáusticas: células em Espuma com linhas em Índigo.')}</figure>
        <figure class="elm-pattern__b" data-reveal data-reveal-delay="0.1">${f('causticas-indigo.png', 800, 760, 'Cáusticas: células em Índigo com linhas em Céu.')}</figure>
      </div>
    </div>

    <div class="elm-bloco">
      <header class="elm-apoio__head" data-reveal="stagger">
        <p class="eyebrow">Elementos de apoio</p>
        <h3 class="sec__title sec__title--s">Ondas, profundidade, camadas e <em>ícones.</em></h3>
      </header>
      <ul class="elm-apoio" role="list">
        ${APOIO.map((a, i) => `<li class="elm-apoio__item" style="--i:${i}">
          <div class="elm-apoio__img">${f(a.img, 816, 840, '')}</div>
          <p class="label">${a.k}</p><p class="sec__text">${a.t}</p>
        </li>`).join('')}
      </ul>
    </div>

    <div class="elm-bloco elm-uso">
      <div data-reveal="stagger">
        <p class="eyebrow">Quando usar</p>
        <h3 class="sec__title sec__title--s">Impor ou <em>aproximar?</em></h3>
        <p class="sec__text">Antes de escolher o fundo, uma pergunta: esta peça precisa mostrar autoridade ou criar vínculo? A resposta escolhe o pattern.</p>
      </div>
      <div class="elm-uso__cols">
        <div class="elm-uso__col" data-reveal>
          <div class="elm-uso__amostra elm-uso__amostra--vidro"><span class="label">01 · Luz em vidro</span></div>
          <p class="elm-uso__t">Autoridade e tecnologia</p>
          <ul role="list">${USO.vidro.map((u) => `<li>${u}</li>`).join('')}</ul>
        </div>
        <div class="elm-uso__col" data-reveal data-reveal-delay="0.1">
          <div class="elm-uso__amostra elm-uso__amostra--caus"><span class="label">02 · Cáusticas</span></div>
          <p class="elm-uso__t">Personalidade e proximidade</p>
          <ul role="list">${USO.caus.map((u) => `<li>${u}</li>`).join('')}</ul>
        </div>
      </div>
      <ol class="elm-regras" role="list" data-reveal="stagger">
        ${REGRAS.map((r, i) => `<li><p class="label">Regra ${two(i + 1)}</p><p>${r}</p></li>`).join('')}
      </ol>
    </div>
  </div>
</section>`,

  init({ root, gsap, reduce }) {
    if (reduce) return;
    // paralaxe suave em todas as imagens grandes
    root.querySelectorAll('.elm-paralaxe img').forEach((img) => {
      gsap.fromTo(img, { yPercent: -6, scale: 1.08 }, {
        yPercent: 6, scale: 1.08, ease: 'none',
        scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
    // as duas metades entram abrindo do centro
    const duas = root.querySelector('.elm-duas');
    gsap.fromTo(duas.querySelectorAll('.elm-duas__lado'), { clipPath: 'inset(0 50% 0 50%)' }, {
      clipPath: 'inset(0 0% 0 0%)', ease: 'none',
      scrollTrigger: { trigger: duas, start: 'top 90%', end: 'top 30%', scrub: 0.8 },
    });
    // o número conta de 0 a 3,6 quando entra
    const num = root.querySelector('[data-conta]');
    const alvo = { v: 0 };
    gsap.to(alvo, {
      v: 3.6, duration: 1.6, ease: 'power3.out',
      scrollTrigger: { trigger: num, start: 'top 80%' },
      onUpdate: () => { num.textContent = alvo.v.toFixed(1).replace('.', ','); },
    });
    // cards de apoio entram em cascata e reagem ao mouse
    gsap.fromTo(root.querySelectorAll('.elm-apoio__item'), { autoAlpha: 0, y: 60 }, {
      autoAlpha: 1, y: 0, stagger: 0.12, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: root.querySelector('.elm-apoio'), start: 'top 80%' },
    });
    root.querySelectorAll('.elm-apoio__img').forEach((box) => {
      box.addEventListener('pointermove', (e) => {
        const r = box.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5; const y = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(box, { rotateY: x * 10, rotateX: -y * 10, duration: 0.6, ease: 'power3.out' });
      });
      box.addEventListener('pointerleave', () => gsap.to(box, { rotateY: 0, rotateX: 0, duration: 0.8, ease: 'power3.out' }));
    });
  },
};
