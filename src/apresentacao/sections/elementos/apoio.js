// Apoio comum às três demonstrações: tinta da marca, ponteiro, relógio e gatilho de entrada.
import { color } from '../../lib/brand.js';

// Cor da marca com transparência, lida de brand.js: `tinta('jade', 0.5)`.
export const tinta = (id, alfa) => `rgba(${color(id).rgb.join(',')},${alfa})`;

// Existe algum ponteiro que paira (mouse, trackpad)? Num aparelho só de toque, não.
const pairar = window.matchMedia('(any-hover: hover)');

// Guarda a última posição do ponteiro em coordenadas da JANELA. A posição dentro do
// painel é calculada a cada quadro (ver `dentroDe`), porque a página pode rolar por
// baixo de um cursor parado. No toque, vale enquanto o dedo está no painel.
// Os ouvintes são passivos e nenhum painel muda `touch-action`: arrastar o dedo sobre
// eles rola a página como em qualquer outro ponto.
export function rastrearPonteiro(alvo) {
  const p = { x: 0, y: 0, ativo: false };
  const marcar = (e) => {
    // Em aparelho só de toque, depois de um toque o navegador pode deixar um "mouse"
    // parado naquele ponto e avisar cada elemento que rola por baixo dele: não é cursor.
    if (e.pointerType === 'mouse' && !pairar.matches) return;
    p.x = e.clientX;
    p.y = e.clientY;
    p.ativo = true;
  };
  const soltar = () => { p.ativo = false; };
  for (const tipo of ['pointerenter', 'pointermove', 'pointerdown']) alvo.addEventListener(tipo, marcar, { passive: true });
  for (const tipo of ['pointerleave', 'pointercancel']) alvo.addEventListener(tipo, soltar, { passive: true });
  return p;
}

// Posição do ponteiro `p` dentro do elemento `el`. `dentro` é falso quando não há ponteiro
// ou quando o painel saiu de baixo dele. Sem ponteiro, nem mede o elemento.
const FORA = { x: 0, y: 0, dentro: false };
export function dentroDe(p, el) {
  if (!p.ativo) return FORA;
  const r = el.getBoundingClientRect();
  const x = p.x - r.left;
  const y = p.y - r.top;
  return { x, y, dentro: x >= 0 && y >= 0 && x <= r.width && y <= r.height };
}

const COMPASSO = 30; // batidas por segundo do relógio de repouso (ver `rodarNaTela`)

// Roda `quadro(dt, t, batida)` no relógio do GSAP só enquanto `alvo` está na tela e a aba
// está à vista. Fora disso o laço sai do relógio: nada é calculado nem desenhado.
// - `dt` (s) é limitado, para um quadro atrasado não virar um salto.
// - `t` (s) é um relógio próprio, que só anda com o laço rodando: ao voltar de outra aba
//   ou de outro ponto da página, a animação continua de onde parou.
// - `batida` conta trinta por segundo e é a mesma para os três painéis. O que só passeia
//   devagar se redesenha quando ela muda, e não a cada quadro: os painéis em repouso
//   mudam juntos e o navegador recompõe a tela menos vezes, sem diferença para o olho.
export function rodarNaTela({ gsap, ScrollTrigger }, alvo, quadro) {
  let antes = 0;
  let t = 0;
  let naTela = false;
  let rodando = false;
  const passo = () => {
    const agora = performance.now();
    const dt = Math.min(0.1, (agora - antes) / 1000);
    antes = agora;
    t += dt;
    quadro(dt, t, Math.floor((agora / 1000) * COMPASSO));
  };
  const acertar = () => {
    const deve = naTela && !document.hidden;
    if (deve === rodando) return;
    rodando = deve;
    if (deve) {
      antes = performance.now();
      gsap.ticker.add(passo);
    } else {
      gsap.ticker.remove(passo);
    }
  };
  ScrollTrigger.create({
    trigger: alvo,
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (self) => {
      naTela = self.isActive;
      acertar();
    },
  });
  document.addEventListener('visibilitychange', acertar);
}

const PAUSA = 280; // ms com a rolagem parada para a entrada sair antes do ponto combinado
const QUASE = 4;   // px: menos que isso em uma PAUSA conta como parada (o fim macio da rolagem)

// Chama `fn` uma única vez, quando o ponto `altura` do painel (medido a partir do topo)
// cruza a base da janela. Assim a entrada acontece à vista, e não na borda de baixo.
// Se a rolagem parar antes disso, com o painel já aparecendo, a entrada sai assim mesmo:
// painel à vista não fica vazio, esperando o visitante rolar mais um pouco.
export function aoEntrar({ ScrollTrigger }, alvo, fn, altura = '62%') {
  let feito = false;
  let relogio = 0;
  let marco = 0; // onde a página estava quando o relógio da parada começou a contar
  let cedo = null;
  const entrar = () => {
    if (feito) return;
    feito = true;
    clearTimeout(relogio);
    // o vigia da parada sai depois: tirar um gatilho da lista enquanto o ScrollTrigger a
    // percorre faria o gatilho seguinte perder a vez nesta passada
    setTimeout(() => cedo.kill());
    fn();
  };
  const desarmar = () => {
    clearTimeout(relogio);
    relogio = 0;
  };
  const armar = (self) => {
    const y = self.scroll();
    if (feito || (relogio && Math.abs(y - marco) < QUASE)) return;
    marco = y;
    clearTimeout(relogio);
    relogio = setTimeout(entrar, PAUSA);
  };
  // "top 84%" é onde a entrada padrão da casca (data-reveal) faz o painel aparecer
  cedo = ScrollTrigger.create({
    trigger: alvo,
    start: 'top 84%',
    end: 'bottom top',
    onToggle: (self) => (self.isActive ? armar(self) : desarmar()),
    onUpdate: armar,
  });
  ScrollTrigger.create({ trigger: alvo, start: `${altura} bottom`, once: true, onEnter: entrar });
}

export const TAU = Math.PI * 2;

// Curva em S entre 0 e 1 (entrada e saída suaves).
export const suave = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
