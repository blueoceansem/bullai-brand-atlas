// Capítulo 07 · Aplicações: a marca dentro do produto (a plataforma SaaS da Bullai).
//
// Tela larga (901 px ou mais, com altura para a cena) e movimento liberado: uma cena presa.
// A janela da plataforma ocupa o palco e a rolagem MONTA O DOSSIÊ: a linha do tempo escovada
// chama setProgress(app, t) de 0 a 1 (as certidões ficam prontas uma a uma, o cronômetro chega
// a 14:05 e o selo vira "Concluído"). No fim, a janela abre espaço, o celular entra pela direita,
// a tela dele acende e a notificação desce. A cena segura um instante e solta.
// Tela estreita (até 900 px), janela baixa ou "reduzir movimento": sem pin e sem escovação. A
// plataforma aparece pronta (no celular e no tablet, um recorte do cartão do dossiê em tamanho
// de leitura) e as três peças ficam empilhadas.
//
// As telas vêm prontas de mockups.js (desenho e conteúdo, fonte única com o Figma): esta seção
// só as compõe e as anima. A geometria da composição mora no CSS (produto.css, "Seção").
import './produto.css';
import { appHTML, setProgress, pdfHTML, emailHTML, phoneHTML } from './mockups.js';
import { AVISO } from '../../lib/produto.js';

// A cena só fica presa com largura e altura para a janela ser lida. A segunda consulta é a
// negação exata da primeira (vale também para larguras quebradas, com zoom).
const CENA = '(min-width: 901px) and (min-height: 600px)';
const SEM_CENA = `not all and ${CENA}`;

// Duração do pin, em alturas de janela.
const PIN = 2.2;

// Roteiro da cena presa, em frações do pin (0 = prende, 1 = solta).
const R = {
  montaDe: 0.03, montaAte: 0.64,   // o dossiê é montado (t de 0 a 1)
  abre: 0.67, abreDur: 0.15,       // a janela abre espaço para a direita
  cel: 0.685, celDur: 0.17,        // o celular entra pela direita
  luz: 0.73, luzDur: 0.12,         // a luz jade acende atrás do celular
  acende: 0.83, acendeDur: 0.035,  // a tela do celular acende
  notif: 0.845, notifDur: 0.06,    // a notificação desce
};                                  // de 0,905 a 1: a cena segura parada

const PECAS = [
  {
    id: 'pdf', tela: pdfHTML(), nome: 'Dossiê em PDF',
    texto: 'O que o cliente recebe no fim: um relatório único, com a marca discreta e as certidões organizadas por órgão.',
  },
  {
    id: 'email', tela: emailHTML(), nome: 'E-mail',
    texto: 'Quando o dossiê fica pronto, a marca avisa na caixa de entrada, com o mesmo tom da plataforma.',
  },
  {
    id: 'cel', tela: phoneHTML(), nome: 'Celular',
    texto: 'E na tela do celular, com o ícone oficial.',
  },
];

const peca = (p, i) => `
      <li class="produto__peca produto__peca--${p.id}" data-reveal${i ? ` data-reveal-delay="${(i * 0.08).toFixed(2)}"` : ''}>
        <div class="produto__peca-vitrine">${p.tela}</div>
        <h3 class="produto__peca-nome">${p.nome}</h3>
        <p class="sec__text produto__peca-texto">${p.texto}</p>
      </li>`;

// A janela nasce pronta (estado final): é o que se vê sem JS, no celular e com "reduzir
// movimento". Na cena presa, o init a leva para t = 0 antes do primeiro quadro.
// O celular da cena é repetição do celular das peças (que tem a descrição para leitor de tela).
const html = `
<section class="sec produto" id="produto" data-theme="dark" aria-labelledby="produto-title">
  <div class="sec__inner">
    <header class="sec__head sec__head--split produto__cabeca">
      <p class="eyebrow" data-reveal>07 · Aplicações</p>
      <h2 class="sec__title" id="produto-title" data-reveal>A marca no produto.</h2>
      <p class="sec__lead" data-reveal data-reveal-delay="0.1">A Bullai é software: é na plataforma que o cliente mais convive com a marca. O verde jade marca o que é ação e o que está pronto; o resto fica em silêncio para os dados aparecerem.</p>
    </header>

    <div class="produto__cena">
      <div class="produto__cena-palco">
        <div class="produto__cena-quadro">
          <span class="produto__cena-luz" aria-hidden="true"></span>
          <div class="produto__cena-janela">${appHTML(1)}</div>
          <div class="produto__cena-cel" aria-hidden="true">${phoneHTML()}<span class="produto__cena-apagado"></span></div>
        </div>
      </div>
    </div>

    <ul class="produto__pecas" role="list">${PECAS.map(peca).join('')}
    </ul>
    <p class="produto__pecas-aviso" data-reveal>${AVISO}</p>
  </div>
</section>`;

