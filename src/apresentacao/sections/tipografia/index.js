// Seção 05 · Tipografia (tema claro). Contrato em src/sections/README.md.
//
// A assinatura é o "campo de provas": uma amostra editável cujo peso segue um
// controle contínuo de 200 a 800. Tudo que mostra o peso (o "Aa" da abertura, a amostra,
// o número, o nome, os botões e o polegar) é desenhado por uma única função a partir
// de um único valor.
import './tipografia.css';
import { FONT, WEIGHTS, HIERARCHY } from '../../lib/brand.js';
import { clamp } from '../../lib/ui.js';

const AMOSTRA_INICIAL = HIERARCHY.find((n) => n.id === 'display').sample;
const AMOSTRA_LIMITE = 40;   // caracteres: cabe em uma linha no desktop sem a letra ficar miúda
const PESO_DE_REPOUSO = 700; // onde a viagem de entrada assenta
const PESO_DOS_GLIFOS = WEIGHTS.find((w) => w.value === 500);
const DICA = 'Edite o texto e ajuste o peso';
const DICA_NO_LIMITE = `Limite de ${AMOSTRA_LIMITE} caracteres`;

// Tamanho mínimo de cada nível na tela (o máximo é o do manual, na referência de 1920 px).
const PISO_DO_NIVEL = { display: 38, titulo: 26, subtitulo: 20, texto: 16, rotulo: 12 };
const LARGURA_DE_REFERENCIA = 1920;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const ICONE_SETA_FORA = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 11.5l7-7M6 4.5h5.5V10"/></svg>';
const ICONE_CURSOR_DE_TEXTO = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5.5 2.5h5M8 2.5v11M5.5 13.5h5"/></svg>';

const botaoDePeso = (w, i) => `
        <button class="tipografia__peso" type="button" data-peso="${w.value}" aria-pressed="false" style="--i:${i};font-weight:${w.value}">${esc(w.name)} ${w.value}</button>`;

function nivel(n) {
  const vw = ((n.size / LARGURA_DE_REFERENCIA) * 100).toFixed(3);
  const estilo = [
    `--fs:clamp(${PISO_DO_NIVEL[n.id]}px, ${vw}vw, ${n.size}px)`,
    `--lh:${(n.line / n.size).toFixed(4)}`,
    `--ls:${n.tracking}em`,
    `--fw:${n.weight}`,
  ].concat(n.mono ? ['font-family:var(--mono)', 'font-style:italic', 'text-transform:uppercase'] : []).join(';');
  return `
      <li class="tipografia__linha tipografia__grade" data-reveal>
        <div class="tipografia__linha-info">
          <p class="label tipografia__linha-nome">${esc(n.name)}</p>
          <p class="tipografia__spec">${esc(n.spec)}</p>
        </div>
        <p class="tipografia__nivel tipografia__nivel--${n.id}" style="${estilo}">${esc(n.sample)}</p>
      </li>`;
}

