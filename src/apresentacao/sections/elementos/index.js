// Capítulo 06 · Elementos gráficos: malha hexagonal, colunata e luz jade.
// Três demonstrações vivas, uma por painel (malha.js, colunata.js, luz.js).
import './elementos.css';
import { iconSVG } from '../../logo.js';
import { HEX, ICON_VERSIONS, color } from '../../lib/brand.js';
import { criarMalha } from './malha.js';
import { criarColunata } from './colunata.js';
import { criarLuz } from './luz.js';

// Ícone da "Luz jade": a versão oficial "Verde jade" (quadrado verde jade, símbolo grafite).
const iconeJade = ICON_VERSIONS.find((v) => v.id === 'jade');

// 4 grupos de 3 barras; o último grupo é o verde jade.
const barras = Array.from({ length: 12 }, (_, i) => `<i class="elementos__barra${i >= 9 ? ' elementos__barra--jade' : ''}"></i>`).join('');

const iconeSortear = `<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M1.5 4.5h2.2c1.1 0 2.1.6 2.7 1.5l2.8 4c.6.9 1.6 1.5 2.7 1.5h2.6"/><path d="M1.5 11.5h2.2c.8 0 1.6-.3 2.2-.9M9.7 5.4c.6-.6 1.4-.9 2.2-.9h2.6"/><path d="M12.5 2.5l2 2-2 2M12.5 9.5l2 2-2 2"/></svg>`;

export default {
  id: 'elementos',
  html: `
<section class="sec" id="elementos" data-theme="dark" aria-labelledby="elementos-title" style="--elementos-jade:${color('jade').rgb.join(',')}">
  <div class="sec__inner">
    <header class="sec__head sec__head--split">
      <p class="eyebrow" data-reveal>06 · Elementos gráficos</p>
      <h2 class="sec__title" id="elementos-title" data-reveal>Recursos que vêm do símbolo.</h2>
      <p class="sec__lead" data-reveal data-reveal-delay="0.1">Três recursos saem do próprio símbolo e dão unidade às peças, mesmo quando o logotipo não aparece.</p>
    </header>

    <ul class="elementos__grade" role="list">
      <li class="elementos__item" data-reveal>
        <div class="elementos__painel" data-demo="malha">
          <div class="elementos__demo" role="img" aria-label="Malha de hexágonos de ponta para cima. As células perto do cursor acendem em verde jade.">
            <canvas class="elementos__tela"></canvas>
          </div>
        </div>
        <h3 class="elementos__nome">Malha hexagonal</h3>
        <p class="sec__text elementos__texto">Vem do escudo. Textura de fundo, sempre discreta, nunca competindo com o conteúdo.</p>
      </li>

      <li class="elementos__item" data-reveal data-reveal-delay="0.08">
        <div class="elementos__painel elementos__painel--grafite" data-demo="colunata">
          <div class="elementos__demo" role="img" aria-label="Quatro grupos de três barras verticais em alturas crescentes. O último grupo é verde jade.">
            <div class="elementos__colunas">${barras}</div>
            <span class="elementos__base"></span>
          </div>
          <button class="elementos__sortear" type="button">
            <span class="btn btn--ghost btn--s elementos__pilula">${iconeSortear}Sortear alturas</span>
          </button>
          <p class="elementos__aviso" role="status"></p>
        </div>
        <h3 class="elementos__nome">Colunata</h3>
        <p class="sec__text elementos__texto">Vem dos fustes da coluna. Cria ritmo, organiza dados e, em ordem crescente, lembra o mercado em alta.</p>
      </li>

      <li class="elementos__item" data-reveal data-reveal-delay="0.16">
        <div class="elementos__painel" data-demo="luz">
          <div class="elementos__demo" role="img" aria-label="Ícone da Bullai com uma luz verde jade atrás dele.">
            <span class="elementos__foco"></span>
            ${iconSVG({ bg: HEX[iconeJade.bg], fg: HEX[iconeJade.fg], cls: 'elementos__icone' })}
          </div>
        </div>
        <h3 class="elementos__nome">Luz jade</h3>
        <p class="sec__text elementos__texto">O verde como fonte de luz. Atrás do símbolo ou do produto, nunca atrás de textos longos.</p>
      </li>
    </ul>
  </div>
</section>`,
  init(ctx) {
    const painel = (nome) => ctx.root.querySelector(`[data-demo="${nome}"]`);
    criarMalha(painel('malha'), ctx);
    criarColunata(painel('colunata'), ctx);
    criarLuz(painel('luz'), ctx);
  },
};