/* ---------- O lugar da leitura ao trocar de modo ----------
   Ao cruzar o limite (janela redimensionada, tablet girado), a página muda muito de altura: o
   pin some ou volta (2,2 alturas de janela). Sem cuidado, quem estava vendo a plataforma cairia
   no meio das peças, ou em outra seção. Um observador marca qual bloco cruza a faixa do meio da
   janela (a plataforma ou as peças); depois do refresh do modo novo, a rolagem volta para ele.
   O observador não lê nada por quadro: o navegador avisa quando um bloco entra ou sai da faixa. */
function vigiarLeitura(blocos) {
  const lendo = new Set();
  const io = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (e.isIntersecting) lendo.add(e.target);
      else lendo.delete(e.target);
    }
  }, { rootMargin: '-45% 0px -45% 0px' });
  blocos.forEach((b) => io.observe(b));
  let modo = null;
  // Chamada no começo de cada modo: devolve o bloco que estava sendo lido quando o modo mudou.
  return (novo) => {
    const antes = modo;
    modo = novo;
    if (antes === null || antes === novo) return null;
    return blocos.find((b) => lendo.has(b)) || null;
  };
}

// Depois do próximo refresh (com as medidas do modo novo), leva a rolagem para `destino()`.
// Só vale o pedido mais recente: duas trocas seguidas antes de um refresh não somam dois saltos.
let voltaPendente = null;
function voltarDepoisDoRefresh({ ScrollTrigger, lenis }, destino) {
  if (voltaPendente) ScrollTrigger.removeEventListener('refresh', voltaPendente);
  const uma = () => {
    ScrollTrigger.removeEventListener('refresh', uma);
    voltaPendente = null;
    lenis.resize(); // o Lenis só mede a página nova depois; sem isto o destino seria cortado pelo fim antigo
    lenis.scrollTo(Math.max(0, Math.round(destino())), { immediate: true, force: true });
  };
  voltaPendente = uma;
  ScrollTrigger.addEventListener('refresh', uma);
}

// Topo de um elemento na página.
const topoNaPagina = (elemento) => elemento.getBoundingClientRect().top + window.scrollY;
// Onde acaba o véu do menu fixo (--nav-safe da casca): o topo de um bloco para ali.
const navSafe = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-safe')) || 0;

