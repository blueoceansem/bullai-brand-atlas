// Grade de construção do símbolo, no MESMO sistema de coordenadas dos vetores
// de src/logo.js (símbolo em 0..424 × 0..233).
// Primárias: a caixa (verticais e horizontais das bordas) e as diagonais da onda.
// Secundárias: os eixos do meio.

// Área de desenho da cena (as guias passam do símbolo).
export const STAGE = { x: -70, y: -120, w: 564, h: 473 };

export const GUIDES = [
  { id: 'v-esq', kind: 'primaria', x1: 0, y1: -100, x2: 0, y2: 333 },
  { id: 'v-dir', kind: 'primaria', x1: 424, y1: -100, x2: 424, y2: 333 },
  { id: 'v-meio', kind: 'secundaria', x1: 212, y1: -100, x2: 212, y2: 333 },
  { id: 'd-subida', kind: 'primaria', x1: -50, y1: 260, x2: 474, y2: -28 },
  { id: 'd-queda', kind: 'primaria', x1: -50, y1: -28, x2: 474, y2: 260 },
  { id: 'h-topo', kind: 'primaria', x1: -60, y1: 0, x2: 484, y2: 0 },
  { id: 'h-base', kind: 'primaria', x1: -60, y1: 231.6, x2: 484, y2: 231.6 },
  { id: 'h-meio', kind: 'secundaria', x1: -60, y1: 116, x2: 484, y2: 116 },
];

// As três ideias do símbolo. `anchor` é o ponto do símbolo de onde sai a linha do rótulo.
export const IDEAS = [
  {
    id: 'crista',
    title: 'A crista',
    text: 'O ponto mais alto da onda: a ambição de ir além de onde o mercado está.',
    anchor: [76, 1],
    parts: ['onda-2'],
  },
  {
    id: 'camadas',
    title: 'Duas camadas',
    text: 'Superfície e profundidade na mesma forma: a marca que conversa e a marca que comprova.',
    anchor: [250, 121],
    parts: ['onda-1'],
  },
  {
    id: 'movimento',
    title: 'Movimento',
    text: 'A onda nunca para. Crescimento contínuo, sempre na mesma direção.',
    anchor: [422, 229],
    parts: [],
  },
];

export const TEXTS = {
  conceito: 'Uma onda em duas camadas. A crista fala de ambição, as camadas falam de profundidade e o movimento fala de crescimento: tudo o que a Blue entrega a quem sai do oceano vermelho.',
  construcao: 'O símbolo é desenhado numa caixa de 424 × 233. As duas camadas partem da mesma borda e terminam na mesma linha de base, o que mantém o movimento legível de um telão a um favicon.',
};
