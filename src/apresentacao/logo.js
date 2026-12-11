// Vetores oficiais da Blue Ocean, exportados do Figma (arquivo BO 2027).
// Logo original: viewBox 1176 x 233. Símbolo (duas ondas): 0..424 em x.
// Divisor em Areia em x = 541. Wordmark "BLUE / OCEAN" de 687 a 1176.

export const SYMBOL_W = 424;
export const SYMBOL_H = 233;

export const SYMBOL_PARTS = [
  { id: 'onda-1', d: 'M102.821 77.9194C87.1739 66.8437 80.3349 55.8254 78.9687 36.8172C74.0811 58.1957 72.076 74.0048 84.1973 94.318C86.4898 98.16 93.761 105.844 97.0847 108.467C99.1778 110.185 101.534 112.071 103.835 113.446C104.077 113.59 104.314 113.732 104.543 113.87C132.593 130.777 191.907 130.989 235.948 131.146C246.664 131.184 256.476 131.22 264.714 131.491C285.168 132.166 305.797 133.773 325.968 137.255C342.761 140.154 365.573 145.149 378.82 156.408C381.145 158.383 382.94 160.545 384.697 163.027C381.319 148.931 369.187 138.651 356.79 132.166C331.039 118.7 301.364 116.241 272.671 113.863C269.681 113.615 266.702 113.368 263.739 113.11C245.63 111.647 227.546 109.886 209.497 107.826C175.608 103.779 131.261 97.0053 102.821 77.9194Z' },
  { id: 'onda-2', d: 'M201.77 177.411L201.762 177.412L201.251 177.499C196.488 178.315 191.871 179.104 187.443 179.831C175.456 181.696 161.391 183.735 149.335 184.365C116.928 186.054 80.349 182.7 50.536 169.242C30.1902 160.056 12.8555 144.957 5.18469 123.587C-2.45481 102.303 -1.71038 78.2749 7.80664 57.7162C20.3458 30.6297 48.28 10.0141 75.8614 0C70.9633 3.21118 66.3636 6.85308 62.1183 10.8825C48.1602 24.2305 38.9716 40.0876 38.4538 59.8673C37.9692 78.3869 48.0432 100.342 60.9925 113.496C90.7053 143.684 141.823 145.392 181.313 146.137C195.45 146.149 209.576 145.818 223.689 145.488C234.87 145.227 246.045 144.965 257.21 144.874C307.616 144.463 355.488 145.032 393.207 183.215C407.413 197.594 416.595 212.639 423.279 231.605C399.845 207.209 367.674 201.308 335.022 200.31C301.924 199.299 268.625 204.137 236.134 209.955C230.896 210.906 225.649 212.019 220.426 213.126C215.339 214.204 210.273 215.278 205.259 216.194C203.285 216.87 199.012 217.77 195.143 218.585C192.717 219.095 190.45 219.573 189.007 219.941C164.648 226.153 141.078 229.214 115.936 226.044C88.2915 222.559 58.2136 209.237 40.8529 186.777C41.9946 187.519 43.147 188.245 44.3098 188.952C82.9576 212.613 138.795 211.935 181.74 203.195C185.804 202.368 189.809 201.346 193.815 200.324L193.817 200.323C196.146 199.729 198.476 199.134 200.817 198.578C201.755 198.158 204.513 197.319 206.556 196.697C207.291 196.473 207.934 196.277 208.366 196.139C213.716 194.394 219.084 192.705 224.468 191.074C265.351 178.94 315.931 170.579 357.194 185.222L356.53 184.824C349.018 180.335 342.634 176.519 334.093 173.677C296.565 161.189 243.567 170.258 201.775 177.41L201.77 177.411Z' },
];

export const WORDMARK_X = 687;
export const WORDMARK_W = 489;
export const WORDMARK_H = 233;