/* ---------- Cena presa (tela larga) ---------- */
function montarCena(el, ctx, lido) {
  const { gsap } = ctx;
  const { root, cena, quadro, janela, cel, notif, apagado, luz, app, pecas } = el;
  root.classList.add('produto--cena');

  // O estado da plataforma só é escrito quando t muda (setProgress já só mexe no que mudou).
  const estado = { t: 0 };
  let pintado = -1;
  const pintar = () => {
    const t = Math.round(estado.t * 1e4) / 1e4;
    if (t === pintado) return;
    pintado = t;
    setProgress(app, t);
  };
  pintar(); // t = 0 antes de qualquer medida: a janela nasce pronta no HTML

  // Medidas lidas só no refresh (nunca por quadro). A composição (janela + celular) é centrada
  // pelo CSS; enquanto o celular não chega, a janela fica centrada sozinha (deslocada pela
  // metade do que o celular ocupa à direita dela). Em px inteiros: a janela é uma camada própria
  // (will-change) e, parada num meio pixel, o texto dela sairia borrado.
  const folga = () => Math.round((quadro.offsetWidth - janela.offsetWidth) / 2);
  // O celular parte de fora da janela do navegador, pela direita.
  const fora = () => Math.ceil(window.innerWidth - (quadro.getBoundingClientRect().left + cel.offsetLeft) + 24);

  // Chegada: enquanto o palco sobe para prender, a janela assenta (um pouco mais devagar que a página).
  gsap.fromTo(janela, { y: () => Math.round(window.innerHeight * 0.08) }, {
    y: 0, ease: 'none',
    scrollTrigger: { trigger: cena, start: 'top bottom', end: 'top top', scrub: true, invalidateOnRefresh: true },
  });

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    onUpdate: pintar,
    scrollTrigger: {
      trigger: cena, pin: cena, start: 'top top', end: `+=${Math.round(PIN * 100)}%`,
      scrub: 0.5, anticipatePin: 1, invalidateOnRefresh: true,
      // num refresh (janela redimensionada, fonte que chega) o ScrollTrigger acerta a linha do
      // tempo sem chamar o onUpdate: a plataforma é redesenhada aqui
      onRefresh: pintar,
    },
  });
  tl.fromTo(estado, { t: 0 }, { t: 1, duration: R.montaAte - R.montaDe }, R.montaDe)
    .fromTo(janela, { x: folga }, { x: 0, duration: R.abreDur, ease: 'power2.inOut' }, R.abre)
    .fromTo(cel, { x: fora }, { x: 0, duration: R.celDur, ease: 'power3.out' }, R.cel)
    .fromTo(luz, { opacity: 0 }, { opacity: 1, duration: R.luzDur }, R.luz)
    .fromTo(apagado, { opacity: 1 }, { opacity: 0, duration: R.acendeDur }, R.acende)
    .fromTo(notif, { yPercent: -40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: R.notifDur, ease: 'power3.out' }, R.notif)
    .to({}, { duration: 1 - (R.notif + R.notifDur) }); // segura

  // Vindo do modo sem cena: quem via a plataforma pronta volta ao último quadro da cena
  // (a mesma imagem); quem via as peças volta às peças.
  if (lido === cena) {
    const st = tl.scrollTrigger;
    voltarDepoisDoRefresh(ctx, () => st.start + (st.end - st.start) * 0.96);
  } else if (lido === pecas) {
    voltarDepoisDoRefresh(ctx, () => topoNaPagina(pecas) - navSafe());
  }

  return () => {
    root.classList.remove('produto--cena');
  };
}

/* ---------- Sem cena: a plataforma pronta, em fluxo normal ---------- */
function montarSolta(el, ctx, lido) {
  const { gsap } = ctx;
  const { quadro, cena, pecas, app } = el;
  setProgress(app, 1);
  // a mesma entrada das outras peças (a do recorte é feita aqui porque o quadro é animado à mão na cena)
  gsap.fromTo(quadro, { opacity: 0, y: 28 }, {
    opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', clearProps: 'opacity,transform',
    scrollTrigger: { trigger: quadro, start: 'top 84%', once: true },
  });
  // Vindo da cena presa: a plataforma (agora pronta) fica no meio da janela; as peças, no topo.
  if (lido === cena) {
    voltarDepoisDoRefresh(ctx, () => topoNaPagina(cena) - Math.max(0, (window.innerHeight - cena.offsetHeight) / 2));
  } else if (lido === pecas) {
    voltarDepoisDoRefresh(ctx, () => topoNaPagina(pecas) - navSafe());
  }
}

export default {
  id: 'produto',
  html,
  init(ctx) {
    const { root, gsap, reduce } = ctx;
    const q = (s) => root.querySelector(s);
    const el = {
      root,
      cena: q('.produto__cena'),
      quadro: q('.produto__cena-quadro'),
      janela: q('.produto__cena-janela'),
      cel: q('.produto__cena-cel'),
      notif: q('.produto__cena-cel [data-notif]'),
      apagado: q('.produto__cena-apagado'),
      luz: q('.produto__cena-luz'),
      app: q('.produto__cena-janela [data-produto="app"]'),
      pecas: q('.produto__pecas'),
    };

    // Movimento reduzido: o estado final, parado.
    if (reduce) {
      setProgress(el.app, 1);
      return;
    }

    // Um modo por vez: ao cruzar o limite, o GSAP desfaz o modo anterior e monta o outro.
    // Quem devolve os gatilhos recriados à ordem da página é a casca (sortTriggersTopDown).
    const lido = vigiarLeitura([el.cena, el.pecas]);
    const mm = gsap.matchMedia();
    mm.add(CENA, () => montarCena(el, ctx, lido('cena')));
    mm.add(SEM_CENA, () => montarSolta(el, ctx, lido('solta')));
  },
};
