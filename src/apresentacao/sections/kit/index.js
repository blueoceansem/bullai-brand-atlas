// Seção 08 · Kit da marca (tema jade, a única seção verde do site).
// A apresentação vira ferramenta: o kit inteiro num clique e, logo abaixo, cada peça
// com download em SVG e PNG e cópia do SVG, pronta para colar no editor.
// Nomes, cores, caminhos e tamanhos vêm de lib/kit.js e lib/brand.js: nada é redigitado.
import './kit.css';
import { lockupSVG, symbolSVG, iconSVG, ICON } from '../../logo.js';
import { HEX, COLORS, FONT } from '../../lib/brand.js';
import { KIT_ZIP, KIT_GROUPS, KIT_EXTRAS, CSS_VARS } from '../../lib/kit.js';
import { $, $$, formatBytes } from '../../lib/ui.js';

/* ---------- Ícones de interface (SVG em linha) ----------
   Desenhados na grade em que aparecem, para o traço sair com a espessura declarada:
   1,5 px nos de 16 px e 2 px no do botão principal (24 px). */
const glifo = (cls, d) => `<svg class="${cls}" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
const GLIFO_BAIXAR = glifo('kit__glifo', '<path d="M8 2.5v7.75M4.75 7.25 8 10.5l3.25-3.25M3 13.5h10"/>');
const GLIFO_FORA = glifo('kit__glifo kit__glifo--fora', '<path d="M4.5 11.5l7-7M6 4.5h5.5V10"/>');
// Copiar e "feito" ocupam o mesmo lugar: o botão troca um pelo outro quando a cópia dá certo.
const GLIFOS_COPIAR = `<span class="kit__troca" aria-hidden="true">${
  glifo('kit__glifo kit__glifo--copiar', '<rect x="5.75" y="5.75" width="7.5" height="7.5" rx="1.75"/><path d="M10.25 5.75V4.5A1.75 1.75 0 0 0 8.5 2.75h-4A1.75 1.75 0 0 0 2.75 4.5v4a1.75 1.75 0 0 0 1.75 1.75h1.25"/>')
}${
  glifo('kit__glifo kit__glifo--feito', '<path d="M3.25 8.5l3 3 6.5-7"/>')
}</span>`;
// Botão principal: a seta fica num recorte próprio para "cair" na bandeja sem passar por cima dela.
const ICONE_KIT = `<svg class="kit__baixar-icone" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
            <defs><clipPath id="kit-recorte-seta"><rect width="24" height="17.5"/></clipPath></defs>
            <g clip-path="url(#kit-recorte-seta)"><path class="kit__baixar-seta" d="M12 4v11.5M7 10.5l5 5 5-5"/></g>
            <path d="M5 20h14"/>
          </svg>`;

/* ---------- Peças ---------- */

// Desenha uma peça com as cores do item. É a mesma chamada que gerou os arquivos do kit
// (tools/make-kit.mjs): com `standalone`, o resultado é o próprio conteúdo do .svg.
function desenhar(kind, item, opcoes = {}) {
  if (kind === 'lockup') return lockupSVG({ symbol: HEX[item.symbol], word: HEX[item.word], ...opcoes });
  if (kind === 'symbol') return symbolSVG({ fill: HEX[item.fill], ...opcoes });
  return iconSVG({ bg: HEX[item.bg], fg: HEX[item.fg], ...opcoes });
}
// <title> de cada arquivo, igual ao que o gerador do kit escreve.
const TITULO_DO_ARQUIVO = {
  lockup: (item) => `Bullai · ${item.name}`,
  symbol: (item) => `Bullai · símbolo ${item.name.toLowerCase()}`,
  icon: (item) => `Bullai · ícone ${item.name.toLowerCase()}`,
};
const arquivoSVG = (kind, item) => desenhar(kind, item, { standalone: true, label: TITULO_DO_ARQUIVO[kind](item) });

// Fundo da prévia. No logotipo e no símbolo, `bg` é o fundo indicado para a versão.
// No ícone, `bg` é a cor do próprio quadrado: sobre ela a forma sumiria. Por isso os
// quatro ícones aparecem sobre o preto suave, como na seção 03.
const fundoDaPrevia = (kind, item) => (kind === 'icon' ? 'ink' : item.bg);

/* ---------- HTML ---------- */

function cartaoHTML(grupo, item) {
  const peca = `${grupo.title.toLowerCase()} ${item.name}`; // "logotipo Principal": dá contexto aos rótulos
  const fundo = fundoDaPrevia(grupo.kind, item);
  // O ícone preto suave sobre o preto suave ganha um fio em volta, só para a forma aparecer.
  const contorno = grupo.kind === 'icon' && item.bg === fundo ? ' data-contorno' : '';
  return `
        <li class="kit__card">
          <div class="kit__previa" data-fundo="${fundo}"${contorno} style="--kit-fundo:${HEX[fundo]}">${desenhar(grupo.kind, item, { cls: 'kit__arte' })}</div>
          <div class="kit__texto">
            <h4 class="kit__nome">${item.name}</h4>
            <p class="kit__nota">${item.note}</p>
          </div>
          <div class="kit__acoes">
            <a class="btn btn--ghost btn--s kit__acao" href="${item.svg}" download aria-label="Baixar SVG, ${formatBytes(item.svgBytes)}, ${peca}">SVG</a>
            <a class="btn btn--ghost btn--s kit__acao" href="${item.png}" download aria-label="Baixar PNG, ${formatBytes(item.pngBytes)}, ${peca}">PNG</a>
            <button class="btn btn--ghost btn--s kit__acao kit__copiar" type="button" data-copiar="${grupo.id}/${item.id}" aria-label="Copiar SVG, ${peca}">${GLIFOS_COPIAR}Copiar SVG</button>
          </div>
        </li>`;
}

const gruposHTML = KIT_GROUPS.map((grupo) => `
    <div class="kit__grupo kit__grade">
      <span class="kit__fio" aria-hidden="true"></span>
      <div class="kit__rotulo">
        <h3 class="sec__title sec__title--s kit__grupo-titulo" id="kit-grupo-${grupo.id}">${grupo.title}</h3>
        <p class="label kit__conta">${grupo.items.length} versões</p>
      </div>
      <ul class="kit__lista kit__lista--${grupo.kind}" role="list" aria-labelledby="kit-grupo-${grupo.id}">${grupo.items.map((item) => cartaoHTML(grupo, item)).join('')}
      </ul>
    </div>`).join('');

// Extras: cada um é uma ficha (nome, detalhe e o que acontece ao clicar).
const ficha = ({ nome, info, selo }) => `<span class="kit__ficha-texto"><span class="kit__ficha-nome">${nome}</span>${info}</span><span class="kit__ficha-selo">${selo}</span>`;
const arquivosHTML = KIT_EXTRAS.map((extra) => `
        <li class="kit__ficha-item">
          <a class="kit__ficha" href="${extra.href}" download aria-label="Baixar ${extra.name}, ${extra.file}, ${formatBytes(extra.bytes)}">${ficha({
            nome: extra.name,
            info: `<span class="kit__ficha-info">${extra.file} · ${formatBytes(extra.bytes)}</span>`,
            selo: GLIFO_BAIXAR,
          })}</a>
        </li>`).join('');
// As quatro cores que as variáveis CSS carregam, como amostras.
const amostrasHTML = `<span class="kit__ficha-info kit__amostras" aria-hidden="true">${COLORS.map((cor) => `<i style="background:${cor.hex}"></i>`).join('')}</span>`;

export default {
  id: 'kit',
  html: `