const html = `
<section class="sec" id="tipografia" data-theme="light" aria-labelledby="tipografia-title">
  <div class="sec__inner">

    <div class="tipografia__abertura tipografia__grade">
      <p class="tipografia__aa" aria-hidden="true"><span>A</span><span class="tipografia__aa-jade">a</span></p>
      <div class="tipografia__intro" data-reveal="stagger">
        <p class="eyebrow">05 · Tipografia</p>
        <h2 class="sec__title" id="tipografia-title">${esc(FONT.family)}</h2>
        <p class="sec__lead tipografia__lead">Três fontes, um sistema. Inter é a voz principal: títulos, textos e interface. Precisa, neutra e legível em qualquer tamanho, gratuita no Google Fonts.</p>
        <p class="tipografia__acao"><a class="btn btn--ghost" href="${esc(FONT.url)}" target="_blank" rel="noopener">Abrir no Google Fonts ${ICONE_SETA_FORA}<span class="sr-only"> (abre em nova aba)</span></a></p>
      </div>
    </div>


    <ul class="tipografia__familias" role="list" data-reveal="stagger">
      <li class="tipografia__familia">
        <p class="label">Principal</p>
        <p class="tipografia__familia-nome" style="font-family:'Inter Variable',sans-serif;font-weight:600">Inter</p>
        <p class="sec__text">Títulos, textos e interface.</p>
      </li>
      <li class="tipografia__familia">
        <p class="label">Secundária</p>
        <p class="tipografia__familia-nome" style="font-family:var(--disp);font-weight:700">Schibsted Grotesk</p>
        <p class="sec__text">Títulos de campanha, capas, eventos e números grandes.</p>
      </li>
      <li class="tipografia__familia">
        <p class="label">Apoio</p>
        <p class="tipografia__familia-nome" style="font-family:var(--mono);font-style:italic;font-weight:500;letter-spacing:0">IBM Plex Mono</p>
        <p class="sec__text">Rótulos, legendas, números e dados técnicos. Nunca em texto corrido.</p>
      </li>
    </ul>

    <div class="tipografia__provas card" data-reveal>
      <div class="tipografia__provas-topo">
        <h3 class="label tipografia__provas-titulo">Campo de provas</h3>
        <p class="tipografia__dica" id="tipografia-dica">${ICONE_CURSOR_DE_TEXTO}<span aria-live="polite">${DICA}</span></p>
      </div>

      <div class="tipografia__amostra-caixa">
        <div class="tipografia__amostra-campo">
          <textarea class="tipografia__amostra" rows="1" maxlength="${AMOSTRA_LIMITE}" aria-label="Texto de amostra" aria-describedby="tipografia-dica" placeholder="Escreva aqui" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" enterkeyhint="done">${esc(AMOSTRA_INICIAL)}</textarea>
          <div class="tipografia__amostra-eco" aria-hidden="true"><span></span><i class="tipografia__cursor"></i></div>
        </div>
        <div class="tipografia__amostra-medida" aria-hidden="true"></div>
        <div class="tipografia__amostra-sonda" aria-hidden="true"><span></span></div>
      </div>

      <div class="tipografia__console">
        <div class="tipografia__leitura">
          <label class="label" for="tipografia-peso">Peso</label>
          <p class="tipografia__leitura-linha" aria-hidden="true"><span class="tipografia__valor">${PESO_DE_REPOUSO}</span><span class="tipografia__nome"></span></p>
        </div>
        <div class="tipografia__controle">
          <input class="tipografia__faixa" id="tipografia-peso" type="range" min="${FONT.min}" max="${FONT.max}" step="1" value="${PESO_DE_REPOUSO}">
          <div class="tipografia__pesos" role="group" aria-label="Pesos da ${esc(FONT.family)}">${WEIGHTS.map(botaoDePeso).join('')}
          </div>
        </div>
      </div>
    </div>

    <div class="tipografia__bloco">
      <header class="tipografia__bloco-topo tipografia__grade" data-reveal>
        <p class="label tipografia__bloco-rotulo">Hierarquia</p>
        <h3 class="sec__title sec__title--s tipografia__bloco-titulo">Cinco níveis resolvem quase tudo</h3>
        <p class="sec__text tipografia__bloco-texto">Títulos com peso e espaçamento justo, textos com respiro e linhas de até 70&nbsp;caracteres.</p>
      </header>
      <ul class="tipografia__linhas">${HIERARCHY.map(nivel).join('')}
      </ul>
    </div>

    <div class="tipografia__bloco tipografia__glifos-bloco tipografia__grade" data-reveal>
      <div class="tipografia__linha-info">
        <h3 class="label tipografia__linha-nome">Caracteres</h3>
        <p class="tipografia__spec">${esc(PESO_DOS_GLIFOS.name)} · ${PESO_DOS_GLIFOS.value}</p>
      </div>
      <div class="tipografia__glifos" role="img" aria-label="Alfabeto maiúsculo e minúsculo, algarismos e sinais da ${esc(FONT.family)}" style="font-weight:${PESO_DOS_GLIFOS.value}">
        <p><span>ABCDEFGHIJKLM</span><wbr><span>NOPQRSTUVWXYZ</span></p>
        <p><span>abcdefghijklm</span><wbr><span>nopqrstuvwxyz</span></p>
        <p><span>0123456789</span> <span>(!?@#$%&amp;*)</span></p>
      </div>
    </div>

  </div>
</section>`;

