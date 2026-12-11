// Capítulos de estratégia da Blue Ocean (o que vem antes do logo).
// Cada objeto exportado é uma seção própria, no mesmo contrato das outras (README).
// Visual da casa: cabeçalho dividido, fios de 1 px, rótulos em Plex Mono, títulos grandes.
import './estrategia.css';
import { HEX } from '../../lib/brand.js';

const two = (n) => String(n).padStart(2, '0');

/* ---------- Manifesto: antes do logo, o oceano ---------- */
const LINHAS = [
  'Todo mercado começa vermelho: disputa, preço e ruído.',
  'Abaixo da superfície existe um oceano que ninguém mapeou.',
  'É lá que a Blue Ocean trabalha, com estratégia, dados e luz.',
  'Não seguimos a maré. Lemos a profundidade.',
  'E levamos marcas para onde <span class="est__areia">ninguém mais</span> está olhando.',
];

export const oceano = {
  id: 'oceano',
  html: `
<section class="sec est-oceano" id="oceano" data-theme="dark" aria-labelledby="oceano-title">
  <div class="est-luz est-luz--onda" aria-hidden="true"><img src="img/figma/luz-onda.jpg" alt="" loading="lazy" decoding="async"></div>
  <div class="sec__inner">
    <header class="sec__head">
      <p class="eyebrow" data-reveal>Manifesto</p>
      <h2 class="sec__title" id="oceano-title" data-reveal>Antes do logo, <em>o oceano.</em></h2>
    </header>
    <ol class="est-oceano__linhas" role="list">
      ${LINHAS.map((l, i) => `<li class="est-oceano__linha"><span class="label">${two(i + 1)}</span><p>${l}</p></li>`).join('\n      ')}
    </ol>
    <p class="label est-oceano__pe" data-reveal>Leia em voz alta antes de apresentar o logo</p>
  </div>
</section>`,
  init({ root, gsap, reduce }) {
    const linhas = root.querySelectorAll('.est-oceano__linha');
    if (reduce) return;
    // cada frase acende quando cruza o meio da tela; as anteriores ficam acesas
    linhas.forEach((li) => {
      gsap.fromTo(li, { opacity: 0.14, x: -24 }, {
        opacity: 1, x: 0, ease: 'none',
        scrollTrigger: { trigger: li, start: 'top 86%', end: 'top 56%', scrub: 0.8 },
      });
      gsap.fromTo(li, { '--fio': 0 }, { '--fio': 1, ease: 'none', scrollTrigger: { trigger: li, start: 'top 86%', end: 'top 50%', scrub: 0.8 } });
    });
    const img = root.querySelector('.est-luz img');
    gsap.fromTo(img, { yPercent: -8, scale: 1.12 }, { yPercent: 8, scale: 1.12, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } });
  },
};

/* ---------- Plataforma de marca ---------- */
const PILARES = [
  { k: 'Missão', t: 'Desenhar e operar estratégias de crescimento que unem mídia, dados e conversão em um só sistema.' },
  { k: 'Visão', t: 'Ser a referência em crescimento previsível para marcas que querem liderar, não disputar.' },
  { k: 'Propósito', t: 'Tirar marcas da guerra de preço com estratégia e dados.' },
];
const VALORES = ['Clareza', 'Precisão', 'Ambição', 'Parceria', 'Resultado'];

