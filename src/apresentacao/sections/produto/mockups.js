// Telas de produto da Bullai (as aplicações de SaaS do manual): a plataforma, o dossiê em
// PDF, o e-mail transacional e a notificação no celular. É a referência oficial: o site usa
// estas telas e o Figma é redesenhado a partir das fotos delas.
//
// CONTRATO (quem monta a cena usa estas funções sem mexer no visual)
//   appHTML(t = 0)        string: a janela da plataforma. Sem argumento, no estado inicial
//                         (todas "Na fila", 00:00, "0 de 10", selo "Em andamento").
//   setProgress(appEl, t) põe a plataforma no estado de t (0 a 1). Idempotente: pode ir e
//                         voltar e pular de 0 para 1. Não anima nada: quem anima é quem chama.
//   pdfHTML()             string: as duas folhas A4 do dossiê (capa escura, página interna clara).
//   emailHTML()           string: o e-mail "dossiê pronto" aberto num cliente de e-mail.
//   phoneHTML()           string: tela de bloqueio com a notificação (marcada com data-notif).
//   estadoEm(t)           o estado puro de t, que appHTML e setProgress desenham (testes, Figma).
//   REF                   largura e altura de referência de cada tela, em px.
//
// ESCALA. Cada tela é um contêiner (container-type: inline-size) desenhado numa largura de
// referência (REF). No CSS, toda medida interna é calc(N * var(--u)), com
// --u = 100cqw / largura de referência: a tela tem o mesmo layout em qualquer largura e o
// texto continua vetorial (nada é rasterizado). O contêiner só precisa de uma largura
// definida (width: 100%, px, vw...). A altura vem sozinha, na proporção de REF.
//
// CONTEÚDO. Todo texto e todo número vêm de src/lib/produto.js. Os rótulos de interface que
// faltam lá (nomes de coluna, "de", "Concluído"...) estão em ./rotulos.js.
import { lockupSVG, symbolSVG, iconSVG } from '../../logo.js';
import { HEX, LOGO_VERSIONS, ICON_VERSIONS, SITE } from '../../lib/brand.js';
import {
  AVISO, WORKSPACE, MENU, MENU_RODAPE, BUSCA, ACAO_PRIMARIA, KPIS, DOSSIE, STATUS,
  CERTIDOES, RESUMO, PDF, EMAIL, NOTIFICACAO,
} from '../../lib/produto.js';
import { ROTULOS } from './rotulos.js';
import { ICONES } from './icones.js';

/* =====================================================================
   Medidas de referência (px). O CSS usa os mesmos números.
   ===================================================================== */
export const REF = {
  app: { w: 1280, h: 840 },
  // duas folhas A4 lado a lado: 595 × 842 é o A4 a 72 ppi (o mesmo quadro A4 do Figma)
  pdf: { w: 1230, h: 842, folha: { w: 595, h: 842 }, vao: 40 },
  email: { w: 760, h: 720 },
  // aparelho de 392 × 840 com 4 px de folga de cada lado para os botões laterais
  phone: { w: 400, h: 840 },
};

/* =====================================================================
   Apoio
   ===================================================================== */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Assinatura (lockup) numa das versões do manual, com as cores lidas de brand.js.
function assinatura(id, cls) {
  const v = LOGO_VERSIONS.find((x) => x.id === id);
  return lockupSVG({ symbol: HEX[v.symbol], word: HEX[v.word], cls });
}

// Ícone do app: sempre a versão verde jade, que leva o símbolo grafite (ICON_VERSIONS).
function iconeApp(cls) {
  const v = ICON_VERSIONS.find((x) => x.id === 'jade');
  return iconSVG({ bg: HEX[v.bg], fg: HEX[v.fg], cls });
}

// Junta frases da descrição para leitor de tela com ". ", sem dobrar o ponto quando a anterior
// já termina nele ("Empresa Exemplo S.A." + "10 certidões" não vira "S.A.. 10").
const frases = (...partes) => partes.reduce((acc, p) => (acc ? `${acc}${/[.!?]$/.test(acc) ? ' ' : '. '}${p}` : p), '');

// Não deixa a última dupla de palavras quebrar ("Dossiê de / due diligence").
const semViuva = (s) => esc(s).replace(/ (\S+ \S+)$/, ' <span class="produto__nb">$1</span>');

