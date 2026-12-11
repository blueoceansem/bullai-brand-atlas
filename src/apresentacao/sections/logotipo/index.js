// Seção 03 · Logotipo.
// Bloco A: as quatro versões da assinatura num palco só. A troca é uma cortina
// (clip-path): o logotipo muda de cor exatamente onde a cortina passa.
// Bloco B: o símbolo sozinho, nas versões do ícone e na escala de tamanhos.
import './logotipo.css';
import { lockupSVG, iconSVG, ICON } from '../../logo.js';
import { HEX, LOGO_VERSIONS, ICON_VERSIONS, ICON_SCALE } from '../../lib/brand.js';
import { $, $$, clamp } from '../../lib/ui.js';

const TOTAL = LOGO_VERSIONS.length;
const dois = (n) => String(n).padStart(2, '0');

// A cena só fica presa quando há largura e altura para cabeçalho, palco e abas juntos.
// A segunda consulta é a negação exata da primeira (vale também para larguras quebradas, com zoom).
const TELA_PRESA = '(min-width: 901px) and (min-height: 640px)';
const TELA_SOLTA = `not all and ${TELA_PRESA}`;

// Cena presa. O "passo" é a rolagem entre duas versões vizinhas e as posições são medidas
// em passos: 0 é a versão 1 em cheio (onde a cena prende) e 3 é a versão 4 (onde ela solta).
const DESCANSO = 0.15; // de cada lado de uma versão, a cortina fica parada e a rolagem pode pousar
const VIES = 0.1;      // fração da troca abaixo da qual a cortina "mal começou" e volta em vez de seguir
const ESPERA = 160;    // ms sem eventos de roda ou de toque para o gesto ser dado por encerrado
const ENCAIXE = 0.6;   // segundos que a cortina leva para terminar sozinha depois do gesto
const VIRADA = 4;      // px no sentido contrário para o gesto mudar de rumo
const TOQUE_TETO = 8000; // ms, no máximo, à espera do fim da inércia depois de um toque

/* ---------- HTML ---------- */

// Uma camada por versão: fundo, assinatura e legenda já nas cores certas.
// A cor do nome serve de cor de texto: ela sempre contrasta com o fundo da versão.
const camadasHTML = LOGO_VERSIONS.map((v, i) => `
        <div class="logotipo__camada" id="logotipo-painel-${v.id}" role="tabpanel" aria-labelledby="logotipo-aba-${v.id}"${i ? ' aria-hidden="true"' : ''} data-fundo="${v.bg}" style="--fundo:${HEX[v.bg]};--tinta:${HEX[v.word]}${i ? ';visibility:hidden' : ''}">
          <p class="logotipo__contador"><span aria-hidden="true">${dois(i + 1)} / ${dois(TOTAL)}</span><span class="sr-only">Versão ${i + 1} de ${TOTAL}</span></p>
          ${lockupSVG({ symbol: HEX[v.symbol], word: HEX[v.word], div: v.div ? HEX[v.div] : '', cls: 'logotipo__marca', label: `Assinatura Blue Ocean na versão ${v.name.toLowerCase()}` })}
          <div class="logotipo__legenda">
            <h3 class="logotipo__nome">${v.name}</h3>
            <p class="logotipo__uso">${v.use}</p>
          </div>
        </div>`).join('');

// A amostra da aba resume a versão: fundo, um ponto na cor do símbolo e um traço na cor do nome.
const abasHTML = LOGO_VERSIONS.map((v, i) => `
          <button class="logotipo__aba" type="button" role="tab" id="logotipo-aba-${v.id}" aria-controls="logotipo-painel-${v.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
            <span class="logotipo__amostra" aria-hidden="true" style="--fundo:${HEX[v.bg]};--simbolo:${HEX[v.symbol]};--nome:${HEX[v.word]}"><i></i><i></i></span>
            <span class="logotipo__aba-nome">${v.name}</span>
          </button>`).join('');

const iconesHTML = ICON_VERSIONS.map((v) => `
        <li class="logotipo__icone" data-fundo="${v.bg}">
          <span class="logotipo__icone-arte">${iconSVG({ bg: HEX[v.bg], fg: HEX[v.fg], label: `Ícone Blue Ocean na versão ${v.name.toLowerCase()}` })}</span>
          <span class="label">${v.name}</span>
        </li>`).join('');

// A escala usa o ícone Céu, em px reais de CSS.
const iconeJade = ICON_VERSIONS.find((v) => v.id === 'abissal');
const escalaHTML = ICON_SCALE.map((px) => `
          <li class="logotipo__degrau">
            <span class="logotipo__degrau-arte" style="width:${px}px;height:${px}px">${iconSVG({ bg: HEX[iconeJade.bg], fg: HEX[iconeJade.fg] })}</span>
            <span class="logotipo__degrau-medida">${px} px</span>
          </li>`).join('');