export const plataforma = {
  id: 'plataforma',
  html: `
<section class="sec" id="plataforma" data-theme="light" aria-labelledby="plataforma-title">
  <div class="sec__inner">
    <header class="sec__head sec__head--split">
      <p class="eyebrow" data-reveal>02 · Estratégia</p>
      <h2 class="sec__title" id="plataforma-title" data-reveal>Por que <em>existimos.</em></h2>
      <p class="sec__lead" data-reveal data-reveal-delay="0.1">A plataforma de marca é a régua de tudo o que vem depois: cada cor, cada palavra e cada peça respondem a ela.</p>
    </header>
    <ul class="est-pilares" role="list">
      ${PILARES.map((p, i) => `<li class="est-pilar"><span class="est-pilar__fio" aria-hidden="true"></span><p class="label">${two(i + 1)} · ${p.k}</p><p class="est-pilar__t">${p.t}</p></li>`).join('\n      ')}
    </ul>
    <div class="est-valores">
      <p class="label">Valores</p>
      <ul class="est-valores__lista" role="list">${VALORES.map((v, i) => `<li><span class="label">${two(i + 1)}</span><span class="est-valores__v">${v}</span></li>`).join('')}</ul>
    </div>
  </div>
</section>`,
  init({ root, gsap, reduce }) {
    if (reduce) return;
    // missão, visão e propósito entram um a um, presos à rolagem
    root.querySelectorAll('.est-pilar').forEach((li) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: li, start: 'top 88%', end: 'top 50%', scrub: 0.8 } });
      tl.fromTo(li.querySelector('.est-pilar__fio'), { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0)
        .fromTo(li.querySelector('.label'), { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, ease: 'power2.out' }, 0.1)
        .fromTo(li.querySelector('.est-pilar__t'), { autoAlpha: 0, y: 40, clipPath: 'inset(0 0 100% 0)' }, { autoAlpha: 1, y: 0, clipPath: 'inset(0 0 0% 0)', ease: 'power2.out' }, 0.2);
    });
    // cada valor sobe na sua vez
    const vals = root.querySelectorAll('.est-valores__lista li');
    gsap.timeline({ scrollTrigger: { trigger: root.querySelector('.est-valores'), start: 'top 85%', end: 'bottom 60%', scrub: 0.8 } })
      .fromTo(root.querySelector('.est-valores__lista'), { '--fio': 0 }, { '--fio': 1, ease: 'none', duration: 1 }, 0)
      .fromTo(root.querySelectorAll('.est-valores__v'), { yPercent: 110 }, { yPercent: 0, stagger: 0.18, ease: 'power3.out', duration: 0.6 }, 0.05)
      .fromTo(root.querySelectorAll('.est-valores__lista .label'), { autoAlpha: 0 }, { autoAlpha: 1, stagger: 0.18, duration: 0.4 }, 0.1);
    void vals;
  },
};

/* ---------- Conceito e método ---------- */
const ETAPAS = [
  { n: 'Diagnóstico', t: 'Leitura de mercado, concorrência e dados da conta.', d: 'Antes da mídia, o diagnóstico. Mapeamos onde a disputa está e onde ela não chegou.' },
  { n: 'Estratégia', t: 'Posicionamento, oferta e plano de mídia com metas.', d: 'Cada canal recebe uma função, uma meta e um número que prova se ela foi cumprida.' },
  { n: 'Mídia', t: 'Campanhas em ciclos curtos, criativo e teste contínuo.', d: 'Ciclos curtos para errar barato: o que não vende sai, o que vende recebe mais luz.' },
  { n: 'Escala', t: 'Investimento cresce onde o retorno já foi provado.', d: 'A verba sobe só onde o dado já mostrou retorno. Crescimento previsível, não aposta.' },
];