// "14 min" -> número + unidade (a unidade sai menor). Valor sem unidade passa direto.
function numeroComUnidade(valor) {
  const m = /^([\d.,]+)\s+(\S.*)$/.exec(valor);
  return m ? `${esc(m[1])}<small>${esc(m[2])}</small>` : esc(valor);
}

const TOTAL = CERTIDOES.length;
const ATIVO = MENU.find((m) => m.ativo) || MENU[0];
const PRONTO = new Set(['emitida', 'apontamento']); // estados finais de uma certidão

/* =====================================================================
   Estado da plataforma em t (0 a 1)
   ===================================================================== */

// Quanto de t cada certidão passa "Em andamento" antes de ficar pronta. Com 0,28 há duas ou
// três consultas correndo ao mesmo tempo, como numa busca paralela de verdade.
const JANELA_ANDAMENTO = 0.28;
// Nada começa exatamente em t = 0: o estado inicial é todo "Na fila".
const PRIMEIRO_INICIO = 0.015;
// Folga de ponto flutuante (3 / 10 dá 0,30000000000000004 em JS).
const EPS = 1e-9;

// Segundos de "14:05" e o inverso.
const segundos = (mmss) => { const [m, s] = mmss.split(':').map(Number); return m * 60 + s; };
const relogio = (seg) => {
  const s = Math.max(0, Math.floor(seg + EPS));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};

// Marcos do cronômetro: quando a certidão de ordem k fica pronta (t = k / 10), o relógio
// mostra o prazo dela ("2 min" -> 02:00). Assim o cronômetro bate com a coluna Tempo.
// Dois prazos iguais seguidos (CND Federal e FGTS, 2 min) ganham 24 s de diferença, para o
// relógio não parar; o último marco é o cronometroFinal (14:05).
const MARCOS = (() => {
  const porOrdem = [...CERTIDOES].sort((a, b) => a.ordem - b.ordem);
  const marcos = [{ t: 0, s: 0 }];
  porOrdem.forEach((c, i) => {
    const prazo = (parseInt(c.prazo, 10) || 0) * 60;
    marcos.push({ t: c.ordem / TOTAL, s: Math.max(prazo, marcos[i].s + 24) });
  });
  marcos[marcos.length - 1].s = segundos(DOSSIE.cronometroFinal);
  return marcos;
})();

function segundosEm(t) {
  for (let i = 1; i < MARCOS.length; i++) {
    const a = MARCOS[i - 1];
    const b = MARCOS[i];
    if (t <= b.t + EPS) return a.s + ((b.s - a.s) * (t - a.t)) / (b.t - a.t || 1);
  }
  return MARCOS[MARCOS.length - 1].s;
}

// Estado completo da plataforma em t. Função pura: appHTML e setProgress desenham isto.
export function estadoEm(tEntrada) {
  const t = Math.min(1, Math.max(0, Number(tEntrada) || 0));
  const certs = CERTIDOES.map((c) => {
    const pronta = c.ordem / TOTAL; // fica pronta em t = k / 10
    const comeca = Math.max(PRIMEIRO_INICIO, pronta - JANELA_ANDAMENTO);
    if (t >= pronta - EPS) return c.final;
    if (t >= comeca - EPS) return 'andamento';
    return 'fila';
  });
  const contagem = Object.fromEntries(Object.keys(STATUS).map((id) => [id, 0]));
  for (const e of certs) contagem[e] += 1;
  const prontas = certs.filter((e) => PRONTO.has(e)).length;
  return {
    t,
    certs, // estado de cada certidão, na ordem de CERTIDOES
    contagem, // quantas em cada estado: { fila, andamento, emitida, apontamento }
    prontas, // "N de 10"
    cronometro: relogio(segundosEm(t)), // "mm:ss", de 00:00 a DOSSIE.cronometroFinal
    barra: t, // fração da barra de progresso
    concluido: prontas === TOTAL, // selo "Concluído", frase do resumo, PDF liberado
  };
}

/* =====================================================================
   Plataforma
   ===================================================================== */

// Ícone de cada estado (o selo leva ícone + rótulo de STATUS).
const ICONE_DO_ESTADO = { fila: 'fila', andamento: 'andamento', emitida: 'ok', apontamento: 'alerta' };

const selo = (id) =>
  `<span class="produto__selo produto__selo--${STATUS[id].tom}" data-selo="${id}">${ICONES[ICONE_DO_ESTADO[id]]()}${esc(STATUS[id].label)}</span>`;