<section class="sec kit" id="kit" data-theme="jade" aria-labelledby="kit-title" style="--kit-raio-icone:${((ICON.radius / ICON.size) * 100).toFixed(2)}%">
  <div class="sec__inner">

    <header class="sec__head kit__head kit__grade">
      <p class="eyebrow kit__eyebrow" data-reveal>08 · Kit da marca</p>
      <h2 class="sec__title kit__titulo" id="kit-title" data-reveal>Leve a marca com você.</h2>
      <div class="kit__chamada">
        <p class="sec__lead" data-reveal data-reveal-delay="0.08">Logos, símbolo, ícones e cores prontos para usar, em SVG e PNG.</p>
        <div class="kit__principal" data-reveal data-reveal-delay="0.16">
          <a class="btn btn--ink kit__baixar" href="${KIT_ZIP.href}" download aria-describedby="kit-zip">Baixar kit completo<span class="kit__baixar-selo">${ICONE_KIT}</span></a>
          <p class="kit__zip" id="kit-zip">.zip · ${formatBytes(KIT_ZIP.bytes)} · ${KIT_ZIP.files} arquivos</p>
        </div>
      </div>
    </header>
${gruposHTML}

    <div class="kit__grupo kit__grupo--extras kit__grade">
      <span class="kit__fio" aria-hidden="true"></span>
      <div class="kit__rotulo">
        <h3 class="sec__title sec__title--s kit__grupo-titulo" id="kit-grupo-extras">Extras</h3>
      </div>
      <ul class="kit__fichas" role="list" aria-labelledby="kit-grupo-extras">${arquivosHTML}
        <li class="kit__ficha-item kit__ficha-item--larga">
          <button class="kit__ficha kit__copiar-css" type="button">${ficha({ nome: 'Copiar variáveis CSS', info: amostrasHTML, selo: GLIFOS_COPIAR })}</button>
        </li>
        <li class="kit__ficha-item kit__ficha-item--larga">
          <a class="kit__ficha" href="${FONT.url}" target="_blank" rel="noopener" aria-label="Fonte ${FONT.family} no Google Fonts (abre em nova aba)">${ficha({
            nome: `Fonte ${FONT.family} no Google Fonts`,
            info: `<span class="kit__ficha-info">${new URL(FONT.url).hostname}</span>`,
            selo: GLIFO_FORA,
          })}</a>
        </li>
      </ul>
    </div>

  </div>
