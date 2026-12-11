// Grade de construção do símbolo, no MESMO sistema de coordenadas dos vetores
// de src/logo.js (símbolo em 0..626 × 0..684).
//
// As 8 guias primárias repetem a lógica da grade original do Figma (4 verticais
// e 4 diagonais), recalculadas sobre as arestas do símbolo final, mais encorpado.
// As 2 horizontais (secundárias) marcam o topo do capitel e o topo dos fustes.

// Área de desenho recomendada para o SVG da cena (as guias passam do símbolo).
export const STAGE = { x: -170, y: -150, w: 966, h: 1000 };

export const GUIDES = [
  // verticais: arestas externas do escudo
  { id: 'v-esq', kind: 'primaria', x1: 0.3, y1: -130, x2: 0.3, y2: 800 },
  { id: 'v-dir', kind: 'primaria', x1: 625.6, y1: -130, x2: 625.6, y2: 800 },
  // verticais: eixo central (bordas do fuste e da abertura no topo)
  { id: 'v-eixo-esq', kind: 'primaria', x1: 278.1, y1: -130, x2: 278.1, y2: 800 },
  { id: 'v-eixo-dir', kind: 'primaria', x1: 347.6, y1: -130, x2: 347.6, y2: 800 },
  // diagonais do telhado (arestas superiores do escudo)
  { id: 'd-teto-esq', kind: 'primaria', x1: 500, y1: -117.96, x2: -150, y2: 227.9 },
  { id: 'd-teto-dir', kind: 'primaria', x1: 125.9, y1: -117.96, x2: 775.9, y2: 227.9 },
  // diagonais da ponta (arestas inferiores do escudo)
  { id: 'd-base-esq', kind: 'primaria', x1: -130, y1: 363.78, x2: 440, y2: 843.49 },
  { id: 'd-base-dir', kind: 'primaria', x1: 755.9, y1: 363.78, x2: 185.9, y2: 843.49 },
  // horizontais: topo do capitel e topo dos fustes
  { id: 'h-capitel', kind: 'secundaria', x1: -130, y1: 208.7, x2: 756, y2: 208.7 },
  { id: 'h-fustes', kind: 'secundaria', x1: -130, y1: 374.7, x2: 756, y2: 374.7 },
];

// As três ideias do símbolo. `anchor` é o ponto do símbolo de onde sai a linha
// do rótulo; `parts` são as peças de SYMBOL_PARTS que a ideia destaca.
export const IDEAS = [
  {
    id: 'abertura',
    title: 'Abertura no topo',
    text: 'O escudo não se fecha: é por onde a inteligência entra. Proteção sem burocracia.',
    anchor: [313, 40],
    parts: [],
  },
  {
    id: 'coluna',
    title: 'Coluna clássica',
    text: 'Solidez institucional. O ícone do direito e das instituições.',
    anchor: [512, 241],
    parts: ['capitel-1', 'capitel-2', 'fuste'],
  },
  {
    id: 'escudo',
    title: 'Escudo hexagonal',
    text: 'Proteção. A operação e os dados do cliente ficam blindados.',
    anchor: [590, 440],
    parts: ['escudo-esq', 'escudo-dir'],
  },
];

export const TEXTS = {
  conceito: 'Uma coluna clássica dentro de um escudo hexagonal. O símbolo fala de solidez, de instituição e de jurídico, que é o que FIDCs, M&A e precatórios precisam sentir ao confiar uma operação à Bullai.',
  construcao: 'O símbolo é desenhado sobre o hexágono. As arestas do escudo, o eixo central e as barras do capitel se apoiam nas mesmas linhas-guia, o que dá ao conjunto equilíbrio e leitura imediata em qualquer tamanho.',
};