const itemMenu = (m) =>
  `<span class="produto__item${m.ativo ? ' is-ativo' : ''}">${(ICONES[m.id] || ICONES.painel)()}${esc(m.label)}</span>`;

// Linha de uma certidão. Os três selos possíveis já estão na linha; o CSS mostra o do
// data-estado. Assim setProgress só troca um atributo (e a cena pode cruzar os selos).
function linhaCertidao(c, i, estado) {
  return `<div class="produto__linha" data-cert="${i}" data-ordem="${c.ordem}" data-estado="${estado}">
  <span class="produto__c-nome">${esc(c.nome)}</span>
  <span class="produto__c-orgao">${esc(c.orgao)}</span>
  <span class="produto__c-tempo" data-tempo>${esc(c.prazo)}</span>
  <span class="produto__c-status">${['fila', 'andamento', c.final].map(selo).join('')}</span>
</div>`;
}

// Legenda do rodapé: o que já está pronto primeiro, depois o que ainda corre (chaves de STATUS).
const LEGENDA = ['emitida', 'apontamento', 'andamento', 'fila'].filter((id) => id in STATUS);

export function appHTML(t = 0) {
  const s = estadoEm(t);
  const r = ROTULOS.app;
  const rotulo = `${frases(ROTULOS.a11y.app, `${NOTIFICACAO.app}, ${ATIVO.label}: ${DOSSIE.empresa}`, RESUMO.frase)} (${AVISO})`;
  return `<div class="produto__app" data-produto="app" data-concluido="${s.concluido}" role="img" aria-label="${esc(rotulo)}">
<div class="produto__win">
  <div class="produto__barra-janela">
    <span class="produto__pontos"><i></i><i></i><i></i></span>
    <span class="produto__janela-titulo">${iconeApp('produto__janela-icone')}${esc(NOTIFICACAO.app)}</span>
    <span class="produto__aviso">${esc(AVISO)}</span>
  </div>

  <div class="produto__lateral">
    <div class="produto__marca">${assinatura('principal', 'produto__marca-logo')}</div>
    <div class="produto__menu">${MENU.map(itemMenu).join('')}</div>
    <div class="produto__lateral-pe">
      <div class="produto__menu">${MENU_RODAPE.map(itemMenu).join('')}</div>
      <div class="produto__perfil">
        <span class="produto__avatar">${esc(WORKSPACE.usuario.iniciais)}</span>
        <span class="produto__perfil-txt">
          <span class="produto__perfil-nome">${esc(WORKSPACE.usuario.nome)}</span>
          <span class="produto__perfil-emp">${esc(WORKSPACE.empresa)}</span>
        </span>
        ${ICONES.setas()}
      </div>
    </div>
  </div>

  <div class="produto__painel">
    <div class="produto__topo">
      <span class="produto__h">${esc(ATIVO.label)}</span>
      <span class="produto__busca">${ICONES.busca()}<span>${esc(BUSCA)}</span></span>
      <span class="produto__icone-btn">${ICONES.sino()}<i class="produto__sino-ponto"></i></span>
      <span class="produto__btn">${ICONES.mais()}${esc(ACAO_PRIMARIA)}</span>
    </div>

    <div class="produto__conteudo">
      <div class="produto__kpis">${KPIS.map((k) => `
        <div class="produto__kpi"><span class="produto__kpi-rotulo">${esc(k.label)}</span><span class="produto__kpi-valor">${numeroComUnidade(k.valor)}</span></div>`).join('')}
      </div>

      <div class="produto__dossie">
        <div class="produto__dcab">
          <div class="produto__dinfo">
            <span class="produto__dkicker">${esc(r.dossie)} ${esc(DOSSIE.numero)} · ${esc(DOSSIE.data)}</span>
            <span class="produto__dlinha">
              <span class="produto__dnome">${esc(DOSSIE.empresa)}</span>
              <span class="produto__dselo" data-selo-dossie>
                <span class="produto__selo produto__selo--andamento" data-quando="andamento">${ICONES.andamento()}${esc(STATUS.andamento.label)}</span>
                <span class="produto__selo produto__selo--ok" data-quando="concluido">${ICONES.ok()}${esc(r.concluido)}</span>
              </span>
            </span>
            <span class="produto__dcnpj">${esc(r.cnpj)} ${esc(DOSSIE.cnpj)}</span>
          </div>
          <div class="produto__dstats">
            <span class="produto__stat">
              <span class="produto__stat-rotulo">${esc(r.certidoes)}</span>
              <span class="produto__stat-valor"><span data-contador>${s.prontas}</span><small> ${esc(r.de)} ${TOTAL}</small></span>
            </span>
            <span class="produto__stat">
              <span class="produto__stat-rotulo">${esc(r.tempo)}</span>
              <span class="produto__stat-valor" data-cronometro>${s.cronometro}</span>
            </span>
            <span class="produto__fantasma" data-acao-pdf>${ICONES.baixar()}${esc(r.baixarPdf)}</span>
          </div>
          <span class="produto__progresso"><i data-barra style="width:${(s.barra * 100).toFixed(2)}%"></i></span>
        </div>

        <div class="produto__lista">
          <div class="produto__thead">
            <span>${esc(r.colunas.nome)}</span><span>${esc(r.colunas.orgao)}</span><span>${esc(r.colunas.tempo)}</span><span>${esc(r.colunas.status)}</span>
          </div>
          ${CERTIDOES.map((c, i) => linhaCertidao(c, i, s.certs[i])).join('\n          ')}
        </div>

        <div class="produto__dpe">
          <span class="produto__legenda">${LEGENDA.map((id) => `
            <span class="produto__leg produto__leg--${STATUS[id].tom}"${s.contagem[id] ? '' : ' data-vazio'}><i></i>${esc(STATUS[id].label)} <b data-resumo="${id}">${s.contagem[id]}</b></span>`).join('')}
          </span>
          <span class="produto__dfrase">
            <span data-quando="andamento">${esc(r.inicio)} ${esc(DOSSIE.inicio)}</span>
            <span data-quando="concluido">${ICONES.ok()}${esc(RESUMO.frase)}</span>
          </span>
        </div>
      </div>
    </div>
  </div>
</div>
</div>`;
}

