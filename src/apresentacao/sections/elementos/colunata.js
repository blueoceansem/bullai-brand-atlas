// Colunata (vem dos fustes da coluna): quatro grupos de três barras em alturas crescentes.
// As barras sobem do chão na entrada, reagem ao cursor e trocam de altura no sorteio.
import { rastrearPonteiro, dentroDe, aoEntrar } from './apoio.js';

const INICIAL = [0.26, 0.44, 0.66, 0.92]; // alturas de partida (fração da altura útil)
const DEGRAU = 0.11;                     // diferença mínima entre grupos vizinhos
const VIZINHAS = 1.15;                   // largura do efeito do cursor, em barras

// Quatro alturas sempre crescentes, da esquerda para a direita.
function sortear() {
  const base = 0.14 + Math.random() * 0.2;
  const topo = 0.8 + Math.random() * 0.2;
  const pesos = [0, 0, 0].map(() => 0.15 + Math.random());
  const soma = pesos[0] + pesos[1] + pesos[2];
  const sobra = topo - base - DEGRAU * 3;
  const alturas = [base];
  for (const p of pesos) alturas.push(alturas[alturas.length - 1] + DEGRAU + (sobra * p) / soma);
  return alturas;
}

const distancia = (a, b) => a.reduce((soma, v, i) => soma + Math.abs(v - b[i]), 0);