</section>`,

  init({ root, gsap, ScrollTrigger, reduce, toast, copyText, copyWithToast }) {
    /* ---------- Copiar SVG ---------- */
    const itens = new Map(); // "grupo/item" -> { kind, item }
    for (const grupo of KIT_GROUPS) {
      for (const item of grupo.items) itens.set(`${grupo.id}/${item.id}`, { kind: grupo.kind, item });
    }

    // O conteúdo dos .svg é buscado antes do clique e fica guardado. Motivo: o Safari só
    // deixa escrever na área de transferência dentro do próprio gesto; esperar o fetch
    // depois do clique faria a cópia falhar. Sem o arquivo em mãos (site aberto direto
    // do arquivo, rede fora, busca ainda em curso), o clique gera o mesmo SVG com logo.js.
    const arquivos = new Map(); // caminho -> texto do .svg
    const buscarArquivos = () => {
      if (location.protocol === 'file:') return; // fetch não lê file://
      for (const { item } of itens.values()) {
        fetch(item.svg)
          .then((res) => (res.ok ? res.text() : Promise.reject(new Error(`HTTP ${res.status}`))))
          .then((texto) => arquivos.set(item.svg, texto))
          .catch(() => {}); // fica sem o arquivo: o clique gera o SVG
      }
    };
    if ('IntersectionObserver' in window) {
      // começa a buscar uma tela antes de a seção aparecer
      const vigia = new IntersectionObserver((entradas) => {
        if (!entradas.some((entrada) => entrada.isIntersecting)) return;
        vigia.disconnect();
        buscarArquivos();
      }, { rootMargin: '100% 0px' });
      vigia.observe(root);
    } else {
      buscarArquivos();
    }

    // O botão mostra o "feito" pelo mesmo tempo que o aviso fica na tela.
    const relogios = new WeakMap();
    const confirmar = (botao) => {
      botao.classList.add('is-feito');
      clearTimeout(relogios.get(botao));
      relogios.set(botao, setTimeout(() => botao.classList.remove('is-feito'), 1800));
    };

    root.addEventListener('click', async (evento) => {
      const copiarSVG = evento.target.closest('.kit__copiar');
      if (copiarSVG) {
        const { kind, item } = itens.get(copiarSVG.dataset.copiar);
        const ok = await copyWithToast(arquivos.get(item.svg) ?? arquivoSVG(kind, item), 'SVG'); // "SVG copiado"
        if (ok) confirmar(copiarSVG);
        return;
      }
      const copiarCSS = evento.target.closest('.kit__copiar-css');
      if (copiarCSS) {
        // copyWithToast escreve "… copiado"; aqui o aviso vai no plural.
        const ok = await copyText(CSS_VARS);
        toast(ok ? 'Variáveis CSS copiadas' : 'Não foi possível copiar');
        if (ok) confirmar(copiarCSS);
      }
    });

    /* ---------- Site aberto direto do arquivo ----------
       Em file://, o navegador ignora `download` nos tipos que sabe exibir (SVG, PNG,
       CSS, JSON, TXT) e trocaria a apresentação pelo arquivo. Nesse caso os links
       abrem em outra aba. O .zip do botão principal baixa normalmente. */
    if (location.protocol === 'file:') {
      for (const link of $$('a[download]:not(.kit__baixar)', root)) {
        link.target = '_blank';
        link.rel = 'noopener';
      }
    }

    if (reduce) return;

    /* ---------- Botão principal: a seta cai na bandeja ---------- */
    const baixar = $('.kit__baixar', root);
    const seta = $('.kit__baixar-seta', root);
    const cair = gsap.timeline({ paused: true })
      .to(seta, { y: 15, duration: 0.26, ease: 'power2.in' })
      .set(seta, { y: -15 })
      .to(seta, { y: 0, duration: 0.6, ease: 'expo.out' });
    const tocar = () => { if (!cair.isActive()) cair.restart(); };
    baixar.addEventListener('pointerenter', tocar);
    baixar.addEventListener('click', tocar);

    /* ---------- Entradas, de cima para baixo ----------
       Em cada grupo o fio se desenha, o título sobe e as peças entram em cascata.
       As peças entram em lotes: as que cruzam a linha juntas (a mesma fileira)
       formam a cascata; no celular, em coluna, cada uma entra na sua vez. */
    for (const grupo of $$('.kit__grupo', root)) {
      const fio = $('.kit__fio', grupo);
      const rotulo = $('.kit__rotulo', grupo);
      const pecas = $$('.kit__card, .kit__ficha-item', grupo);
      gsap.set(fio, { scaleX: 0 });
      gsap.set(rotulo, { autoAlpha: 0, y: 28 });
      gsap.set(pecas, { autoAlpha: 0, y: 32 });
      ScrollTrigger.create({
        trigger: grupo,
        start: 'top 86%',
        once: true,
        onEnter: () => {
          gsap.to(fio, { scaleX: 1, duration: 1.2, ease: 'expo.out' });
          gsap.to(rotulo, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.06 });
        },
      });
      ScrollTrigger.batch(pecas, {
        start: 'top 90%',
        once: true,
        onEnter: (lote) => gsap.to(lote, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.07, overwrite: true }),
      });
    }
  },
};