// Referências dos pontos que mudam, guardadas por janela (setProgress roda a cada quadro).
const cache = new WeakMap();

function refs(app) {
  let r = cache.get(app);
  if (r) return r;
  r = {
    barra: app.querySelector('[data-barra]'),
    contador: app.querySelector('[data-contador]'),
    cronometro: app.querySelector('[data-cronometro]'),
    linhas: [...app.querySelectorAll('[data-cert]')],
    resumo: Object.fromEntries([...app.querySelectorAll('[data-resumo]')].map((el) => [el.dataset.resumo, el])),
    antes: {}, // o último valor escrito de cada ponto: só mexe no DOM quando muda
  };
  cache.set(app, r);
  return r;
}

// Escreve o estado de t na janela criada por appHTML(). Aceita a própria janela
// (.produto__app) ou um elemento que a contenha.
export function setProgress(appEl, t) {
  const app = appEl?.matches?.('[data-produto="app"]') ? appEl : appEl?.querySelector?.('[data-produto="app"]');
  if (!app) return;
  const s = estadoEm(t);
  const r = refs(app);
  const a = r.antes;

  const largura = `${(s.barra * 100).toFixed(2)}%`;
  if (largura !== a.largura) { r.barra.style.width = largura; a.largura = largura; }
  if (s.prontas !== a.prontas) { r.contador.textContent = String(s.prontas); a.prontas = s.prontas; }
  if (s.cronometro !== a.cronometro) { r.cronometro.textContent = s.cronometro; a.cronometro = s.cronometro; }
  r.linhas.forEach((el, i) => {
    if (el.dataset.estado !== s.certs[i]) el.dataset.estado = s.certs[i];
  });
  for (const [id, el] of Object.entries(r.resumo)) {
    const n = s.contagem[id];
    if (el.textContent !== String(n)) {
      el.textContent = String(n);
      el.parentElement.toggleAttribute('data-vazio', n === 0);
    }
  }
  const fim = String(s.concluido);
  if (app.dataset.concluido !== fim) app.dataset.concluido = fim;
}

/* =====================================================================
   Dossiê em PDF: capa escura + primeira página interna clara
   ===================================================================== */

// Tom do marcador de cada número do resumo, na ordem de PDF.resumo
// (certidões consultadas, sem pendências, com apontamento).
const TOM_RESUMO = ['total', 'ok', 'alerta'];

