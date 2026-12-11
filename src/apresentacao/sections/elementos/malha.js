// Cáusticas: a rede que a luz desenha no fundo do mar, em canvas 2D (Voronoi relaxado).
import { Delaunay } from 'd3-delaunay';
// Em repouso é textura: de tempos em tempos uma ou outra célula acende de leve e apaga
// devagar. Perto do cursor as células acendem em Céu e deixam um rastro curto.
// Um clique ou um toque solta um pulso.
import { clamp } from '../../lib/ui.js';
import { tinta, rastrearPonteiro, dentroDe, rodarNaTela, aoEntrar, TAU, suave } from './apoio.js';

const JADE = tinta('jade', 1);
const TRACO = 0.22;                 // opacidade do traço da malha (Espuma)
const LINHA = tinta('jade', TRACO + 0.12);
const CHEIO = 0.55;                 // opacidade do preenchimento de uma célula toda acesa

// Célula de cáustica: polígono do Voronoi recuado para o centro e com cantos arredondados.
function celulaCaminho(caminho, c, recuo) {
  const P = c.poly.map(([x, y]) => {
    const dx = x - c.x, dy = y - c.y, d = Math.hypot(dx, dy) || 1;
    const k = Math.max(0, d - recuo) / d;
    return [c.x + dx * k, c.y + dy * k];
  });
  const n = P.length;
  const K = 0.34;
  for (let i = 0; i < n; i++) {
    const a = P[i], z = P[(i - 1 + n) % n], b = P[(i + 1) % n];
    const s0 = [a[0] + (z[0] - a[0]) * K, a[1] + (z[1] - a[1]) * K];
    const e0 = [a[0] + (b[0] - a[0]) * K, a[1] + (b[1] - a[1]) * K];
    if (i) caminho.lineTo(s0[0], s0[1]); else caminho.moveTo(s0[0], s0[1]);
    caminho.quadraticCurveTo(a[0], a[1], e0[0], e0[1]);
  }
  caminho.closePath();
}

const FOLGA = 2.5;     // respiro (px) entre o preenchimento aceso e o traço da célula
const ALCANCE = 2.4;   // até onde o cursor acende, em larguras de célula
const SUBIDA = 0.06;   // s: a célula acende quase na hora
const RASTRO = 0.3;    // s: constante da queda; em cerca de 1 s o rastro sumiu
const PULSO = 0.8;     // s: duração do anel que sai do ponto clicado ou tocado
const BORDA = 0.34;    // fração do raio em que a malha ainda está surgindo, na entrada
const TENUE = 0.2;     // brilho máximo de uma célula em repouso (sob o cursor chega a 1)
const TONS = 255;      // degraus de brilho que a tela distingue: menos que um deles não redesenha
// Repouso: quatro "vozes", uma por quadrante do painel (na ordem abaixo, alternando as
// diagonais). Cada voz acende de leve uma célula do seu quadrante e a apaga devagar antes
// de escolher outra. Todas têm o mesmo ciclo e entram defasadas por igual: nunca acendem
// nem apagam juntas, e há sempre duas ou três células à vista, espalhadas.
const QUADRANTES = [0, 3, 1, 2]; // 0 em cima à esquerda, 1 em cima à direita, 2 e 3 embaixo
const CICLO = 6.6;     // s: o acende-e-apaga de uma célula
const GINGA = 0.07;    // quanto cada voz adianta e atrasa (fração do ciclo), para não bater como relógio