export default {
  id: 'tipografia',
  html,
  init({ root, gsap, ScrollTrigger, reduce }) {
    const $ = (sel) => root.querySelector(sel);
    const provas = $('.tipografia__provas');
    const caixa = $('.tipografia__amostra-caixa');
    const campo = $('.tipografia__amostra');
    const medida = $('.tipografia__amostra-medida');
    const sonda = $('.tipografia__amostra-sonda span');
    const eco = $('.tipografia__amostra-eco span');
    const dica = $('.tipografia__dica span');
    const faixa = $('.tipografia__faixa');
    const valorEl = $('.tipografia__valor');
    const nomeEl = $('.tipografia__nome');
    const controle = $('.tipografia__controle');
    const botoes = [...root.querySelectorAll('.tipografia__peso')];
    const aa = $('.tipografia__aa');

    /* ---------- Peso: um valor, um desenho ---------- */
    const estado = { peso: reduce ? PESO_DE_REPOUSO : FONT.min };
    // Qual botão fica marcado. undefined: o peso nomeado mais próximo (parado, arrastando, teclado).
    // Enquanto o controle anda sozinho, a marca não pisca de botão em botão:
    // fica no destino (clique num peso) ou em nenhum (entradas, null).
    let marcacao;
    let inteiroDesenhado = null;
    let nomeadoDesenhado = null;
    let marcadoDesenhado;

    // Peso nomeado mais próximo (no empate, o mais pesado).
    const maisProximo = (v) => WEIGHTS.reduce((a, b) => (Math.abs(b.value - v) <= Math.abs(a.value - v) ? b : a));

    function desenhar() {
      // O "Aa" da abertura, a amostra e o número leem esta mesma variável: nunca divergem.
      // Ela leva o valor contínuo (a transição fica lisa); o resto, o inteiro.
      root.style.setProperty('--tipografia-peso', estado.peso.toFixed(1));
      const inteiro = Math.round(estado.peso);
      const nomeado = maisProximo(inteiro);
      if (inteiro !== inteiroDesenhado) {
        inteiroDesenhado = inteiro;
        faixa.value = String(inteiro);
        faixa.style.setProperty('--tipografia-fracao', ((inteiro - FONT.min) / (FONT.max - FONT.min)).toFixed(4));
        faixa.setAttribute('aria-valuetext', `${inteiro}, ${nomeado.name}`);
        valorEl.textContent = String(inteiro);
      }
      if (nomeado !== nomeadoDesenhado) {
        nomeadoDesenhado = nomeado;
        nomeEl.textContent = nomeado.name;
        nomeEl.style.fontWeight = String(nomeado.value);
      }
      const marcado = marcacao === undefined ? nomeado.value : marcacao;
      if (marcado !== marcadoDesenhado) {
        marcadoDesenhado = marcado;
        for (const b of botoes) b.setAttribute('aria-pressed', String(Number(b.dataset.peso) === marcado));
      }
    }

    // Só um movimento leva o peso por vez: quem chega para o anterior.
    let movimento = null;
    let escolheu = false; // o visitante já mexeu no peso: as entradas automáticas não tocam mais
    function parar() {
      movimento?.kill();
      movimento = null;
      marcacao = undefined;
    }
    const assentar = () => { movimento = null; marcacao = undefined; desenhar(); };

    // Escolha direta do visitante (arrastar, teclado): sem animação.
    function definir(valor) {
      escolheu = true;
      parar();
      estado.peso = clamp(valor, FONT.min, FONT.max);
      desenhar();
    }

    // Clique num peso nomeado: o botão marca na hora e o controle vai até lá.
    function irPara(valor) {
      if (reduce) { definir(valor); return; }
      escolheu = true;
      parar();
      marcacao = valor;
      desenhar();
      movimento = gsap.to(estado, { peso: valor, duration: 0.7, ease: 'power3.out', onUpdate: desenhar, onComplete: assentar });
    }

    faixa.addEventListener('input', () => definir(Number(faixa.value)));
    // Atalhos além das setas (que andam de 1 em 1): Shift + seta anda 10;
    // PageUp e PageDown saltam para o peso nomeado vizinho.
    faixa.addEventListener('keydown', (e) => {
      const atual = Math.round(estado.peso);
      const sobe = e.key === 'ArrowRight' || e.key === 'ArrowUp';
      const desce = e.key === 'ArrowLeft' || e.key === 'ArrowDown';
      let alvo = null;
      if (e.key === 'PageUp') alvo = (WEIGHTS.find((w) => w.value > atual) ?? WEIGHTS[WEIGHTS.length - 1]).value;
      else if (e.key === 'PageDown') alvo = ([...WEIGHTS].reverse().find((w) => w.value < atual) ?? WEIGHTS[0]).value;
      else if (e.shiftKey && sobe) alvo = atual + 10;
      else if (e.shiftKey && desce) alvo = atual - 10;
      if (alvo === null) return;
      e.preventDefault();
      definir(alvo);
    });
    for (const b of botoes) b.addEventListener('click', () => irPara(Number(b.dataset.peso)));

    /* ---------- Amostra editável: uma linha lógica que nunca estoura a caixa ----------
       O CSS reserva a altura da frase no corpo máximo (uma linha; duas no celular). Quando o
       texto cresce, a letra encolhe para caber nessas linhas; quando quebrar em mais uma
       linha rende uma letra bem maior, ele quebra, ainda dentro da altura reservada. Assim
       nada abaixo se move enquanto se digita.
       A medida é feita num espelho invisível, nos dois extremos do eixo (o 800 é o mais largo
       em quase tudo, mas "+", "%" e "4" são mais largos no 200): a letra não muda de tamanho
       nem a caixa de altura enquanto o peso varia. */
    const GANHO_PARA_QUEBRAR = 1.15; // só passa das linhas reservadas se a letra crescer 15%
    const emUmaLinha = (t) => t.replace(/\s*[\r\n]+\s*/g, ' ');
    let larguraDaCaixa = 0;
    let larguraDoTexto = 0;

    // Altura do texto no espelho com o corpo `px`: a maior entre os dois extremos do eixo.
    function alturaDoEspelho(px) {
      medida.style.fontSize = `${px}px`;
      let altura = 0;
      for (const peso of [FONT.max, FONT.min]) {
        medida.style.fontWeight = peso;
        altura = Math.max(altura, medida.getBoundingClientRect().height);
      }
      return altura;
    }

    function ajustarAmostra() {
      const texto = emUmaLinha(campo.value);
      eco.textContent = texto.trimEnd(); // o cursor em repouso fica logo depois da última letra
      medida.textContent = texto || campo.placeholder;
      sonda.textContent = medida.textContent;
      medida.style.fontSize = ''; // volta ao teto definido no CSS
      const doEspelho = getComputedStyle(medida);
      const teto = parseFloat(doEspelho.fontSize);
      const respiro = (parseFloat(doEspelho.paddingTop) + parseFloat(doEspelho.paddingBottom)) / teto; // em em
      const daCaixa = getComputedStyle(caixa);
      const piso = Math.min(teto, parseFloat(daCaixa.getPropertyValue('--tipografia-amostra-piso')) || teto);
      const linhas = Number(daCaixa.getPropertyValue('--tipografia-amostra-linhas')) || 1;
      const reserva = parseFloat(daCaixa.minHeight);
      const FOLGA = 0.5; // px, para o arredondamento
      // o maior corpo entre o piso e o teto que passa no teste (null: nem o piso passa)
      const maiorCorpo = (cabe) => {
        if (cabe(teto)) return teto;
        if (!cabe(piso)) return null;
        let menor = piso;
        let maior = teto;
        for (let i = 0; i < 9; i++) {
          const meio = (menor + maior) / 2;
          if (cabe(meio)) menor = meio; else maior = meio;
        }
        return Math.floor(menor * 2) / 2;
      };
      const nasLinhas = maiorCorpo((px) => alturaDoEspelho(px) <= (linhas + respiro) * px + FOLGA);
      const naReserva = nasLinhas === teto ? teto : maiorCorpo((px) => alturaDoEspelho(px) <= reserva + FOLGA);
      // abaixo do piso a letra não encolhe mais: aí, sim, a caixa cresce
      const px = nasLinhas !== null && nasLinhas * GANHO_PARA_QUEBRAR >= (naReserva ?? 0) ? nasLinhas : (naReserva ?? piso);
      caixa.style.setProperty('--tipografia-amostra', `${px}px`);
      campo.style.height = `${alturaDoEspelho(px)}px`;
      larguraDaCaixa = caixa.clientWidth;
      larguraDoTexto = sonda.offsetWidth;
    }
    // O campo corta o que sobra em vez de rolar por dentro: se uma fonte do sistema tiver a
    // linha mais alta que a da Inter, a primeira linha não sai do lugar.
    campo.addEventListener('scroll', () => { campo.scrollTop = 0; campo.scrollLeft = 0; });

    // No limite, a dica diz por que o campo parou de aceitar letras.
    function atualizarDica() {
      const noLimite = document.activeElement === campo && campo.value.length >= AMOSTRA_LIMITE;
      const texto = noLimite ? DICA_NO_LIMITE : DICA;
      if (dica.textContent !== texto) dica.textContent = texto;
    }
    const aoEditar = () => { ajustarAmostra(); atualizarDica(); };

    // Quebra de linha (colar, ditar, arrastar um texto) vira espaço ANTES de entrar no campo.
    // Trocar o valor depois, no meio de uma inserção em etapas, faz o WebKit perder o resto do texto.
    function inserir(texto) {
      const inicio = campo.selectionStart;
      const fim = campo.selectionEnd;
      // sem espaço abrindo o campo nem espaço dobrado com o que já está lá
      const antes = campo.value[inicio - 1];
      const depois = campo.value[fim];
      if (texto.startsWith(' ') && (antes === undefined || /\s/.test(antes))) texto = texto.slice(1);
      if (texto.endsWith(' ') && depois !== undefined && /\s/.test(depois)) texto = texto.slice(0, -1);
      if (!texto) return;
      // execCommand entra no histórico de desfazer e respeita o limite do campo
      if (document.activeElement === campo && document.execCommand('insertText', false, texto)) return;
      const livre = AMOSTRA_LIMITE - campo.value.length + (fim - inicio);
      campo.setRangeText(texto.slice(0, Math.max(0, livre)), inicio, fim, 'end');
      aoEditar();
    }
    campo.addEventListener('beforeinput', (e) => {
      const quebra = e.inputType === 'insertLineBreak' || e.inputType === 'insertParagraph';
      const texto = quebra ? '\n' : (e.data ?? e.dataTransfer?.getData('text/plain') ?? '');
      if (!e.cancelable || !/[\r\n]/.test(texto)) return;
      e.preventDefault();
      inserir(emUmaLinha(texto));
    });
    // Rede de segurança para o que não se pode barrar antes (texto em composição): a quebra
    // sai logo depois, fora do evento, e o cursor fica onde estava.
    let faxina = 0;
    function tirarQuebras() {
      if (!/[\r\n]/.test(campo.value)) return;
      const cursor = emUmaLinha(campo.value.slice(0, campo.selectionStart)).length;
      campo.value = emUmaLinha(campo.value);
      campo.setSelectionRange(cursor, cursor);
      aoEditar();
    }
    campo.addEventListener('input', (e) => {
      if (!e.isComposing && /[\r\n]/.test(campo.value)) { clearTimeout(faxina); faxina = setTimeout(tirarQuebras); }
      aoEditar();
    });
    campo.addEventListener('compositionend', () => { clearTimeout(faxina); faxina = setTimeout(tirarQuebras); });
    campo.addEventListener('keydown', (e) => {
      if (e.isComposing) return; // o Enter que confirma uma composição não fecha o campo
      if (e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); campo.blur(); }
    });
    // Ao entrar pelo teclado, o cursor de verdade nasce onde o de repouso estava: no fim.
    // Pelo mouse ou pelo toque, quem põe o cursor é o navegador, no ponto clicado.
    let porPonteiro = false;
    campo.addEventListener('pointerdown', () => { porPonteiro = true; });
    campo.addEventListener('focus', () => {
      if (!porPonteiro) campo.setSelectionRange(campo.value.length, campo.value.length);
      atualizarDica();
    });
    campo.addEventListener('blur', () => {
      porPonteiro = false;
      if (!campo.value.trim()) campo.value = AMOSTRA_INICIAL; // a amostra nunca fica em branco
      aoEditar();
    });

    /* ---------- Régua: as pontas do trilho recuam meia largura do primeiro e do último rótulo ----------
       Assim todo rótulo centra na sua marca e os dois das pontas encostam nas bordas da coluna. */
    function medirRegua() {
      const meia = (b) => `${(b.getBoundingClientRect().width / 2).toFixed(2)}px`;
      controle.style.setProperty('--tipografia-recuo-a', meia(botoes[0]));
      controle.style.setProperty('--tipografia-recuo-z', meia(botoes[botoes.length - 1]));
    }

    const medir = () => { medirRegua(); ajustarAmostra(); };
    desenhar();
    medir();
    // As duas medidas dependem da largura da caixa e da fonte, e são refeitas quando uma delas
    // muda. A sonda acusa a fonte: a largura dela muda sem o texto mudar quando um caractere
    // fora do subconjunto latino faz o navegador buscar outra parte da Inter (ou cair na
    // fonte do sistema) depois de o ajuste já ter sido feito.
    const observador = new ResizeObserver(() => {
      if (caixa.clientWidth !== larguraDaCaixa || sonda.offsetWidth !== larguraDoTexto) medir();
    });
    observador.observe(caixa);
    observador.observe(sonda);
    if (reduce) return; // sem entradas animadas: tudo já está no estado final

    /* ---------- Entradas ---------- */
    // Posição de rolagem em que o topo de `el` chega a `fracao` da janela ou em que `inteiro`
    // aparece por completo, o que vier primeiro. Só a fração não basta: numa janela muito
    // alta o elemento ficaria um bom tempo inteiro à vista, parado, esperando o topo subir.
    const aoVer = (el, inteiro, fracao) => () => {
      const rolagem = window.scrollY;
      const janela = window.innerHeight;
      const peloTopo = el.getBoundingClientRect().top + rolagem - janela * fracao;
      const porInteiro = inteiro.getBoundingClientRect().bottom + rolagem - janela;
      return Math.max(0, Math.min(peloTopo, porInteiro));
    };

    // Viagem: 200 → 800 → 700, para mostrar que a fonte é variável. O "Aa" chega fino e
    // viaja junto. Se o peso já saiu de 200 (ver aoParar), a viagem começa voltando para lá.
    let viajou = false;
    function viajar() {
      viajou = true;
      if (escolheu) return;
      parar();
      marcacao = null;
      const volta = (0.7 * (estado.peso - FONT.min)) / (FONT.max - FONT.min);
      movimento = gsap.timeline({ onUpdate: desenhar, onComplete: assentar })
        .to(estado, { peso: FONT.min, duration: volta, ease: 'power2.inOut' })
        .to(estado, { peso: FONT.max, duration: 1.35, ease: 'power2.inOut' }, '+=0.15')
        .to(estado, { peso: PESO_DE_REPOUSO, duration: 0.65, ease: 'power3.out' });
    }
    // A viagem começa com a amostra a 64% da janela (ou com o cartão inteiro à vista):
    // nessa hora o trilho e a régua também aparecem e dá para ver tudo andar junto.
    ScrollTrigger.create({ start: aoVer(caixa, provas, 0.64), end: 'max', once: true, onEnter: viajar });

    // Quem para com o "Aa" à vista antes de chegar ao cartão (veio pelo menu, está lendo,
    // está no celular) não fica olhando para uma letra fina à espera: ela ganha peso ali mesmo.
    function aoParar() {
      // fora deste aviso: tirar o ouvinte no meio dele faria o ScrollTrigger pular o ouvinte seguinte
      const fim = () => queueMicrotask(() => ScrollTrigger.removeEventListener('scrollEnd', aoParar));
      if (viajou || escolheu) { fim(); return; }
      const caixaDoAa = aa.getBoundingClientRect();
      const meio = caixaDoAa.top + caixaDoAa.height / 2;
      if (meio < 0 || meio > window.innerHeight) return;
      fim();
      marcacao = null;
      movimento = gsap.to(estado, { peso: PESO_DE_REPOUSO, duration: 1.2, ease: 'power2.inOut', onUpdate: desenhar, onComplete: assentar });
    }
    ScrollTrigger.addEventListener('scrollEnd', aoParar);
  },
};