export function pdfHTML() {
  const p = ROTULOS.pdf;
  const apontadas = CERTIDOES.filter((c) => c.final === 'apontamento');
  const rotulo = frases(ROTULOS.a11y.pdf, `${PDF.titulo}: ${DOSSIE.empresa}`, RESUMO.frase);

  const situacao = (c) => (c.final === 'apontamento'
    ? `<span class="produto__pilula">${esc(STATUS.apontamento.label)}</span>`
    : `<span class="produto__marcador">${ICONES.ok()}</span>${esc(STATUS[c.final].label)}`);

  return `<div class="produto__pdf" data-produto="pdf" role="img" aria-label="${esc(rotulo)}">
<div class="produto__folhas">
  <div class="produto__folha produto__folha--capa" data-folha="capa">
    <span class="produto__capa-luz"></span>
    ${symbolSVG({ cls: 'produto__capa-simbolo' })}
    <div class="produto__capa">
      <div class="produto__capa-topo">
        ${assinatura('principal', 'produto__capa-logo')}
        <span class="produto__capa-num-dossie">${esc(ROTULOS.app.dossie)} ${esc(DOSSIE.numero)}</span>
      </div>
      <div class="produto__capa-centro">
        <span class="produto__capa-kicker">${esc(PDF.subtitulo)}</span>
        <span class="produto__capa-titulo">${semViuva(PDF.titulo)}</span>
        <span class="produto__capa-empresa">${esc(DOSSIE.empresa)}</span>
        <span class="produto__capa-cnpj">${esc(ROTULOS.app.cnpj)} ${esc(DOSSIE.cnpj)}</span>
      </div>
      <dl class="produto__capa-meta">
        <div><dt>${esc(p.emitidoEm)}</dt><dd>${esc(PDF.emitidoEm)}</dd></div>
        <div><dt>${esc(p.solicitante)}</dt><dd>${esc(PDF.solicitante)}</dd></div>
      </dl>
      <div class="produto__capa-resumo">${PDF.resumo.map((n, i) => `
        <span class="produto__capa-num produto__capa-num--${TOM_RESUMO[i]}"><b>${esc(n.valor)}</b><span>${esc(n.label)}</span></span>`).join('')}
      </div>
      <div class="produto__capa-pe"><span>${esc(PDF.codigo)}</span><span>${esc(SITE.url)}</span></div>
    </div>
  </div>

  <div class="produto__folha produto__folha--interna" data-folha="interna">
    <div class="produto__int-topo">
      ${assinatura('positiva', 'produto__int-logo')}
      <span class="produto__int-ref"><span>${esc(PDF.titulo)}</span><span>${esc(DOSSIE.empresa)}</span></span>
    </div>
    <div class="produto__int-cab">
      <span class="produto__int-h">${esc(DOSSIE.empresa)}</span>
      <span class="produto__int-sub">${esc(RESUMO.frase)}</span>
      <span class="produto__int-meta"><span>${esc(ROTULOS.app.cnpj)} ${esc(DOSSIE.cnpj)}</span><span>${esc(p.emitidoEm)} ${esc(PDF.emitidoEm)}</span></span>
    </div>
    <span class="produto__int-resumo">${PDF.resumo.map((n, i) => `
      <span class="produto__int-num produto__int-num--${TOM_RESUMO[i]}"><b>${esc(n.valor)}</b><span>${esc(n.label)}</span></span>`).join('')}
    </span>
    <span class="produto__int-h2 produto__int-h2--tab">${esc(p.secao)}</span>
    <div class="produto__tab">
      <div class="produto__tab-cab"><span>${esc(p.colunas.orgao)}</span><span>${esc(p.colunas.nome)}</span><span>${esc(p.colunas.tempo)}</span><span>${esc(p.colunas.situacao)}</span></div>
      ${CERTIDOES.map((c) => `<div class="produto__tab-linha" data-estado="${c.final}">
        <span class="produto__tab-orgao">${esc(c.orgao)}</span>
        <span class="produto__tab-nome">${esc(c.nome)}</span>
        <span class="produto__tab-tempo">${esc(c.prazo)}</span>
        <span class="produto__tab-sit">${situacao(c)}</span>
      </div>`).join('\n      ')}
    </div>
    <div class="produto__int-apont">
      <span class="produto__int-h2">${esc(p.apontamentos)}</span>
      ${apontadas.map((c) => `<span class="produto__apont"><b>${esc(c.nome)}</b><span>${esc(c.orgao)}${c.detalhe ? ` · ${esc(c.detalhe)}` : ''}</span></span>`).join('')}
    </div>
    <div class="produto__int-pe">
      <span class="produto__int-aviso">${esc(PDF.aviso)}</span>
      <span class="produto__int-pag"><span>${esc(PDF.codigo)}</span><b>${esc(PDF.paginas)}</b></span>
    </div>
  </div>
</div>
</div>`;
}