// Número pseudoaleatório estável em [0, 1) a partir de dois inteiros.
function sorteio(a, b) {
  let h = Math.imul(a ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(b + 0x7f4a7c15, 0xc2b2ae35);
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  return ((h ^ (h >>> 12)) >>> 0) / 4294967296;
}

export function criarMalha(painel, ctx) {
  const { gsap, reduce } = ctx;
  const canvas = painel.querySelector('canvas');
  const g = canvas.getContext('2d');
  const cursor = rastrearPonteiro(painel);
  const estado = { abre: reduce ? 1 : 0 }; // 0 a 1: na entrada, a malha se abre do centro para as bordas
  const foco = { x: 0, y: 0, forca: 0 };   // último ponto do cursor e o quanto ele tinge o traço
  const visto = { x: 0, y: 0, forca: 0, abre: -1 }; // o que o último desenho mostrou do traço

  let W = 0;
  let H = 0;
  let dpr = 1;
  let passo = 0;      // largura da célula = distância entre centros vizinhos
  let raio = 0;       // do centro ao vértice
  let diagonal = 0;
  let celulas = [];   // { x, y, rastro, calmo, brilho, tom }
  let zonas = [];     // por quadrante, as células que cabem inteiras no painel: só elas acendem em repouso
  let acesas = [];    // as células que as vozes do repouso acenderam neste quadro
  let trama = null;   // todos os hexágonos num caminho só: aresta compartilhada não escurece
  let calma = 0;      // 0 a 1: quanto do repouso aparece
  let partida = -1;   // instante (s) em que o repouso começa; -1 = a malha ainda não abriu
  let pulsos = [];    // anéis soltos por clique ou toque: { x, y, k } com k de 0 a 1
  let quente = false; // ainda há rastro do cursor apagando
  let refazer = false; // o canvas foi refeito (mudou de tamanho): o próximo quadro desenha de qualquer jeito
  let espera = 0;     // tempo dos quadros pulados em repouso, somado ao próximo passo
  let compasso = -1;  // batida em que a malha em repouso se atualizou pela última vez

  // Pixels de tela por px de CSS, limitado a 2 (acima disso o custo sobe e o olho não vê).
  const densidade = () => Math.min(window.devicePixelRatio || 1, 2);

  function medir(largura, altura) {
    // Tamanho inteiro em px de CSS: o canvas casa 1:1 com os pixels da tela e o traço fica nítido.
    const w = Math.ceil(largura);
    const h = Math.ceil(altura);
    if (!w || !h || (w === W && h === H && dpr === densidade())) return; // sem tamanho, ou nada mudou
    W = w;
    H = h;
    dpr = densidade();
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    diagonal = Math.hypot(W, H);

    // Células grandes e irregulares (nunca uniformes), relaxadas por Lloyd.
    passo = Math.round(clamp(W / 7, 70, 130));
    raio = passo / 2;
    const cx = W / 2;
    const cy = H / 2;
    const caixa = [-passo, -passo, W + passo, H + passo];
    let pts = [];
    for (let y = -passo; y < H + passo; y += passo * 0.86) {
      for (let x = -passo; x < W + passo; x += passo) {
        pts.push([x + (sorteio(Math.round(x), Math.round(y)) - 0.5) * passo * 0.9, y + (sorteio(Math.round(y), Math.round(x) + 3) - 0.5) * passo * 0.9]);
      }
    }
    for (let it = 0; it < 4; it++) {
      const v = Delaunay.from(pts).voronoi(caixa);
      pts = pts.map((q, i) => {
        const pol = v.cellPolygon(i);
        if (!pol) return q;
        let sx = 0, sy = 0;
        for (let k = 0; k < pol.length - 1; k++) { sx += pol[k][0]; sy += pol[k][1]; }
        return [sx / (pol.length - 1), sy / (pol.length - 1)];
      });
    }
    const vor = Delaunay.from(pts).voronoi(caixa);

    celulas = [];
    zonas = [[], [], [], []];
    acesas = [];
    trama = new Path2D();
    pts.forEach(([x, y], i) => {
      const pol = vor.cellPolygon(i);
      if (!pol) return;
      const c = { x, y, poly: pol.slice(0, -1), rastro: 0, calmo: 0, brilho: 0, tom: 0 };
      celulas.push(c);
      const inteira = x >= raio && x <= W - raio && y >= raio && y <= H - raio;
      if (inteira) zonas[(x > cx ? 1 : 0) + (y > cy ? 2 : 0)].push(c);
      celulaCaminho(trama, c, 2.2);
    });
    refazer = true;
    if (reduce) parada();
  }


  // Raio já aberto da malha: a entrada vai do centro até passar dos cantos.
  const aberto = () => estado.abre * (diagonal / 2 / (1 - BORDA) + passo);
  // O cursor e o toque passam a valer quando a malha já cobre quase todo o painel.
  const pronta = () => estado.abre > 0.6;

  // Repouso: a malha é textura de fundo, quase toda apagada. Cada voz mantém uma única
  // célula acesa de leve, que sobe e desce devagar. É função só do tempo, não guarda estado.
  function repousar(t) {
    for (const c of acesas) c.calmo = 0;
    acesas.length = 0;
    QUADRANTES.forEach((quadrante, v) => {
      const zona = zonas[quadrante];
      if (!zona.length) return;
      const fase = t / CICLO + v / QUADRANTES.length + GINGA * Math.sin(t * (0.21 + 0.07 * v) + v * 2.4);
      const volta = Math.floor(fase);
      const c = zona[Math.floor(sorteio(v, volta) * zona.length)]; // a cada volta, outra célula
      const sobe = Math.sin(Math.PI * (fase - volta));
      c.calmo = TENUE * sobe * sobe * (0.6 + 0.4 * sorteio(volta, v + 9));
      acesas.push(c);
    });
  }

  // Pulso de clique ou toque: um anel de uma célula de largura que abre depressa,
  // desacelera e some com três células de raio.
  function pulso(c) {
    let forca = 0;
    for (const o of pulsos) {
      const d = (Math.hypot(c.x - o.x, c.y - o.y) - (1 - (1 - o.k) ** 2) * passo * 3.3) / (passo * 0.55);
      forca = Math.max(forca, 0.9 * (1 - o.k) * Math.exp(-d * d));
    }
    return forca;
  }

  function quadro(dt, t, batida) {
    if (dpr !== densidade()) medir(W, H); // a janela foi para um monitor de outra densidade
    if (!trama || !estado.abre) return;
    const p = dentroDe(cursor, canvas);
    const sobCursor = p.dentro && pronta();

    // Só o repouso em cena: ele muda devagar, então a malha se atualiza a cada duas batidas
    // (15 vezes por segundo). Com cursor, rastro, pulso ou entrada, é a todo quadro.
    espera += dt;
    const repouso = !sobCursor && !quente && !pulsos.length && !foco.forca && estado.abre === 1 && !refazer;
    if (repouso && batida >> 1 === compasso) return;
    compasso = batida >> 1;
    dt = espera;
    espera = 0;

    if (sobCursor) {
      foco.x = p.x;
      foco.y = p.y;
    }
    foco.forca += ((sobCursor ? 1 : 0) - foco.forca) * (1 - Math.exp(-dt / 0.16));
    if (!sobCursor && foco.forca < 0.01) foco.forca = 0;
    // o repouso espera a malha abrir, sai de cena com o cursor no painel e volta depois
    if (partida < 0 && estado.abre > 0.85) partida = t;
    const alvoCalma = partida >= 0 && !sobCursor ? 1 : 0;
    calma += (alvoCalma - calma) * (1 - Math.exp(-dt / (alvoCalma ? 0.9 : 0.2)));
    if (partida >= 0) repousar(t - partida);

    if (pulsos.length) {
      for (const o of pulsos) o.k += dt / PULSO;
      pulsos = pulsos.filter((o) => o.k < 1);
    }

    const sobe = 1 - Math.exp(-dt / SUBIDA);
    const cai = Math.exp(-dt / RASTRO);
    const alcance = passo * ALCANCE;
    let mudou = refazer;
    quente = false;
    for (const c of celulas) {
      const alvo = sobCursor ? suave(1 - Math.hypot(c.x - p.x, c.y - p.y) / alcance) ** 1.4 : 0;
      c.rastro = alvo > c.rastro ? c.rastro + (alvo - c.rastro) * sobe : c.rastro * cai;
      if (c.rastro > 0.004) quente = true;
      else c.rastro = 0;
      c.brilho = Math.max(c.rastro, calma * c.calmo);
      if (pulsos.length) c.brilho = Math.max(c.brilho, pulso(c));
      const tom = c.brilho < 0.012 ? 0 : Math.round(Math.min(1, c.brilho) * TONS);
      if (tom !== c.tom) {
        c.tom = tom;
        mudou = true;
      }
    }
    // o traço também muda: na entrada e quando a tinta verde acompanha o cursor
    const forca = Math.round(foco.forca * TONS);
    const fx = Math.round(foco.x);
    const fy = Math.round(foco.y);
    if (estado.abre !== visto.abre || forca !== visto.forca || (forca && (fx !== visto.x || fy !== visto.y))) {
      visto.abre = estado.abre;
      visto.forca = forca;
      visto.x = fx;
      visto.y = fy;
      mudou = true;
    }
    // nada mudou na imagem (malha parada, cursor parado): o canvas fica como está
    if (mudou) desenhar();
  }

  function desenhar() {
    refazer = false;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    g.fillStyle = JADE;
    for (const c of celulas) {
      if (c.brilho < 0.012) continue;
      g.globalAlpha = Math.min(1, c.brilho) * CHEIO;
      g.beginPath();
      celulaCaminho(g, c, 2.2 + FOLGA);
      g.fill();
    }
    g.globalAlpha = 1;
    g.lineWidth = 1;
    g.strokeStyle = LINHA;
    if (estado.abre < 1) {
      // entrada: o traço aparece dentro de um círculo que cresce; a frente do círculo
      // é Céu e vai perdendo força até a malha ficar toda no tom de repouso
      const veu = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(1, aberto()));
      veu.addColorStop(0, LINHA);
      veu.addColorStop(1 - BORDA, LINHA);
      veu.addColorStop(1 - BORDA * 0.45, tinta('jade', (1 - estado.abre) ** 0.4));
      veu.addColorStop(1, tinta('jade', 0));
      g.strokeStyle = veu;
    }
    g.stroke(trama);
    if (foco.forca) {
      // perto do cursor o próprio traço ganha um pouco de verde
      const luz = g.createRadialGradient(foco.x, foco.y, 0, foco.x, foco.y, passo * ALCANCE * 1.15);
      luz.addColorStop(0, tinta('jade', 0.55 * foco.forca));
      luz.addColorStop(1, tinta('jade', 0));
      g.strokeStyle = luz;
      g.stroke(trama);
    }
  }

  // Estado parado ("reduzir movimento"): três células acesas em diagonal, como um rastro
  // congelado. Também aqui a malha é textura: o brilho fica abaixo do que o cursor acende.
  function parada() {
    const maisPerto = (x, y) => celulas.reduce((a, b) => (Math.hypot(b.x - x, b.y - y) < Math.hypot(a.x - x, a.y - y) ? b : a));
    const dy = passo * 0.86;
    for (const c of celulas) c.brilho = 0;
    maisPerto(W / 2 + passo, H / 2 - dy * 2).brilho = 0.5;
    maisPerto(W / 2 + passo / 2, H / 2 - dy).brilho = 0.3;
    maisPerto(W / 2, H / 2).brilho = 0.16;
    desenhar();
  }

  new ResizeObserver(([caixa]) => medir(caixa.contentRect.width, caixa.contentRect.height)).observe(painel);

  if (reduce) {
    // Sem laço de animação, quem avisa que a janela mudou de monitor é a media query de densidade.
    (function vigiarDensidade() {
      const troca = () => {
        medir(W, H);
        vigiarDensidade();
      };
      window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`).addEventListener('change', troca, { once: true });
    })();
    return;
  }
  rodarNaTela(ctx, painel, quadro);
  aoEntrar(ctx, painel, () => gsap.to(estado, { abre: 1, duration: 1.6, ease: 'power2.out' }));
  // O pulso sai no clique, e não quando o dedo encosta: um toque que vira rolagem da
  // página não chega a ser clique, então rolar por cima da malha não dispara nada.
  painel.addEventListener('click', (e) => {
    if (!pronta()) return;
    const r = canvas.getBoundingClientRect();
    pulsos.push({ x: e.clientX - r.left, y: e.clientY - r.top, k: 0 });
    if (pulsos.length > 4) pulsos.shift();
  });
}