export default {
  id: 'logotipo',
  html: `
<section class="sec logotipo" id="logotipo" data-theme="dark" aria-labelledby="logotipo-title" style="--logotipo-raio-icone:${((ICON.radius / ICON.size) * 100).toFixed(2)}%">
  <div class="sec__inner">

    <div class="logotipo__cena">
      <header class="sec__head sec__head--split logotipo__head">
        <div class="logotipo__chamada">
          <p class="eyebrow" data-reveal>03 · Logotipo</p>
          <h2 class="sec__title logotipo__titulo" id="logotipo-title" data-reveal>Uma marca, quatro leituras.</h2>
        </div>
        <p class="sec__lead logotipo__lead" data-reveal>A assinatura principal é a primeira escolha em qualquer peça: símbolo à esquerda, nome à direita, sempre nesta proporção. As outras versões resolvem fundos claros, fotografias e impressões com limitação de cor.</p>
      </header>

      <div class="logotipo__visor" data-reveal="stagger">
        <div class="logotipo__palco">${camadasHTML}
        </div>
        <div class="logotipo__abas">
          <span class="logotipo__marcador" aria-hidden="true"></span>
          <div class="logotipo__lista" role="tablist" aria-label="Versões da assinatura">${abasHTML}
          </div>
        </div>
      </div>
    </div>

    <div class="logotipo__simbolo">
      <div class="logotipo__simbolo-texto">
        <h3 class="sec__title sec__title--s" data-reveal>O símbolo fala sozinho.</h3>
        <p class="sec__text" data-reveal>Em perfis, aplicativos e favicons, o símbolo assina sem o nome. No ícone, ele ocupa o centro de um quadrado de cantos arredondados, com raio de 14,5% do lado.</p>
      </div>
      <div class="logotipo__simbolo-pecas">
        <ul class="logotipo__icones" data-reveal="stagger" aria-label="Versões do ícone">${iconesHTML}
        </ul>
        <div class="logotipo__escala">
          <h4 class="label logotipo__rotulo" id="logotipo-escala" data-reveal>Escala do ícone</h4>
          <ul class="logotipo__degraus" data-reveal="stagger" aria-labelledby="logotipo-escala">${escalaHTML}
          </ul>
        </div>
      </div>
    </div>

  </div>
</section>`,

  init({ root, gsap, lenis, reduce }) {
    const cena = $('.logotipo__cena', root);
    const camadas = $$('.logotipo__camada', root);
    const caixaAbas = $('.logotipo__abas', root);
    const lista = $('.logotipo__lista', root);
    const marcador = $('.logotipo__marcador', root);
    const abas = $$('.logotipo__aba', root);
    const ultimo = camadas.length - 1;

    let atual = 0;       // versão marcada nas abas
    let ir = () => {};   // como chegar a uma versão: depende do modo (cena presa ou toque)
    let presa = false;   // a cena está presa (a rolagem comanda)?
    let casas = [];      // posição de cada aba dentro da caixa, para o marcador deslizar
    let quadro = { base: 0, topo: 0, t: 0 };
    let deslize = null;  // animação do marcador no modo solto
    const lugar = { x: 0, y: 0 };

    // Estado para teclado e leitores de tela: uma aba selecionada, um painel exposto.
    function marcar(i) {
      atual = i;
      abas.forEach((aba, n) => {
        aba.setAttribute('aria-selected', String(n === i));
        aba.tabIndex = n === i ? 0 : -1;
      });
      camadas.forEach((camada, n) => {
        if (n === i) camada.removeAttribute('aria-hidden');
        else camada.setAttribute('aria-hidden', 'true');
      });
    }

    // Desenha um instante da troca. `base` fica inteira por baixo e `topo` (sempre uma
    // camada acima dela) entra de baixo para cima: t = 0 só a base, t = 1 só o topo.
    // Voltar é o mesmo desenho com t indo de 1 a 0.
    function desenhar(base, topo, t) {
      if (t < 0.0005) t = 0; else if (t > 0.9995) t = 1; // nas pontas, uma camada só
      quadro = { base, topo, t };
      const troca = topo !== base;
      camadas.forEach((camada, i) => {
        let visivel = false;
        let recorte = '';
        if (i === base) visivel = !troca || t < 1;
        else if (i === topo) {
          visivel = t > 0;
          if (t < 1) recorte = `inset(${((1 - t) * 100).toFixed(2)}% 0 0 0)`;
        }
        camada.style.visibility = visivel ? 'visible' : 'hidden';
        camada.style.clipPath = recorte;
      });
    }

    // O marcador das abas: um ponto entre a aba `a` e a aba `b` (t de 0 a 1).
    const pintarMarcador = () => { marcador.style.transform = `translate(${lugar.x.toFixed(2)}px, ${lugar.y.toFixed(2)}px)`; };
    function marcadorEntre(a, b, t) {
      if (!casas[a] || !casas[b]) return;
      lugar.x = casas[a].x + (casas[b].x - casas[a].x) * t;
      lugar.y = casas[a].y + (casas[b].y - casas[a].y) * t;
      pintarMarcador();
    }

    // As abas têm todas o mesmo tamanho (grade): o marcador só muda de lugar.
    function medir() {
      const caixa = caixaAbas.getBoundingClientRect();
      casas = abas.map((aba) => {
        const r = aba.getBoundingClientRect();
        return { x: r.left - caixa.left - caixaAbas.clientLeft, y: r.top - caixa.top - caixaAbas.clientTop, w: r.width, h: r.height };
      });
      marcador.style.width = `${casas[0].w}px`;
      marcador.style.height = `${casas[0].h}px`;
      deslize?.kill();
      if (presa) marcadorEntre(quadro.base, quadro.topo, quadro.t);
      else marcadorEntre(atual, atual, 0);
    }
    new ResizeObserver(medir).observe(caixaAbas);
    medir();

    /* ---------- Abas: clique e teclado (setas, Home e End) ---------- */
    abas.forEach((aba, i) => aba.addEventListener('click', () => ir(i)));
    lista.addEventListener('keydown', (e) => {
      const i = abas.indexOf(document.activeElement);
      if (i < 0) return;
      let alvo = -1;
      if (e.key === 'ArrowRight') alvo = (i + 1) % abas.length;
      else if (e.key === 'ArrowLeft') alvo = (i - 1 + abas.length) % abas.length;
      else if (e.key === 'Home') alvo = 0;
      else if (e.key === 'End') alvo = ultimo;
      if (alvo < 0) return;
      e.preventDefault();
      abas[alvo].focus({ preventScroll: true });
      ir(alvo);
    });

    /* ---------- Modo solto (celular, tela baixa, movimento reduzido): a aba troca a versão ---------- */
    function modoSolto() {
      let troca = null;
      desenhar(atual, atual, 0);
      marcadorEntre(atual, atual, 0);
      ir = (i) => {
        if (i === atual) return;
        const de = atual;
        marcar(i);
        troca?.kill();
        deslize?.kill();
        if (reduce) {
          desenhar(i, i, 0);
          marcadorEntre(i, i, 0);
          return;
        }
        // o marcador responde ao toque na hora; a cortina leva 0,7 s
        deslize = gsap.to(lugar, { x: casas[i].x, y: casas[i].y, duration: 0.5, ease: 'expo.out', onUpdate: pintarMarcador });
        const base = Math.min(de, i);
        const topo = Math.max(de, i);
        const k = { t: i > de ? 0 : 1 };
        troca = gsap.to(k, {
          t: 1 - k.t, duration: 0.7, ease: 'power3.inOut',
          onUpdate: () => desenhar(base, topo, k.t),
          onComplete: () => desenhar(i, i, 0),
        });
      };
      return () => {
        troca?.kill();
        deslize?.kill();
      };
    }

    /* ---------- Modo preso (telas largas): a rolagem percorre as versões ---------- */
    function modoPreso() {
      presa = true;
      root.classList.add('logotipo--presa');
      const curva = gsap.parseEase('sine.inOut');
      const pos = { v: 0 };
      const pintar = () => {
        const base = clamp(Math.floor(pos.v), 0, ultimo - 1);
        const f = clamp((pos.v - base - DESCANSO) / (1 - 2 * DESCANSO), 0, 1);
        const t = (f + curva(f)) / 2; // meio linear, meio suave: a cortina anda quase junto com a rolagem
        desenhar(base, base + 1, t);
        marcadorEntre(base, base + 1, t);
        const i = Math.round(pos.v);
        if (i !== atual) marcar(i);
      };
      // onRefresh: ao recalcular as posições (janela redimensionada, fonte que chega), o
      // ScrollTrigger acerta o valor da animação sem avisar o onUpdate; o palco é redesenhado aqui.
      const tween = gsap.fromTo(pos, { v: 0 }, {
        v: ultimo, ease: 'none', onUpdate: pintar,
        scrollTrigger: { trigger: cena, pin: cena, anticipatePin: 1, start: 'top top', end: '+=220%', scrub: 0.25, onRefresh: pintar },
      });
      const st = tween.scrollTrigger;
      const emPassos = (y) => ((y - st.start) / (st.end - st.start)) * ultimo;
      const emRolagem = (p) => Math.round(st.start + (p / ultimo) * (st.end - st.start));

      // Encaixe. Durante o gesto a rolagem nunca é segurada nem desviada: roda, trackpad e dedo
      // andam a página como no resto do site. Só quando o gesto acaba, e se a cena ficou no meio
      // de uma troca, a cortina é terminada com uma rolagem comum do Lenis, que qualquer gesto
      // novo interrompe na hora. Teclado e barra de rolagem não encaixam: ficam onde param.
      let espera = 0;
      let rumo = 1;        // rumo do último gesto: 1 desce, -1 sobe
      let contra = 0;      // px que o gesto já andou contra o rumo
      let ultimoGesto = 0; // instante do último evento de roda ou de toque
      let pedida = null;   // versão escolhida numa aba com um gesto ainda em curso

      // Onde a rolagem deve pousar se parar na posição `p`. Devolve null quando ela já está
      // bem: fora da cena ou no descanso de uma versão. No meio de uma troca, a cortina termina
      // no rumo do último gesto; se mal tinha começado, volta para a beira de onde saiu.
      function parada(p) {
        if (p <= 0 || p >= ultimo) return null;
        const a = Math.min(Math.floor(p), ultimo - 1);
        const f = (p - a - DESCANSO) / (1 - 2 * DESCANSO);
        if (f <= 0 || f >= 1) return null;
        if (rumo > 0) return f >= VIES ? a + 1 : a + DESCANSO;
        return f <= 1 - VIES ? a : a + 1 - DESCANSO;
      }
      function encaixar() {
        // No toque a rolagem é nativa: espera o dedo sair da tela e a inércia acabar (com um
        // teto, para não ficar conferindo para sempre se o navegador engolir o fim do toque).
        if (lenis.isTouching || lenis.isScrolling === 'native') {
          if (performance.now() - ultimoGesto < TOQUE_TETO) espera = setTimeout(encaixar, ESPERA);
          return;
        }
        const p = emPassos(lenis.targetScroll);
        let alvo = parada(p);
        // a sobra de inércia passou da versão pedida numa aba: a escolha da aba prevalece
        if (alvo !== null && pedida !== null && Math.abs(p - pedida) < 1) alvo = pedida;
        pedida = null;
        if (alvo === null) return;
        const y = emRolagem(alvo);
        // A curva parte da velocidade que a página ainda tem (sem tranco) e pousa suave.
        const impulso = clamp((st.getVelocity() * ENCAIXE) / (y - lenis.scroll) || 0, 0, 3);
        lenis.scrollTo(y, { duration: ENCAIXE, easing: (s) => impulso * s * (1 - s) ** 2 + s * s * (3 - 2 * s) });
      }
      const aoGesto = ({ deltaY, event }) => {
        if (event.ctrlKey) return; // pinça de zoom no trackpad
        const agora = performance.now();
        if (agora - ultimoGesto > ESPERA) pedida = null; // gesto novo: a aba já foi atendida
        ultimoGesto = agora;
        // O rumo só vira depois de alguns px no sentido contrário: um evento solto de 1 px,
        // comum ao tirar os dedos do trackpad, não faz a cortina encaixar para o outro lado.
        contra = deltaY * rumo < 0 ? contra + Math.abs(deltaY) : 0;
        if (contra >= VIRADA) { rumo = -rumo; contra = 0; }
        clearTimeout(espera);
        espera = setTimeout(encaixar, ESPERA);
      };
      lenis.on('virtual-scroll', aoGesto);

      // Clique ou tecla numa aba: a página rola até a versão. O destino fica registrado como
      // alvo do Lenis (programmatic: false): a sobra de inércia de um trackpad se soma a ele em
      // vez de cancelar a viagem, e um gesto novo continua a partir dali.
      ir = (i) => {
        clearTimeout(espera);
        pedida = performance.now() - ultimoGesto < ESPERA ? i : null;
        lenis.scrollTo(emRolagem(i), { programmatic: false, duration: lenis.options.duration, easing: lenis.options.easing });
      };

      // Foco pelo teclado (Tab): para mostrar a aba, o navegador rola a página por conta própria
      // e quase sempre para no meio de uma troca. A cena vai direto para a versão da aba focada.
      const aoFocar = (e) => {
        if (lista.contains(e.relatedTarget) || !e.target.matches(':focus-visible')) return;
        lenis.scrollTo(emRolagem(abas.indexOf(e.target)), { immediate: true });
      };
      lista.addEventListener('focusin', aoFocar);

      return () => {
        clearTimeout(espera);
        lenis.off('virtual-scroll', aoGesto);
        lista.removeEventListener('focusin', aoFocar);
        root.classList.remove('logotipo--presa');
        presa = false;
      };
    }

    if (reduce) {
      modoSolto();
    } else {
      const mm = gsap.matchMedia();
      mm.add(TELA_PRESA, modoPreso);
      mm.add(TELA_SOLTA, modoSolto);
    }
  },
};