/* =====================================================================
   E-mail transacional
   ===================================================================== */
export function emailHTML() {
  const rotulo = frases(ROTULOS.a11y.email, EMAIL.assunto, EMAIL.texto);
  return `<div class="produto__email" data-produto="email" role="img" aria-label="${esc(rotulo)}">
<div class="produto__mail">
  <div class="produto__mail-barra"><span class="produto__pontos"><i></i><i></i><i></i></span></div>
  <div class="produto__mail-cab">
    <span class="produto__mail-assunto">${esc(EMAIL.assunto)}</span>
    <div class="produto__mail-de">
      ${iconeApp('produto__mail-avatar')}
      <span class="produto__mail-quem">
        <span><b>${esc(EMAIL.remetenteNome)}</b> <span class="produto__mail-end">&lt;${esc(EMAIL.remetenteEndereco)}&gt;</span></span>
        <span class="produto__mail-para">${esc(ROTULOS.email.para)} ${esc(EMAIL.para)}</span>
      </span>
      <span class="produto__mail-hora">${esc(DOSSIE.fim)}</span>
    </div>
  </div>
  <div class="produto__mail-corpo">
    <div class="produto__mail-card">
      ${assinatura('positiva', 'produto__mail-logo')}
      <span class="produto__mail-titulo">${esc(EMAIL.titulo)}</span>
      <span class="produto__mail-texto">${esc(EMAIL.texto)}</span>
      <span class="produto__mail-resumo">${PDF.resumo.map((n, i) => `
        <span class="produto__mail-num produto__mail-num--${TOM_RESUMO[i]}"><b>${esc(n.valor)}</b><span>${esc(n.label)}</span></span>`).join('')}
      </span>
      <span class="produto__mail-btn">${esc(EMAIL.botao)}</span>
    </div>
    <span class="produto__mail-rodape"><span>${esc(EMAIL.rodape)}</span><span>${esc(SITE.url)}</span></span>
  </div>
</div>
</div>`;
}

/* =====================================================================
   Celular: tela de bloqueio com a notificação
   ===================================================================== */
export function phoneHTML() {
  const n = NOTIFICACAO;
  const rotulo = frases(ROTULOS.a11y.phone, `${n.app}: ${n.titulo}`, n.texto);
  return `<div class="produto__phone" data-produto="phone" role="img" aria-label="${esc(rotulo)}">
<div class="produto__aparelho">
  <span class="produto__botao produto__botao--vol1"></span>
  <span class="produto__botao produto__botao--vol2"></span>
  <span class="produto__botao produto__botao--liga"></span>
  <div class="produto__tela">
    <span class="produto__fundo"></span>
    ${symbolSVG({ cls: 'produto__fundo-simbolo' })}
    <span class="produto__camara"></span>
    <span class="produto__status">${ICONES.sinal('produto__st-sinal')}${ICONES.wifi('produto__st-wifi')}${ICONES.bateria('produto__st-bateria')}</span>
    <span class="produto__cadeado">${ICONES.cadeado()}</span>
    <span class="produto__data">${esc(n.dataTela)}</span>
    <span class="produto__hora">${esc(n.horaTela)}</span>
    <div class="produto__notif" data-notif>
      ${iconeApp('produto__notif-icone')}
      <span class="produto__notif-corpo">
        <span class="produto__notif-topo"><b>${esc(n.app)}</b><span>${esc(n.quando)}</span></span>
        <span class="produto__notif-titulo">${esc(n.titulo)}</span>
        <span class="produto__notif-texto">${esc(n.texto)}</span>
      </span>
    </div>
    <span class="produto__atalho produto__atalho--esq">${ICONES.lanterna()}</span>
    <span class="produto__atalho produto__atalho--dir">${ICONES.camera()}</span>
    <span class="produto__home"></span>
  </div>
</div>
</div>`;
}