export function criarColunata(painel, ctx) {
  const { gsap, ScrollTrigger, reduce } = ctx;
  const palco = painel.querySelector('.elementos__colunas');
  const base = painel.querySelector('.elementos__base');
  const botao = painel.querySelector('.elementos__sortear');
  const aviso = painel.querySelector('.elementos__aviso');
  const icone = botao.querySelector('svg');
  const cursor = rastrearPonteiro(painel);
  const barras = [...palco.children].map((el, i) => ({
    el,
    grupo: Math.floor(i / 3),
    meio: i % 3 === 1,
    jade: el.classList.contains('elementos__barra--jade'),
    x: 0,
    h: 0,     // altura atual (px), animada na entrada e no sorteio
    sobe: 0,  // quanto o cursor levanta a barra (px), com amortecimento
  }));
  // Opacidade das barras claras em repouso: quem manda é o CSS (.elementos__barra).
  const opaca = parseFloat(getComputedStyle(barras[0].el).opacity);

  let alturas = INICIAL;
  let W = 0;         // largura do palco
  let H = 0;         // altura do palco
  let larg = 0;      // largura de uma barra
  let extra = 0;     // quanto a barra do meio passa das vizinhas, como no capitel
  let alta = 0;      // quanto a barra sobe sob o cursor
  let entrou = reduce;
  let subida = null; // animação das alturas em curso (entrada ou sorteio)
  let seguindo = false;
  let antes = 0;
  let virado = false;

  // Altura de repouso da barra, em px inteiros (o topo cai certo no pixel).
  const alvo = (b) => Math.round(alturas[b.grupo] * (H - extra - alta)) + (b.meio ? extra : 0);

  function pintar() {
    for (const b of barras) {
      b.el.style.transform = `translate3d(${b.x}px, ${(H - b.h - b.sobe).toFixed(2)}px, 0)`;
      if (!b.jade) b.el.style.opacity = (opaca + opaca * (b.sobe / (alta || 1))).toFixed(3);
    }
  }

  // Põe cada barra na sua altura, sem animação (no chão, se a entrada ainda não aconteceu).
  function assentar() {
    subida?.kill();
    for (const b of barras) b.h = entrou ? alvo(b) : 0;
    pintar();
  }

  // Medidas inteiras em px, na proporção do símbolo: vão de meia barra entre os fustes.
  // Só refaz as contas quando o palco muda de tamanho: o primeiro aviso do ResizeObserver
  // repete a medida feita na criação e não pode atropelar uma entrada já em curso.
  function medir() {
    const largura = palco.clientWidth;
    const altura = palco.clientHeight;
    if (!largura || !altura || (largura === W && altura === H)) return;
    W = largura;
    H = altura;
    larg = Math.max(3, Math.floor(W / 21.25));
    const vao = Math.round(larg / 2);
    const grupo = larg * 3 + vao * 2;
    const entre = Math.floor((W - grupo * 4) / 3);
    const x0 = Math.floor((W - grupo * 4 - entre * 3) / 2);
    extra = Math.round(larg * 1.25);
    alta = Math.round(H * 0.06);
    for (const [i, b] of barras.entries()) {
      b.x = x0 + b.grupo * (grupo + entre) + (i % 3) * (larg + vao);
      b.el.style.width = `${larg}px`;
    }
    assentar();
  }

  // Leva as barras até as alturas da vez. As alturas dependem das medidas do palco:
  // por isso `medir` roda antes, caso a entrada chegue antes do primeiro aviso de tamanho.
  function animar(duracao, cascata, atraso = 0) {
    medir();
    subida?.kill();
    subida = gsap.to(barras, {
      h: (i) => alvo(barras[i]),
      duration: duracao,
      ease: 'expo.out',
      stagger: cascata,
      delay: atraso,
      onUpdate: pintar,
    });
  }

  // Segue o cursor: a barra sob ele sobe mais, as vizinhas acompanham. Só roda enquanto
  // há barra a caminho: quando todas chegam, o laço dorme até o ponteiro se mexer de novo.
  function seguir() {
    const agora = performance.now();
    const dt = Math.min(0.05, (agora - antes) / 1000);
    antes = agora;
    const { dentro } = dentroDe(cursor, painel);
    const x = cursor.x - palco.getBoundingClientRect().left;
    const k = 1 - Math.exp(-dt * 10);
    let movendo = false;
    for (const b of barras) {
      const d = (x - b.x - larg / 2) / (larg * 1.5) / VIZINHAS;
      const meta = dentro ? alta * Math.exp(-d * d) : 0;
      if (Math.abs(meta - b.sobe) < 0.05) {
        b.sobe = meta;
      } else {
        b.sobe += (meta - b.sobe) * k;
        movendo = true;
      }
    }
    pintar();
    if (!movendo) {
      seguindo = false;
      gsap.ticker.remove(seguir);
    }
  }

  function acordar() {
    if (seguindo || !entrou) return;
    seguindo = true;
    antes = performance.now();
    gsap.ticker.add(seguir);
  }

  botao.addEventListener('click', () => {
    // sorteia de novo se sair parecido demais com o que já está na tela
    let novas = sortear();
    for (let i = 0; i < 6 && distancia(novas, alturas) < 0.4; i++) novas = sortear();
    alturas = novas;
    // quem não vê as barras ouve o resultado (os números mudam, então o aviso é relido)
    const partes = alturas.map((a) => `${Math.round(a * 100)}%`);
    aviso.textContent = `Novas alturas, da esquerda para a direita: ${partes.slice(0, -1).join(', ')} e ${partes[partes.length - 1]}.`;
    if (reduce || !entrou) {
      // sem movimento (ou antes da entrada): as barras trocam de altura na hora
      entrou = true;
      gsap.set(base, { scaleX: 1 });
      assentar();
      return;
    }
    animar(0.9, 0.035);
    // as setas do ícone trocam de lugar a cada sorteio
    virado = !virado;
    gsap.to(icone, { scaleY: virado ? -1 : 1, duration: 0.6, ease: 'expo.out' });
  });

  medir();
  new ResizeObserver(medir).observe(palco);

  if (reduce) return;
  // entrar, mexer e sair acordam o laço (sair, para as barras voltarem ao lugar)
  for (const tipo of ['pointerenter', 'pointermove', 'pointerdown', 'pointerleave', 'pointercancel']) painel.addEventListener(tipo, acordar, { passive: true });
  // e a rolagem também: o painel pode sair de baixo de um cursor parado, e o navegador
  // só avisa disso (pointerleave) quando a página para
  ScrollTrigger.create({ trigger: painel, start: 'top bottom', end: 'bottom top', onUpdate: () => { if (cursor.ativo) acordar(); } });
  gsap.set(base, { scaleX: 0 });
  // espera a linha de base aparecer (ela fica a 90% da altura do painel): as barras sobem à vista
  aoEntrar(ctx, painel, () => {
    if (entrou) return;
    entrou = true;
    gsap.to(base, { scaleX: 1, duration: 1.1, ease: 'expo.out' });
    animar(1.25, 0.055, 0.12);
  }, '90%');
}
