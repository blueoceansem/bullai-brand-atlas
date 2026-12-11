// Ícones de interface das telas de produto: traço de 1,5 px numa grade de 16 px, pontas e
// cantos redondos (a mesma regra dos ícones do site). Desenho próprio, geométrico e simples.
// O tamanho vem do CSS; a cor vem de `currentColor`.

const linha = (corpo, cls = '') =>
  `<svg class="produto__i${cls ? ` ${cls}` : ''}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${corpo}</svg>`;

// Ícones cheios da barra de status do celular (sinal, wi-fi e bateria).
const cheio = (w, h, corpo, cls) =>
  `<svg class="${cls}" viewBox="0 0 ${w} ${h}" fill="currentColor" aria-hidden="true" focusable="false">${corpo}</svg>`;

export const ICONES = {
  /* ---------- menu lateral ---------- */
  painel: () => linha('<rect x="2.25" y="2.25" width="4.75" height="4.75" rx="1.25"/><rect x="9" y="2.25" width="4.75" height="4.75" rx="1.25"/><rect x="2.25" y="9" width="4.75" height="4.75" rx="1.25"/><rect x="9" y="9" width="4.75" height="4.75" rx="1.25"/>'),
  dossies: () => linha('<path d="M2.25 4.75c0-.83.67-1.5 1.5-1.5h2.69l1.5 1.5h4.31c.83 0 1.5.67 1.5 1.5v5.5c0 .83-.67 1.5-1.5 1.5h-8.5c-.83 0-1.5-.67-1.5-1.5z"/><path d="M2.25 7h11.5"/>'),
  certidoes: () => linha('<path d="M9.25 1.75H4.5c-.83 0-1.5.67-1.5 1.5v9.5c0 .83.67 1.5 1.5 1.5h7c.83 0 1.5-.67 1.5-1.5V5.5z"/><path d="M9.25 1.75V5.5H13"/><path d="m5.75 10 1.5 1.5 3-3"/>'),
  monitoramento: () => linha('<path d="M1.75 8.5h2.5l1.75-4.75 4 8.5 1.75-3.75h2.5"/>'),
  relatorios: () => linha('<path d="M2.25 13.75h11.5"/><path d="M4.5 11V7.5"/><path d="M8 11V3"/><path d="M11.5 11V5.5"/>'),
  configuracoes: () => linha('<path d="M2.25 5h5.5"/><path d="M11.75 5h2"/><circle cx="9.75" cy="5" r="1.75"/><path d="M2.25 11h2"/><path d="M8.25 11h5.5"/><circle cx="6.25" cy="11" r="1.75"/>'),
  ajuda: () => linha('<circle cx="8" cy="8" r="6.25"/><path d="M6.25 6.3a1.8 1.8 0 0 1 3.55.45c0 1.2-1.8 1.55-1.8 2.6"/><path d="M8 11.35h.01"/>'),

  /* ---------- barra superior e cartão ---------- */
  busca: () => linha('<circle cx="7.25" cy="7.25" r="4.5"/><path d="m10.6 10.6 3.15 3.15"/>'),
  mais: () => linha('<path d="M8 3.25v9.5"/><path d="M3.25 8h9.5"/>'),
  sino: () => linha('<path d="M4 6.75a4 4 0 0 1 8 0v2.5l1.1 1.85a.5.5 0 0 1-.43.76H3.33a.5.5 0 0 1-.43-.76L4 9.25z"/><path d="M6.5 13.5a1.6 1.6 0 0 0 3 0"/>'),
  setas: () => linha('<path d="m5.25 6.25 2.75-2.75 2.75 2.75"/><path d="m5.25 9.75 2.75 2.75 2.75-2.75"/>'),
  baixar: () => linha('<path d="M8 2.25v8"/><path d="m4.75 7 3.25 3.25L11.25 7"/><path d="M2.75 13.5h10.5"/>'),

  /* ---------- estados (STATUS) ---------- */
  fila: () => linha('<circle cx="8" cy="8" r="5.5" stroke-dasharray="2.2 2.12"/>'),
  // Gira o ícone inteiro (o CSS anima .produto__gira): o anel apagado é um círculo, então só o
  // arco parece andar, e a rotação de uma caixa inteira vai para a GPU (não repinta o quadro).
  andamento: () => linha('<circle cx="8" cy="8" r="5.5" opacity=".3"/><path d="M8 2.5a5.5 5.5 0 0 1 5.5 5.5"/>', 'produto__gira'),
  ok: () => linha('<path d="m3.5 8.25 3 3 6-6.25"/>'),
  alerta: () => linha('<circle cx="8" cy="8" r="6"/><path d="M8 4.75v3.75"/><path d="M8 11.1h.01"/>'),

  /* ---------- celular ---------- */
  cadeado: () => linha('<rect x="3.5" y="7" width="9" height="7" rx="1.75"/><path d="M5.25 7V5a2.75 2.75 0 0 1 5.5 0v2"/>'),
  lanterna: () => linha('<path d="M5 1.75h6v2.5l-1.5 2.25v7c0 .41-.34.75-.75.75h-1.5a.75.75 0 0 1-.75-.75v-7L5 4.25z"/><path d="M5 4.25h6"/><path d="M8 8.25v1.5"/>'),
  camera: () => linha('<path d="M2 5.5c0-.69.56-1.25 1.25-1.25h1.6L6 2.75h4l1.15 1.5h1.6c.69 0 1.25.56 1.25 1.25v6.25c0 .69-.56 1.25-1.25 1.25h-9.5C2.56 13 2 12.44 2 11.75z"/><circle cx="8" cy="8.5" r="2.4"/>'),
  sinal: (cls) => cheio(17, 11, '<rect x="0" y="7.5" width="3" height="3.5" rx=".8"/><rect x="4.67" y="5" width="3" height="6" rx=".8"/><rect x="9.33" y="2.5" width="3" height="8.5" rx=".8"/><rect x="14" y="0" width="3" height="11" rx=".8"/>', cls),
  wifi: (cls) => cheio(15, 11, '<path d="M7.5 2.2c2.1 0 4.03.77 5.5 2.05l1.3-1.42A10.1 10.1 0 0 0 7.5.25 10.1 10.1 0 0 0 .7 2.83L2 4.25A8.2 8.2 0 0 1 7.5 2.2Z"/><path d="M7.5 5.6c1.21 0 2.32.44 3.18 1.17l1.31-1.42A6.7 6.7 0 0 0 7.5 3.65c-1.72 0-3.29.64-4.49 1.7l1.31 1.42A4.8 4.8 0 0 1 7.5 5.6Z"/><path d="M7.5 7.55c.67 0 1.28.24 1.75.65L7.5 10.1 5.75 8.2c.47-.41 1.08-.65 1.75-.65Z"/>', cls),
  bateria: (cls) => cheio(26, 12, '<rect x=".5" y=".5" width="22" height="11" rx="3.2" fill="none" stroke="currentColor" stroke-opacity=".45"/><rect x="2" y="2" width="16.5" height="8" rx="1.8"/><path d="M24 4.2c.83.17 1.5.85 1.5 1.8s-.67 1.63-1.5 1.8z" fill-opacity=".45"/>', cls),
};