// Letras no sistema do logo original (deslocadas pelo viewBox, não pelo path).
export const WORDMARK_LETTERS = [
  { id: 'B', d: 'M687.399 100.786V84.8727H714.015C718.766 84.8727 722.451 83.4391 725.069 80.5712C727.784 77.704 729.141 74.311 729.141 70.3926C729.141 67.7164 728.559 65.2792 727.396 63.0809C726.232 60.8827 724.487 59.1623 722.16 57.9197C719.93 56.5816 717.215 55.9126 714.015 55.9126H687.399V40.1424H711.833C715.906 40.1424 719.154 39.1389 721.578 37.1317C724.099 35.1246 725.36 32.1139 725.36 28.0997C725.36 23.9898 724.099 20.9314 721.578 18.9243C719.154 16.9171 715.906 15.9136 711.833 15.9136H687.399V0H714.16C720.948 0 726.62 1.24251 731.177 3.7275C735.832 6.11694 739.322 9.31875 741.649 13.333C743.976 17.2517 745.14 21.5526 745.14 26.2359C745.14 31.9705 743.346 36.9405 739.759 41.146C736.268 45.2557 731.129 48.3143 724.341 50.3214L725.214 44.0132C732.777 46.116 738.595 49.6045 742.667 54.479C746.837 59.2579 748.922 65.0402 748.922 71.8262C748.922 77.1783 747.564 82.0529 744.849 86.4493C742.231 90.7508 738.353 94.2393 733.214 96.9154C728.171 99.4961 722.014 100.786 714.742 100.786H687.399ZM672.854 100.786V0H692.489V100.786H672.854Z' },
  { id: 'L', d: 'M764.757 100.786V0H784.537V100.786H764.757ZM779.301 100.786V83.4391H830.441V100.786H779.301Z' },
  { id: 'U', d: 'M881.767 102.22C873.72 102.22 866.544 100.499 860.241 97.0584C854.036 93.5225 849.139 88.6959 845.551 82.5787C841.964 76.4614 840.17 69.5324 840.17 61.7906V0H859.95V62.3641C859.95 66.8562 860.872 70.7271 862.714 73.9763C864.653 77.2264 867.271 79.7589 870.568 81.5753C873.962 83.2955 877.694 84.1559 881.767 84.1559C885.937 84.1559 889.621 83.2955 892.821 81.5753C896.021 79.7589 898.541 77.2264 900.384 73.9763C902.323 70.7271 903.293 66.904 903.293 62.5074V0H923.219V61.934C923.219 69.6758 921.425 76.6051 917.837 82.7223C914.25 88.7433 909.353 93.5225 903.148 97.0584C897.039 100.499 889.912 102.22 881.767 102.22Z' },
  { id: 'O', d: 'M725.941 232.224C718.475 232.224 711.494 230.886 704.997 228.21C698.598 225.533 692.974 221.853 688.126 217.17C683.375 212.391 679.641 206.848 676.926 200.539C674.211 194.136 672.854 187.302 672.854 180.039C672.854 172.774 674.163 166.037 676.781 159.824C679.496 153.516 683.229 148.02 687.98 143.337C692.828 138.558 698.452 134.878 704.852 132.297C711.251 129.621 718.184 128.283 725.65 128.283C733.213 128.283 740.195 129.621 746.595 132.297C752.994 134.878 758.57 138.558 763.32 143.337C768.169 148.02 771.951 153.516 774.665 159.824C777.38 166.132 778.738 172.918 778.738 180.182C778.738 187.446 777.38 194.232 774.665 200.539C771.951 206.848 768.169 212.391 763.32 217.17C758.57 221.853 752.994 225.533 746.595 228.21C740.292 230.886 733.407 232.224 725.941 232.224ZM725.65 214.016C732.244 214.016 737.965 212.582 742.813 209.715C747.661 206.848 751.443 202.882 754.157 197.816C756.969 192.75 758.376 186.825 758.376 180.039C758.376 175.069 757.6 170.529 756.048 166.419C754.497 162.309 752.267 158.772 749.358 155.81C746.449 152.751 743.007 150.409 739.031 148.785C735.056 147.16 730.596 146.348 725.65 146.348C719.251 146.348 713.579 147.781 708.633 150.648C703.785 153.42 699.955 157.339 697.143 162.405C694.428 167.47 693.071 173.348 693.071 180.039C693.071 185.104 693.847 189.739 695.398 193.945C697.046 198.151 699.276 201.735 702.088 204.697C704.997 207.66 708.439 209.954 712.415 211.579C716.487 213.203 720.899 214.016 725.65 214.016Z' },
  { id: 'C', d: 'M841.403 232.222C833.937 232.222 827.004 230.932 820.604 228.351C814.204 225.675 808.581 221.995 803.732 217.312C798.982 212.533 795.297 206.989 792.679 200.681C790.158 194.373 788.897 187.588 788.897 180.323C788.897 173.06 790.158 166.274 792.679 159.966C795.297 153.657 798.982 148.162 803.732 143.478C808.581 138.795 814.156 135.115 820.459 132.439C826.858 129.763 833.84 128.425 841.403 128.425C849.548 128.425 856.723 129.763 862.929 132.439C869.134 135.02 874.613 138.604 879.364 143.192L865.983 156.382C863.171 153.323 859.729 150.934 855.656 149.213C851.584 147.493 846.832 146.632 841.403 146.632C836.651 146.632 832.289 147.445 828.313 149.07C824.434 150.599 821.041 152.893 818.132 155.951C815.222 158.914 812.993 162.498 811.441 166.703C809.89 170.814 809.114 175.353 809.114 180.323C809.114 185.389 809.89 189.976 811.441 194.086C812.993 198.197 815.222 201.781 818.132 204.839C821.041 207.802 824.434 210.096 828.313 211.72C832.289 213.345 836.651 214.158 841.403 214.158C847.123 214.158 852.02 213.298 856.093 211.577C860.262 209.856 863.753 207.42 866.565 204.266L879.946 217.455C875.195 222.138 869.667 225.771 863.365 228.351C857.062 230.932 849.742 232.222 841.403 232.222Z' },
  { id: 'A', d: 'M980.696 230.789L1018.81 137.471C1020.65 132.955 1025.05 130.003 1029.92 130.003C1034.81 130.003 1039.21 132.961 1041.05 137.485L1079.02 230.789H1066.21C1061.22 230.789 1056.75 227.713 1054.96 223.054L1026.22 148.067H1033.49L1004.33 223.105C1002.54 227.737 998.076 230.789 993.106 230.789H980.696Z' },
  { id: 'N', d: 'M1091.06 230.789V130.003H1104.88L1110.84 149.501V230.789H1091.06ZM1161.75 230.789L1101.1 153.372L1104.88 130.003L1165.53 207.42L1161.75 230.789ZM1161.75 230.789L1156.07 211.865V130.003H1176V230.789H1161.75Z' },
  { id: 'E2', d: 'M893.555 230.789V130.003H913.336V230.789H893.555ZM908.1 230.789V213.585L968.436 213.441V228.923C968.436 229.875 967.655 230.648 966.689 230.65L908.1 230.789ZM908.1 187.636V171.006H958.364V187.636H908.1ZM908.1 147.207V130.003H963.95V147.207H908.1Z' },
  { id: 'E1', d: 'M939.096 100.786V0H958.877V100.786H939.096ZM953.64 100.786V83.5821L1013.98 83.4392V98.92C1013.98 99.8724 1013.2 100.645 1012.23 100.647L953.64 100.786ZM953.64 57.633V41.0026H1003.91V57.633H953.64ZM953.64 17.2039V0H1009.49V17.2039H953.64Z' },
];

