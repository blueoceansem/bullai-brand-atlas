// Pequenos utilitários de interface compartilhados pelas seções.

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// Imagem de fundo passada por variável CSS (--x: url(...)). Um url() relativo dentro de
// variável é lido a partir da folha de estilo que usa a variável, não da página: com o CSS
// numa pasta própria (build do Lovable: /assets/) o caminho "img/..." vira 404. O endereço
// completo, montado a partir da página, funciona em qualquer lugar (inclusive file://).
export const cssUrl = (path) =>
  `url('${typeof document === 'undefined' ? path : new URL(path, document.baseURI).href}')`;

let toastEl = null;
let toastTimer = 0;

// Aviso curto no rodapé da tela (ex.: "#76A7FE copiado"). Anunciado a leitores de tela.
export function toast(message, { ms = 1800 } = {}) {
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.className = 'toast';
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = message;
  // força o reinício da transição quando o aviso já está visível
  toastEl.classList.remove('is-on');
  void toastEl.offsetWidth;
  toastEl.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), ms);
}

// Copia texto. Usa a Clipboard API quando há contexto seguro e cai para
// execCommand quando o site é aberto direto do arquivo (file://).
export async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch { /* cai para o método antigo */ }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;top:-1000px;left:0;opacity:0;';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch { ok = false; }
  ta.remove();
  return ok;
}

// Copia e avisa. `label` é o que aparece no aviso (padrão: o próprio texto).
// `message` troca o aviso inteiro (ex.: "Variáveis CSS copiadas").
export async function copyWithToast(text, label = text, message = '') {
  const ok = await copyText(text);
  toast(ok ? (message || `${label} copiado`) : 'Não foi possível copiar');
  return ok;
}

export const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
export const lerp = (a, b, t) => a + (b - a) * t;

export function formatBytes(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`;
}
