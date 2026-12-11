// Dados da marca Blue Ocean (manual 2027). Fonte única dos números do manual:
// as seções leem daqui para que nenhum código ou valor seja redigitado.
// Ids herdados do motor: jade = Céu, ink = Fundo, graf = Abissal, off = Espuma.

export const HEX = { jade: '#76A7FE', ink: '#000914', graf: '#012444', off: '#FFFCF1', indigo: '#08176C', areia: '#F5DFA1' };

// `fg` = cor de texto que funciona sobre a cor.
export const COLORS = [
  { id: 'ink', name: 'Fundo', role: 'A base mais profunda', hex: '#000914', rgb: [0, 9, 20], cmyk: [100, 85, 55, 80], fg: 'off' },
  { id: 'graf', name: 'Abissal', role: 'Base de tudo', hex: '#012444', rgb: [1, 36, 68], cmyk: [100, 75, 35, 45], fg: 'off' },
  { id: 'indigo', name: 'Índigo', role: 'Profundidade', hex: '#08176C', rgb: [8, 23, 108], cmyk: [100, 90, 10, 25], fg: 'off' },
  { id: 'jade', name: 'Céu', role: 'Luz e destaque', hex: '#76A7FE', rgb: [118, 167, 254], cmyk: [55, 30, 0, 0], fg: 'ink' },
  { id: 'off', name: 'Espuma', role: 'Texto e fundo claro', hex: '#FFFCF1', rgb: [255, 252, 241], cmyk: [0, 1, 5, 0], fg: 'ink' },
  { id: 'areia', name: 'Areia', role: 'Palavras-chave (só texto)', hex: '#F5DFA1', rgb: [245, 223, 161], cmyk: [3, 10, 42, 0], fg: 'ink' },
];
export const color = (id) => COLORS.find((c) => c.id === id) || { id, name: 'Fundo', hex: HEX[id], fg: 'off' };

// Proporção recomendada de uso (soma 100).
export const PROPORTION = [
  { id: 'ink', pct: 30 },
  { id: 'graf', pct: 24 },
  { id: 'indigo', pct: 18 },
  { id: 'jade', pct: 14 },
  { id: 'off', pct: 10 },
  { id: 'areia', pct: 4 },
];

// Contraste para texto (WCAG 2.2), calculado a partir dos HEX acima.
export const CONTRAST = [
  { fg: 'off', bg: 'ink', label: 'Espuma sobre Fundo', ratio: '19,5:1', level: 'AAA' },
  { fg: 'off', bg: 'graf', label: 'Espuma sobre Abissal', ratio: '15,3:1', level: 'AAA' },
  { fg: 'areia', bg: 'ink', label: 'Areia sobre Fundo', ratio: '15,2:1', level: 'AAA' },
  { fg: 'jade', bg: 'ink', label: 'Céu sobre Fundo', ratio: '8,3:1', level: 'AAA' },
  { fg: 'jade', bg: 'graf', label: 'Céu sobre Abissal', ratio: '6,5:1', level: 'AA' },
  { fg: 'jade', bg: 'off', label: 'Céu sobre Espuma', ratio: '2,3:1', level: 'Só grafismo' },
];

// Versões da assinatura horizontal.
export const LOGO_VERSIONS = [
  { id: 'principal', name: 'Principal', use: 'Espuma sobre Abissal. É a versão preferencial.', bg: 'graf', symbol: 'off', word: 'off' },
  { id: 'positiva', name: 'Positiva', use: 'Índigo sobre Espuma: fundos claros e materiais impressos.', bg: 'off', symbol: 'indigo', word: 'indigo' },
  { id: 'mono-clara', name: 'Monocromática Índigo', use: 'Espuma sobre Índigo: método, proposta e campanha.', bg: 'indigo', symbol: 'off', word: 'off', div: 'off' },
  { id: 'mono-escura', name: 'Monocromática Céu', use: 'Fundo sobre Céu: cultura e campanha.', bg: 'jade', symbol: 'ink', word: 'ink', div: 'ink' },
];

// Versões do ícone (quadrado arredondado, raio de 14,5% do lado).
export const ICON_VERSIONS = [
  { id: 'abissal', name: 'Abissal', bg: 'graf', fg: 'jade' },
  { id: 'fundo', name: 'Fundo', bg: 'ink', fg: 'off' },
  { id: 'ceu', name: 'Céu', bg: 'jade', fg: 'ink' },
  { id: 'espuma', name: 'Espuma', bg: 'off', fg: 'indigo' },
];
export const ICON_SCALE = [180, 120, 64, 32, 16];

// Tamanhos mínimos.
export const MIN_SIZES = [
  { id: 'logo', name: 'Assinatura completa', digital: '120 px de largura', print: '30 mm de largura', px: 120, axis: 'w' },
  { id: 'simbolo', name: 'Símbolo', digital: '24 px de largura', print: '8 mm de largura', px: 24, axis: 'w' },
  { id: 'icone', name: 'Ícone · favicon', digital: '16 × 16 px', print: '6 mm', px: 16, axis: 'w' },
];

// Usos incorretos (a ordem é a do manual).
export const MISUSES = [
  { id: 'distorcer', text: 'Não distorça as proporções' },
  { id: 'rotacionar', text: 'Não rotacione' },
  { id: 'cores', text: 'Não troque as cores' },
  { id: 'efeitos', text: 'Não aplique sombras, brilhos ou degradês' },
  { id: 'reorganizar', text: 'Não reorganize os elementos' },
  { id: 'contraste', text: 'Não aplique sobre fundo poluído' },
];

// Tipografia: Inter (variável, 100 a 900) é a principal.
export const FONT = { family: 'Inter', css: "'Inter Variable', 'Inter', system-ui, sans-serif", min: 300, max: 800, url: 'https://fonts.google.com/specimen/Inter' };
export const WEIGHTS = [
  { name: 'Light', value: 300 },
  { name: 'Regular', value: 400 },
  { name: 'Medium', value: 500 },
  { name: 'SemiBold', value: 600 },
  { name: 'Bold', value: 700 },
  { name: 'ExtraBold', value: 800 },
];
// Escala tipográfica: tamanho/entrelinha em px na referência 1920.
export const HIERARCHY = [
  { id: 'display', name: 'Display', spec: 'Inter SemiBold · 120 · −4%', weight: 600, size: 104, line: 104, tracking: -0.04, sample: 'Mar aberto.' },
  { id: 'titulo', name: 'Título', spec: 'Inter SemiBold · 72 · −3%', weight: 600, size: 64, line: 68, tracking: -0.03, sample: 'Crescimento previsível.' },
  { id: 'subtitulo', name: 'Subtítulo', spec: 'Inter Medium · 32 · −1%', weight: 500, size: 32, line: 40, tracking: -0.01, sample: 'Estratégia, dados e luz para crescer onde ninguém mais está.' },
  { id: 'texto', name: 'Texto', spec: 'Inter Regular · 22 · 150%', weight: 400, size: 22, line: 33, tracking: 0, sample: 'Falamos como estrategistas: com número, sem jargão e sem promessa vazia. Antes da mídia, o diagnóstico.' },
  { id: 'rotulo', name: 'Rótulo', spec: 'IBM Plex Mono Medium · 14 · +12% · caixa alta', weight: 500, size: 14, line: 20, tracking: 0.12, upper: true, mono: true, sample: 'Diagnóstico · ROAS 4,8×' },
];

export const SITE = { url: 'blueoceansem.com.br', tagline: 'Estratégia, dados e luz para crescer onde ninguém mais está.', version: 'Versão 1.0', year: '2027' };