export const DIVIDER = { x: 541.078, w: 13.9762, h: 231.605, fill: '#F5DFA1' };
export const LOCKUP = { w: 1176, h: 233, wordmarkX: 687, wordmarkY: 0 };
export const ICON = { size: 723, radius: 105, symbolW: 470 };
// Corte para tamanho pequeno (favicon da aba, 16 a 32 px): o mesmo quadrado com o símbolo a
// 86% da largura em vez de 65%. Na proporção do ícone as ondas ficam com 6 px de altura numa
// aba de 16 px e viram mancha. Ícone de tela inicial (180 px ou mais) segue o ICON.
export const FAVICON_SYMBOL_W = 622;

const paths = (list, attrs = () => '') => list.map((p) => `<path data-part="${p.id}" d="${p.d}"${attrs(p)}/>`).join('');
const plain = (list) => list.map((p) => `<path d="${p.d}"/>`).join('');

// Abre a tag <svg>. Em linha (padrão): decorativo, a menos que receba `label`.
// `standalone: true` gera um arquivo .svg completo (xmlns, width/height, <title>).
function open({ w, h, cls = '', label = '', standalone = false }) {
  if (standalone) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${label ? `<title>${label}</title>` : ''}`;
  }
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true" focusable="false"';
  return `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 ${w} ${h}" ${a11y}>`;
}