export const metodo = {
  id: 'metodo',
  html: `
<section class="sec est-metodo" id="metodo" data-theme="dark" aria-labelledby="metodo-title">
  <div class="sec__inner">
    <header class="sec__head sec__head--split">
      <p class="eyebrow" data-reveal>Conceito e método</p>
      <h2 class="sec__title" id="metodo-title" data-reveal>Mercado sem disputa não se encontra: <em>se cria.</em></h2>
      <p class="sec__lead" data-reveal data-reveal-delay="0.1">Oceano azul é o espaço que ainda não tem concorrência. A Blue não espera ele aparecer: abre o caminho em quatro movimentos.</p>
    </header>

    <ol class="est-regua" role="list">
      <span class="est-regua__linha" aria-hidden="true"><i></i></span>
      ${ETAPAS.map((e, i) => `<li class="est-regua__etapa${i === ETAPAS.length - 1 ? ' est-regua__etapa--fim' : ''}">
        <span class="est-regua__ponto" aria-hidden="true"></span>
        <p class="label">${two(i + 1)}</p>
        <p class="est-regua__nome">${e.n}</p>
        <p class="est-regua__t">${e.t}</p>
        <p class="est-regua__d">${e.d}</p>
      </li>`).join('')}
    </ol>

    <div class="est-mar">
      <div class="est-mar__lado est-mar__lado--vermelho">
        <p class="est-mar__nome">Oceano vermelho</p>
        <p class="label est-mar__palavras">Disputa · Preço · Ruído</p>
      </div>
      <span class="est-mar__seta" aria-hidden="true">→</span>
      <div class="est-mar__lado est-mar__lado--azul">
        <p class="est-mar__nome">Oceano azul</p>
        <p class="label est-mar__palavras">Valor · Dados · Espaço</p>
      </div>
    </div>
  </div>
</section>`,
  init({ root, gsap, reduce }) {
    if (reduce) return;
    const regua = root.querySelector('.est-regua');
    const etapas = [...root.querySelectorAll('.est-regua__etapa')];
    // a linha se enche de Céu com a rolagem e cada ponto acende quando ela passa
    const tl = gsap.timeline({ scrollTrigger: { trigger: regua, start: 'top 75%', end: 'bottom 45%', scrub: 1 } });
    const eixo = window.matchMedia('(max-width: 900px)').matches ? 'scaleY' : 'scaleX';
    tl.fromTo(regua.querySelector('.est-regua__linha i'), { [eixo]: 0 }, { [eixo]: 1, ease: 'none', duration: 1 }, 0);
    etapas.forEach((li, i) => {
      const t = i / (etapas.length - 1) * 0.92;
      tl.fromTo(li, { '--on': 0 }, { '--on': 1, duration: 0.08, ease: 'none' }, t)
        .fromTo(li.querySelectorAll('.est-regua__nome, .est-regua__t, .est-regua__d'), { autoAlpha: 0.15, y: 24 }, { autoAlpha: 1, y: 0, stagger: 0.03, duration: 0.18, ease: 'power2.out' }, t);
    });
    // a faixa do fim: o vermelho apaga, o azul acende
    const mar = root.querySelector('.est-mar');
    gsap.timeline({ scrollTrigger: { trigger: mar, start: 'top 85%', end: 'top 40%', scrub: 0.8 } })
      .fromTo(mar.querySelector('.est-mar__lado--vermelho'), { opacity: 1 }, { opacity: 0.45, ease: 'none' }, 0)
      .fromTo(mar.querySelector('.est-mar__seta'), { x: -30, opacity: 0 }, { x: 0, opacity: 1, ease: 'power2.out' }, 0)
      .fromTo(mar.querySelector('.est-mar__lado--azul'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', ease: 'power2.inOut' }, 0.1);
  },
};

/* ---------- Arquétipo ---------- */
const ARQ = [
  { papel: 'Principal', nome: 'Sábio', t: 'Conhece a profundidade. Fala com dado e não promete o que não pode medir.', cores: ['graf', 'indigo'], sinais: 'Abissal · Índigo · Inter · números em Plex Mono' },
  { papel: 'Apoio', nome: 'Explorador', t: 'Abre caminho. Convida a navegar e aproxima o cliente da jornada.', cores: ['jade', 'off'], sinais: 'Céu · Espuma · Schibsted nas campanhas · luz' },
];

export const arquetipo = {
  id: 'arquetipo',
  html: `
<section class="sec est-arq" id="arquetipo" data-theme="dark" aria-labelledby="arquetipo-title">
  <div class="est-luz est-luz--arq" aria-hidden="true"><img src="img/figma/luz-arquetipo.jpg" alt="" loading="lazy" decoding="async"></div>
  <div class="sec__inner">
    <header class="sec__head sec__head--split">
      <p class="eyebrow" data-reveal>Arquétipo</p>
      <h2 class="sec__title" id="arquetipo-title" data-reveal>O Sábio que <em>explora.</em></h2>
      <p class="sec__lead" data-reveal data-reveal-delay="0.1">Autoridade de quem conhece o fundo. Curiosidade de quem vai aonde ninguém foi.</p>
    </header>
    <ul class="est-duo" role="list" data-reveal="stagger">
      ${ARQ.map((a, i) => `<li class="est-duo__item">
        <p class="label">${a.papel}</p>
        <p class="est-duo__nome est-duo__nome--${i ? 'exp' : 'sab'}">${a.nome}</p>
        <p class="sec__text">${a.t}</p>
        <p class="est-duo__sinais est-duo__sinais--arq"><span class="est-duo__cores">${a.cores.map((c) => `<i style="--c:${HEX[c]}"></i>`).join('')}</span><span class="label">${a.sinais}</span></p>
      </li>`).join('\n      ')}
    </ul>
  </div>
</section>`,
  init({ root, gsap, reduce }) {
    if (reduce) return;
    const img = root.querySelector('.est-luz img');
    gsap.fromTo(img, { yPercent: -10, scale: 1.15, rotate: -4 }, { yPercent: 10, scale: 1.15, rotate: 4, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo(root.querySelectorAll('.est-duo__nome'), { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, stagger: 0.2, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: root.querySelector('.est-duo'), start: 'top 80%' } });
  },
};

/* ---------- Para quem falamos ---------- */
const PUBLICO = [
  { k: 'Grandes marcas · Referência', t: 'Não serão clientes, mas tomam a Blue como base. Precisam ver uma empresa que se comunica e se importa com o que fala, representa e é.', ver: 'O que enxergam', w: 'Profundidade · Rigor · Consistência' },
  { k: 'Clientes · Conexão', t: 'Sentem a Blue perto. Cor que acolhe, tipografia que conversa e dado que explica o caminho até o resultado.', ver: 'O que sentem', w: 'Clareza · Proximidade · Resultado' },
];

export const publico = {
  id: 'publico',
  html: `
<section class="sec" id="publico" data-theme="light" aria-labelledby="publico-title">
  <div class="sec__inner">
    <header class="sec__head sec__head--split">
      <p class="eyebrow" data-reveal>Para quem falamos</p>
      <h2 class="sec__title" id="publico-title" data-reveal>Duas leituras, <em>uma marca.</em></h2>
      <p class="sec__lead" data-reveal data-reveal-delay="0.1">O oceano amarra os dois: profundidade para quem observa, superfície para quem navega junto.</p>
    </header>
    <ul class="est-duo" role="list" data-reveal="stagger">
      ${PUBLICO.map((p) => `<li class="est-duo__item">
        <p class="label">${p.k}</p>
        <p class="est-col__big">${p.t}</p>
        <p class="est-duo__sinais"><span class="label">${p.ver}</span><span class="est-duo__w">${p.w}</span></p>
      </li>`).join('\n      ')}
    </ul>
  </div>
</section>`,
};

/* ---------- Tom de voz ---------- */
const PARES = [['Precisos', 'frios'], ['Confiantes', 'arrogantes'], ['Diretos', 'secos'], ['Ambiciosos', 'exagerados']];
const EXEMPLOS = [
  { k: 'Relatório', t: 'Seu CAC caiu 32% em 90 dias. Agora vamos escalar.' },
  { k: 'Proposta', t: 'Antes da mídia, o diagnóstico.' },
  { k: 'Anúncio', t: 'Menos leads. Mais vendas.' },
];
const VOZES = {
  comunicacao: 'Seu CAC subiu e você não sabe por quê? Separamos 3 sinais que aparecem antes. Salva esse post e confere com seu time.',
  autoridade: 'CAC −32% em 90 dias. Sem aumentar verba: cortamos o que não vendia e escalamos o que já provava retorno.',
};
const VOCAB = ['Diagnóstico', 'Estratégia', 'Dados', 'Mídia', 'Oceano azul', 'Conversão', 'Escala', 'Retenção', 'Previsibilidade'];

export const voz = {
  id: 'voz',
  html: `
<section class="sec" id="voz" data-theme="dark" aria-labelledby="voz-title">
  <div class="sec__inner">
    <header class="sec__head sec__head--split">
      <p class="eyebrow" data-reveal>Tom de voz</p>
      <h2 class="sec__title" id="voz-title" data-reveal>Com número, <em>sem jargão.</em></h2>
      <p class="sec__lead" data-reveal data-reveal-delay="0.1">Falamos como estrategistas: com número, sem jargão e sem promessa vazia.</p>
    </header>
    <ul class="est-pares" role="list" data-reveal="stagger">
      ${PARES.map(([s, n]) => `<li><span class="est-pares__sim">${s},</span> <span class="est-pares__nao">não ${n}.</span></li>`).join('')}
    </ul>
    <ul class="est-cols" role="list" data-reveal="stagger">
      ${EXEMPLOS.map((e) => `<li class="est-col"><p class="label">${e.k}</p><p class="est-col__big">“${e.t}”</p></li>`).join('\n      ')}
    </ul>
    <div class="est-vozes" data-reveal>
      <div class="est-vozes__topo">
        <p class="label">Mesmo assunto, duas vozes</p>
        <div class="est-vozes__troca" role="radiogroup" aria-label="Escolha a voz">
          <button type="button" role="radio" aria-checked="true" data-voz="comunicacao">Comunicação</button>
          <button type="button" role="radio" aria-checked="false" data-voz="autoridade">Autoridade</button>
        </div>
      </div>
      <p class="est-vozes__texto" aria-live="polite">${VOZES.comunicacao}</p>
    </div>
    <div class="est-vocab" data-reveal>
      <p class="label">Vocabulário</p>
      <ul role="list">${VOCAB.map((v) => `<li class="chip">${v}</li>`).join('')}</ul>
    </div>
  </div>
</section>`,
  init({ root, gsap, reduce }) {
    if (!reduce) root.querySelectorAll('.est-pares li').forEach((li) => {
      gsap.fromTo(li, { '--risco': 0 }, { '--risco': 1, ease: 'power2.inOut', scrollTrigger: { trigger: li, start: 'top 80%', end: 'top 55%', scrub: 0.8 } });
    });
    const texto = root.querySelector('.est-vozes__texto');
    const box = root.querySelector('.est-vozes');
    const botoes = [...root.querySelectorAll('[data-voz]')];
    botoes.forEach((b) => b.addEventListener('click', () => {
      if (b.getAttribute('aria-checked') === 'true') return;
      botoes.forEach((x) => x.setAttribute('aria-checked', String(x === b)));
      box.dataset.voz = b.dataset.voz;
      const troca = () => { texto.textContent = VOZES[b.dataset.voz]; };
      if (reduce) return troca();
      gsap.timeline()
        .to(texto, { autoAlpha: 0, y: -12, duration: 0.2, ease: 'power2.in' })
        .add(troca)
        .fromTo(texto, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power3.out' });
    }));
  },
};

/* ---------- Arquitetura de marca ---------- */
const NIVEIS = [
  { n: 'Marca-mãe', cor: 'Fundo e luz em vidro', filhos: ['Blue Ocean'], bg: HEX.ink },
  { n: 'Soluções', cor: 'Índigo com cáusticas Céu', filhos: ['Scale 360', 'MVP', 'Diagnóstico Comercial'], bg: HEX.indigo },
  { n: 'Cultura', cor: 'Céu e Espuma', filhos: ['Blue Experience', 'Blue Night', 'Blue People', 'Blue Tank'], bg: HEX.jade },
];

export const arquitetura = {
  id: 'arquitetura',
  html: `
<section class="sec" id="arquitetura" data-theme="light" aria-labelledby="arquitetura-title">
  <div class="sec__inner">
    <header class="sec__head sec__head--split">
      <p class="eyebrow" data-reveal>Arquitetura de marca</p>
      <h2 class="sec__title" id="arquitetura-title" data-reveal>Uma marca-mãe. <em>Várias marés.</em></h2>
      <p class="sec__lead" data-reveal data-reveal-delay="0.1">Branded house: o símbolo assina tudo, o nome muda, a cor indica o nível. A luz e a voz continuam as mesmas.</p>
    </header>
    <ol class="est-niveis" role="list" data-reveal="stagger">
      ${NIVEIS.map((v, i) => `<li class="est-niveis__nivel" style="--c:${v.bg}" tabindex="0">
        <div class="est-niveis__meta"><span class="label">${two(i + 1)}</span><p class="est-niveis__nome">${v.n}</p><p class="label est-niveis__cor"><i></i>${v.cor}</p></div>
        <ul class="est-niveis__filhos" role="list">${v.filhos.map((f) => `<li>${f}</li>`).join('')}</ul>
      </li>`).join('\n      ')}
    </ol>
  </div>
</section>`,
};
