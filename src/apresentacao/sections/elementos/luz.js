// Luz jade: o verde como fonte de luz, sempre ATRÁS do ícone.
// A luz segue o cursor com atraso, sem sair de perto do ícone, e respira devagar.
// Sem cursor, descreve um círculo lento.
import { rastrearPonteiro, dentroDe, rodarNaTela, aoEntrar, TAU } from './apoio.js';

const AREA = 0.27;      // raio máximo do passeio da luz, em fração do menor lado do painel
const ORBITA = 0.6;     // raio do círculo de repouso, em fração da área
const VOLTA = 14;       // s: uma volta completa em repouso
const FOLEGO = 5.5;     // s: um ciclo da respiração
const ATRASO = 3.2;     // quanto maior, mais depressa a luz alcança o cursor
const ASSENTA = 1.6;    // s: tempo que a luz leva para alcançar o cursor ou voltar ao círculo

export function criarLuz(painel, ctx) {
  const { gsap, reduce } = ctx;
  if (reduce) return; // no CSS a luz já está acesa, parada no centro

  const foco = painel.querySelector('.elementos__foco');
  const cursor = rastrearPonteiro(painel);
  const luz = { x: 0, y: 0, forca: 0 }; // deslocamento a partir do centro (px) e intensidade (0 a 1)
  const antes = { x: 0, y: 0, dentro: false }; // o cursor no quadro anterior
  let quieto = ASSENTA; // s desde que o cursor entrou, saiu ou se mexeu dentro do painel
  let espera = 0;       // tempo dos quadros pulados em repouso, somado ao próximo passo
  let compasso = -1;    // batida em que a luz em repouso se moveu pela última vez

  function quadro(dt, t, batida) {
    if (!luz.forca) return; // ainda apagada: o painel não entrou
    const p = dentroDe(cursor, painel);
    const mexeu = p.dentro !== antes.dentro || (p.dentro && (Math.abs(p.x - antes.x) > 0.25 || Math.abs(p.y - antes.y) > 0.25));
    quieto = mexeu ? 0 : quieto + dt;
    antes.x = p.x;
    antes.y = p.y;
    antes.dentro = p.dentro;

    // Em repouso a luz só respira e passeia devagar (menos de 1 px por batida): mover uma vez
    // por batida dá no mesmo. Acendendo, ou indo atrás de um cursor que se mexeu, é a todo quadro.
    espera += dt;
    if (luz.forca === 1 && quieto >= ASSENTA && batida === compasso) return;
    compasso = batida;
    dt = espera;
    espera = 0;

    const largura = painel.offsetWidth;
    const altura = painel.offsetHeight;
    const area = Math.min(largura, altura) * AREA;
    let ax;
    let ay;
    if (p.dentro) {
      // do centro ao cursor, com um limite macio: a luz chega perto da borda da área e para
      const dx = p.x - largura / 2;
      const dy = p.y - altura / 2;
      const d = Math.hypot(dx, dy) || 1;
      const k = (area * Math.tanh(d / area)) / d;
      ax = dx * k;
      ay = dy * k;
    } else {
      const a = (t / VOLTA) * TAU;
      ax = Math.cos(a) * area * ORBITA;
      ay = Math.sin(a) * area * ORBITA;
    }
    const k = 1 - Math.exp(-dt * ATRASO);
    luz.x += (ax - luz.x) * k;
    luz.y += (ay - luz.y) * k;
    const folego = 0.5 + 0.5 * Math.sin((t / FOLEGO) * TAU);
    const escala = (0.72 + 0.28 * luz.forca) * (0.97 + 0.06 * folego);
    foco.style.transform = `translate3d(${luz.x.toFixed(2)}px, ${luz.y.toFixed(2)}px, 0) scale(${escala.toFixed(4)})`;
    foco.style.opacity = (luz.forca * (0.86 + 0.14 * folego)).toFixed(3);
  }

  foco.style.opacity = '0'; // apagada até o painel entrar na tela
  rodarNaTela(ctx, painel, quadro);
  aoEntrar(ctx, painel, () => gsap.to(luz, { forca: 1, duration: 1.4, ease: 'power3.out', delay: 0.15 }));
}