/* ---------- Geradores de uso geral (seções e kit) ---------- */

const WT = `transform="translate(${-WORDMARK_X} 0)"`;
const divider = (fill) => `<rect class="logo-divider" x="${DIVIDER.x}" width="${DIVIDER.w}" height="${DIVIDER.h}" fill="${fill}"/>`;

// Símbolo isolado (as duas ondas). Sem `fill`, herda `currentColor`.
export function symbolSVG({ fill = 'currentColor', cls = '', label = '', standalone = false, parts = false } = {}) {
  return `${open({ w: SYMBOL_W, h: SYMBOL_H, cls, label, standalone })}<g fill="${fill}">${parts ? paths(SYMBOL_PARTS) : plain(SYMBOL_PARTS)}</g></svg>`;
}

// Wordmark "BLUE / OCEAN" isolado. Sem `fill`, herda `currentColor`.
export function wordmarkSVG({ fill = 'currentColor', cls = '', label = '', standalone = false } = {}) {
  return `${open({ w: WORDMARK_W, h: WORDMARK_H, cls, label, standalone })}<g fill="${fill}" ${WT}>${plain(WORDMARK_LETTERS)}</g></svg>`;
}

// Assinatura horizontal: símbolo + divisor + wordmark.
// Sem cores explícitas, usa --logo-symbol, --logo-word e --logo-divider
// (padrão: Espuma + Espuma + Areia), então dá para recolorir pelo CSS do contêiner.
export function lockupSVG({ symbol = '', word = '', div = '', cls = '', label = '', standalone = false } = {}) {
  const { w, h } = LOCKUP;
  const sFill = symbol ? `fill="${symbol}"` : 'style="fill:var(--logo-symbol,#FFFCF1)"';
  const wFill = word ? `fill="${word}"` : 'style="fill:var(--logo-word,#FFFCF1)"';
  const dFill = div;
  const d = dFill ? divider(dFill) : `<rect class="logo-divider" x="${DIVIDER.x}" width="${DIVIDER.w}" height="${DIVIDER.h}" style="fill:var(--logo-divider,#F5DFA1)"/>`;
  return `${open({ w, h, cls, label, standalone })}<g class="logo-symbol" ${sFill}>${plain(SYMBOL_PARTS)}</g>${d}<g class="logo-word" ${wFill}>${plain(WORDMARK_LETTERS)}</g></svg>`;
}

// Ícone: quadrado de cantos arredondados com o símbolo no centro.
// Sem cores explícitas, usa --icon-bg e --icon-fg (padrão: Abissal + Espuma).
// `symbolW` troca a largura do símbolo (o favicon usa FAVICON_SYMBOL_W).
export function iconSVG({ bg = '', fg = '', cls = '', label = '', standalone = false, symbolW = ICON.symbolW } = {}) {
  const { size, radius } = ICON;
  const k = symbolW / SYMBOL_W;
  const ox = (size - SYMBOL_W * k) / 2;
  const oy = (size - SYMBOL_H * k) / 2;
  const bFill = bg ? `fill="${bg}"` : 'style="fill:var(--icon-bg,#012444)"';
  const fFill = fg ? `fill="${fg}"` : 'style="fill:var(--icon-fg,#FFFCF1)"';
  return `${open({ w: size, h: size, cls, label, standalone })}<rect class="icon-bg" width="${size}" height="${size}" rx="${radius}" ${bFill}/><g class="icon-fg" ${fFill} transform="translate(${ox.toFixed(2)} ${oy.toFixed(2)}) scale(${k.toFixed(5)})">${plain(SYMBOL_PARTS)}</g></svg>`;
}

/* ---------- Peças específicas da abertura ---------- */

// Símbolo da intro: cada onda vira um path separado para desenhar o contorno.
export function introSymbolSVG() {
  return `<svg class="intro__symbol" viewBox="-8 -8 ${SYMBOL_W + 16} ${SYMBOL_H + 16}" aria-hidden="true">${paths(SYMBOL_PARTS)}</svg>`;
}

// Assinatura do hero: cada peça sobe de baixo (ondas, divisor e letras).
// Cor chapada: o manual proíbe degradê no logo.
export function heroWordmarkSVG() {
  const { w, h } = LOCKUP;
  return `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">
  <defs><clipPath id="wm-clip"><rect x="-40" y="-30" width="${w + 80}" height="${h + 60}"/></clipPath></defs>
  <g clip-path="url(#wm-clip)" fill="#FFFCF1">${paths(SYMBOL_PARTS, () => ' class="wm-letter"')}<rect class="wm-letter" x="${DIVIDER.x}" width="${DIVIDER.w}" height="${DIVIDER.h}" fill="#F5DFA1"/>${paths(WORDMARK_LETTERS, () => ' class="wm-letter"')}</g>
</svg>`;
}

// Máscara da assinatura (para o brilho que passa sobre o logo).
export function wordmarkMaskDataURI() {
  const { w, h } = LOCKUP;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><g fill="#000">${plain(SYMBOL_PARTS)}${plain(WORDMARK_LETTERS)}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

// Favicon: o ícone (Abissal + símbolo Céu).
export function faviconSVG() {
  return iconSVG({ bg: '#012444', fg: '#76A7FE', standalone: true, label: 'Blue Ocean', symbolW: FAVICON_SYMBOL_W });
}

/* ---------- Logo do hero: nasce de uma linha e termina no original ----------
   Uma linha horizontal se abre, o contorno das letras se desenha a partir dela e o logo
   se preenche em Espuma, com o divisor em Areia. O símbolo vive na camada fixa (.onda),
   que desce junto com a página; no hero fica só o espaço dele (.wm-slot). */
const vne = (svg) => svg.replace(/<path /g, '<path vector-effect="non-scaling-stroke" ');

export function heroLinesSVG() {
  const { w, h } = LOCKUP;
  return `<svg class="hero__lines" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false" style="overflow:visible">
  <rect class="wm-slot" x="0" y="0" width="${SYMBOL_W}" height="${SYMBOL_H}" fill="none"/>
  <line class="hl-linha" x1="0" y1="${h / 2}" x2="${w}" y2="${h / 2}" stroke="#FFFCF1" stroke-width="1.5" vector-effect="non-scaling-stroke"/>
  <rect class="wm-div" x="${DIVIDER.x}" width="${DIVIDER.w}" height="${DIVIDER.h}" fill="#F5DFA1"/>
  <g class="hl" fill="#FFFCF1" stroke="#FFFCF1" stroke-width="1.5">${vne(plain(WORDMARK_LETTERS))}</g>
</svg>`;
}

// O símbolo do hero, na camada fixa que desce com a página.
export function ondaLinhasSVG() {
  return `<svg viewBox="0 0 ${SYMBOL_W} ${SYMBOL_H}" aria-hidden="true" focusable="false" style="overflow:visible">
  <g class="hl" fill="#FFFCF1" stroke="#FFFCF1" stroke-width="1.5">${vne(plain(SYMBOL_PARTS))}</g>
</svg>`;
}
